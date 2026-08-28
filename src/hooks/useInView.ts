"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Хук «элемент появился на экране» — основа всех reveal-анимаций при скролле.
 *
 * Работает по двум независимым каналам сразу:
 * 1. IntersectionObserver — штатный браузерный механизм.
 * 2. Обычные события scroll/resize + getBoundingClientRect — запасной канал
 *    на случай, если observer по какой-то причине не сработал
 *    (такое бывает в некоторых браузерах/расширениях).
 * Какой канал сработает первым — тот и покажет блок; после этого
 * всё отключается (анимация одноразовая).
 *
 * <T extends HTMLElement> — дженерик: вызывая хук, можно уточнить,
 * какой именно DOM-элемент мы наблюдаем: useInView<HTMLDivElement>().
 */
export function useInView<T extends HTMLElement>(threshold = 0.12) {
  // useRef<T | null>(null): ref может быть либо элементом, либо null (до монтирования)
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let observer: IntersectionObserver | null = null;
    let done = false;

    // Убираем все слушатели — вызывается и после срабатывания,
    // и при размонтировании компонента
    const cleanup = () => {
      observer?.disconnect();
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkVisibility);
    };

    const show = () => {
      if (done) return;
      done = true;
      setInView(true);
      cleanup();
    };

    // Запасной канал: проверка положения элемента относительно экрана
    function checkVisibility() {
      if (done || !el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) show();
    }

    // Основной канал: IntersectionObserver (если поддерживается)
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) show();
        },
        { threshold, rootMargin: "0px 0px -6% 0px" },
      );
      observer.observe(el);
    }

    // Запасной канал: слушаем скролл и изменение размера окна.
    // { passive: true } — не блокируем скролл, производительность не страдает
    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility);

    // И проверяем сразу при монтировании — вдруг блок уже на экране
    checkVisibility();

    return cleanup;
  }, [threshold]);

  return { ref, inView };
}
