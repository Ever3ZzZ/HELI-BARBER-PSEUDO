"use client";

import { useEffect, useState } from "react";

const LETTERS = ["K", "&", "S"] as const;

/**
 * Прелоадер: буквы K & S всплывают, золотая линия растёт,
 * затем весь экран уезжает вверх и открывает сайт.
 */
export function Preloader() {
  const [started, setStarted] = useState(false); // анимация букв запущена
  const [done, setDone] = useState(false); // прелоадер скрыт

  useEffect(() => {
    // window.setTimeout возвращает number — удобно для типизации в браузере
    const startTimer = window.setTimeout(() => setStarted(true), 100);
    const doneTimer = window.setTimeout(() => setDone(true), 1600);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-bg transition-[transform,visibility] duration-1000 ease-luxe ${
        done ? "invisible -translate-y-full" : ""
      }`}
    >
      <div className="flex overflow-hidden py-1">
        {LETTERS.map((letter, i) => (
          <span
            key={letter}
            style={{ transitionDelay: `${150 + i * 90}ms` }}
            className={`font-serif text-7xl font-semibold tracking-[0.14em] transition-transform duration-700 ease-luxe md:text-8xl ${
              started ? "translate-y-0" : "translate-y-[120%]"
            }`}
          >
            {letter}
          </span>
        ))}
      </div>

      <div className="relative h-px w-56 max-w-[40vw] overflow-hidden bg-gold/25">
        <span
          style={{ transitionDelay: "400ms" }}
          className={`absolute inset-0 origin-left bg-gradient-to-r from-gold to-gold-light transition-transform duration-1000 ease-luxe ${
            started ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </div>

      <p
        style={{ transitionDelay: "800ms" }}
        className={`text-[11px] uppercase tracking-[0.42em] text-ink/60 transition-opacity duration-700 ${
          started ? "opacity-100" : "opacity-0"
        }`}
      >
        KLINGE &amp; STIL · BARBERSHOP
      </p>
    </div>
  );
}
