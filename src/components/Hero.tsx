"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MagneticButton } from "@/components/MagneticButton";
import { Particles } from "@/components/Particles";
import { SITE } from "@/data/site";

/**
 * Hero-секция: полноэкранное фото, сборка заголовка по буквам,
 * mouse-параллакс фона и золотые частицы.
 *
 * Зум-анимация (animate-heroZoom) висит на самой картинке,
 * а параллакс (JS transform) — на обёртке: так они не конфликтуют.
 */
export function Hero() {
  // ready синхронизирован с прелоадером: буквы стартуют, когда он уезжает
  const [ready, setReady] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  // Параллакс: фон мягко следует за курсором и скроллом
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const handleMove = (e: globalThis.MouseEvent) => {
      const rect = section.getBoundingClientRect();
      mouseX = (e.clientX / rect.width - 0.5) * 18;
      mouseY = (e.clientY / rect.height - 0.5) * 12;
    };

    const loop = () => {
      // Линейная интерполяция — движение с «дорогой» инерцией
      currentX += (mouseX - currentX) * 0.045;
      currentY += (mouseY - currentY) * 0.045;
      const scrollShift = Math.min(window.scrollY * 0.25, 260);
      bg.style.transform = `translate3d(${-currentX}px, ${scrollShift - currentY}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    section.addEventListener("mousemove", handleMove);
    rafId = requestAnimationFrame(loop);
    return () => {
      section.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  /** Рендер слова по буквам с каскадной задержкой */
  const renderLetters = (word: string, baseDelay: number) =>
    word.split("").map((char, i) => (
      <span
        key={`${char}-${i}`}
        style={{ transitionDelay: `${baseDelay + i * 55}ms` }}
        className={`inline-block transition-transform duration-1000 ease-luxe ${
          ready ? "translate-y-0" : "translate-y-[115%]"
        }`}
      >
        {char}
      </span>
    ));

  return (
    <section id="hero" ref={sectionRef} className="relative flex min-h-svh items-center overflow-hidden md:items-end">
      {/* Фоновое фото (чуть больше экрана — запас для параллакса) */}
      <div ref={bgRef} className="absolute -inset-[6%] will-change-transform">
        <Image
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2200&q=90"
          alt="Klassischer Barberstuhl in edlem Ambiente"
          fill
          priority
          sizes="100vw"
          className="animate-heroZoom object-cover object-center"
        />
      </div>

      {/* Затемнение для читаемости текста */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/55 via-bg/25 to-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,transparent_30%,rgba(8,8,10,0.55)_100%)]" />

      <Particles />

      {/* На мобильных контент центрируется по вертикали (без пустоты сверху),
          на десктопе — прижат к низу, как раньше */}
      <div className="relative z-[3] mx-auto w-full max-w-7xl px-5 pb-14 pt-24 md:px-7 md:pb-[11svh] md:pt-0">
        <p className="mb-6 flex items-center gap-3.5 text-[12px] font-bold uppercase tracking-[0.42em] text-gold-light">
          <span className="inline-block h-px w-11 bg-gradient-to-r from-gold to-transparent" />
          Musterstraße · {SITE.city}
        </p>

        <h1
          aria-label="KLINGE & STIL Barbershop"
          className="font-serif text-[clamp(64px,12.5vw,168px)] font-semibold leading-[0.92] tracking-[0.05em]"
        >
          <span className="block overflow-hidden py-[0.04em]">{renderLetters("KLINGE & STIL", 350)}</span>
          <span
            style={{ WebkitTextStroke: "1px rgba(233,213,166,0.75)" }}
            className="block overflow-hidden py-[0.04em] text-[0.42em] font-medium tracking-[0.34em] text-transparent"
          >
            {renderLetters("BARBERSHOP", 550)}
          </span>
        </h1>

        <p
          className={`mt-8 max-w-lg text-[18px] leading-relaxed text-ink/75 transition-all delay-1000 duration-1000 ease-luxe ${
            ready ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          Präzise Schnitte, perfekte Fades und Bartpflege mit Sorgfalt – traditionelles Barbier-Handwerk, modern
          interpretiert.
        </p>

        <div
          className={`mt-10 flex flex-wrap gap-4 transition-all delay-[1150ms] duration-1000 ease-luxe ${
            ready ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <MagneticButton href={SITE.whatsappHref} external>
            Termin buchen
          </MagneticButton>
          <MagneticButton href="#galerie" variant="ghost">
            Galerie ansehen
          </MagneticButton>
        </div>
      </div>

      {/* Часы работы справа внизу (только десктоп) */}
      <div
        className={`absolute bottom-[11svh] right-10 z-[3] hidden flex-col gap-2 text-right text-xs uppercase tracking-[0.18em] text-ink/60 transition-opacity delay-[1400ms] duration-1000 md:flex ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        <span>
          <b className="font-bold text-gold-light">Mo–Fr</b> 09:00–19:00
        </span>
        <span>
          <b className="font-bold text-gold-light">Sa</b> 09:00–17:00
        </span>
        <span>Mit & ohne Termin</span>
      </div>

      {/* Индикатор скролла */}
      <div
        aria-hidden="true"
        className={`absolute bottom-6 left-1/2 z-[3] h-14 w-px -translate-x-1/2 overflow-hidden bg-ink/15 transition-opacity delay-[1600ms] duration-1000 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="absolute left-0 h-2/5 w-full animate-scrollHint bg-gold" />
      </div>
    </section>
  );
}
