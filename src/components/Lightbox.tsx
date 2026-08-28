"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { TouchEvent } from "react";
import { CATEGORY_LABELS } from "@/data/gallery";
import type { GalleryItem } from "@/data/gallery";

/**
 * Пропсы лайтбокса. Обратите внимание на типы функций:
 * `() => void` — функция без аргументов и без результата,
 * `(index: number) => void` — принимает число, ничего не возвращает.
 */
type LightboxProps = {
  items: readonly GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

/**
 * Лайтбокс: большое окно-карточка по центру экрана.
 * Фон просто затемняется (без блюра), фото занимает почти всю
 * высоту окна, стрелки — по бокам фото, крестик — в углу окна.
 */
export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const item = items[index];

  // Круговая навигация: с последнего фото — на первое и наоборот
  const goPrev = () => onNavigate((index - 1 + items.length) % items.length);
  const goNext = () => onNavigate((index + 1) % items.length);

  // Управление с клавиатуры
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, items.length]);

  // Свайпы на тач-экранах
  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (Math.abs(delta) > 50) {
      if (delta > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
  };

  if (!item) return null;

  // Общие классы для круглых кнопок поверх фото
  const overlayButtonClasses =
    "flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/50 text-lg text-ink transition-colors duration-300 hover:border-gold hover:text-gold-light";

  return (
    // Затемнённая подложка без блюра; клик по ней закрывает окно
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[96] flex items-center justify-center bg-black/80 p-4 md:p-8"
    >
      {/* Само окно просмотра. stopPropagation — клик внутри не закрывает его */}
      <figure
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative flex max-h-[94svh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-bg-2 shadow-[0_60px_160px_rgba(0,0,0,0.85)]"
      >
        {/* Область фото: занимает почти всю высоту экрана */}
        <div className="relative h-[74svh] min-h-[320px] w-full bg-black/60">
          <Image
            key={item.src}
            src={item.src}
            alt={item.title}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-contain"
          />

          {/* Стрелки навигации по бокам фото */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Vorheriges Foto"
            className={`absolute left-3 top-1/2 -translate-y-1/2 md:left-4 ${overlayButtonClasses}`}
          >
            ←
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Nächstes Foto"
            className={`absolute right-3 top-1/2 -translate-y-1/2 md:right-4 ${overlayButtonClasses}`}
          >
            →
          </button>

          {/* Крестик — сворачивает предпросмотр */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className={`absolute right-3 top-3 md:right-4 md:top-4 ${overlayButtonClasses}`}
          >
            ✕
          </button>
        </div>

        {/* Нижняя панель: название, категория, счётчик */}
        <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 bg-white/[0.03] px-5 py-4 md:px-7">
          <span className="flex items-center gap-3.5">
            <span className="font-serif text-lg font-semibold tracking-[0.03em] md:text-xl">{item.title}</span>
            <span className="rounded-full border border-gold/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-light">
              {CATEGORY_LABELS[item.category]}
            </span>
          </span>
          <span className="text-xs tracking-[0.2em] text-ink/60">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
