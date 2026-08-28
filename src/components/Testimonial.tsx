"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { TESTIMONIAL } from "@/data/site";

/** Тип одного отзыва в карусели */
type Review = {
  text: string;
  author: string;
  meta: string;
};

/**
 * Отзывы. Первый — реальная цитата из src/data/site.ts,
 * остальные — временные (placeholder), замените на настоящие,
 * когда появятся отзывы из Google/Facebook.
 */
const REVIEWS: Review[] = [
  {
    text: TESTIMONIAL.text,
    author: "Verifizierte Bewertung",
    meta: TESTIMONIAL.source,
  },
  {
    text: "Endlich ein Barbier in Bad Kissingen, der einen Fade wirklich sauber schneidet. Man merkt die Liebe zum Detail – ich gehe nirgendwo anders mehr hin.",
    author: "Lukas M.",
    meta: "Stammkunde",
  },
  {
    text: "Termin pünktlich, Beratung ehrlich, Ergebnis perfekt. Dazu eine entspannte Atmosphäre direkt am Marktplatz – besser geht es nicht.",
    author: "Daniel K.",
    meta: "Haarschnitt & Bart",
  },
  {
    text: "Mein Sohn hatte seinen ersten Haarschnitt und hat sich sofort wohlgefühlt. Geduldig, freundlich – und das Ergebnis war top.",
    author: "Familie Sommer",
    meta: "Kinderhaarschnitt",
  },
  {
    text: "Bartrasur mit heißem Handtuch – ein kleines Ritual, das man sich gönnen sollte. Präzise Konturen, fairer Preis.",
    author: "Erkan A.",
    meta: "Bartrasur",
  },
];

/** Через сколько миллисекунд переключать отзыв автоматически */
const INTERVAL_MS = 6500;

/**
 * Секция «Стиммен» — авто-карусель отзывов.
 * — сама листается каждые 6,5 секунды;
 * — пауза, пока курсор над секцией;
 * — точки и стрелки для ручного переключения;
 * — на активной точке — золотая полоска-прогресс до следующей смены.
 */
export function Testimonial() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Автопереключение. Эффект зависит от index — после любого
  // ручного переключения таймер начинает отсчёт заново.
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => {
      setIndex((current) => (current + 1) % REVIEWS.length);
    }, INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [index, paused]);

  const goTo = (next: number) => setIndex((next + REVIEWS.length) % REVIEWS.length);

  const review = REVIEWS[index % REVIEWS.length]!;

  return (
    <section className="py-24 md:py-32">
      <div
        className="mx-auto max-w-3xl px-5 text-center md:px-7"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-gold">05 — Stimmen</span>
        </Reveal>

        <Reveal delay={140}>
          {/* key={index} перемонтирует блок при смене отзыва —
              анимация появления проигрывается заново */}
          <div
            key={index}
            aria-live="polite"
            style={{ animation: "quoteIn 850ms cubic-bezier(0.19, 1, 0.22, 1) both" }}
            className="mt-7"
          >
            <div className="flex justify-center gap-1.5 text-lg tracking-[0.3em] text-gold" aria-label="5 von 5 Sternen">
              {"\u2605\u2605\u2605\u2605\u2605"}
            </div>
            {/* min-h фиксирует высоту — секция не «прыгает» при разной длине текста */}
            <blockquote className="mt-6 flex min-h-[230px] items-center justify-center font-serif text-[clamp(22px,3.2vw,34px)] font-medium italic leading-snug text-ink/90 md:min-h-[190px]">
              „{review.text}“
            </blockquote>
            <p className="mt-5 text-xs uppercase tracking-[0.24em] text-ink/60">
              <span className="font-bold text-gold-light">{review.author}</span> · {review.meta}
            </p>
          </div>
        </Reveal>

        {/* Управление: стрелки + точки с прогрессом */}
        <Reveal delay={260}>
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Vorherige Bewertung"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-lg text-ink/60 transition-colors duration-300 hover:border-gold/60 hover:text-gold-light"
            >
              ‹
            </button>

            <div className="flex items-center gap-2.5">
              {REVIEWS.map((item, i) => (
                <button
                  key={item.author}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Bewertung ${i + 1} anzeigen`}
                  aria-current={i === index}
                  className={`relative overflow-hidden rounded-full transition-all duration-500 ease-luxe ${
                    i === index ? "h-1.5 w-11 bg-white/15" : "h-1.5 w-1.5 bg-white/25 hover:bg-gold/70"
                  }`}
                >
                  {/* Золотая полоска-прогресс на активной точке */}
                  {i === index ? (
                    <span
                      key={index}
                      style={{
                        animation: `quoteProgress ${INTERVAL_MS}ms linear both`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                      className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-gold-dark to-gold"
                    />
                  ) : null}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Nächste Bewertung"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-lg text-ink/60 transition-colors duration-300 hover:border-gold/60 hover:text-gold-light"
            >
              ›
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
