"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import { Reveal } from "@/components/Reveal";
import { SectionHead, GoldWord } from "@/components/SectionHead";
import { CATEGORY_LABELS, FILTERS, GALLERY } from "@/data/gallery";
import type { GalleryFilter, GalleryItem } from "@/data/gallery";

/**
 * Галерея: masonry-сетка + фильтры по категориям + лайтбокс.
 * Это клиентский компонент ("use client"), потому что здесь есть состояние.
 */
export function Gallery() {
  // useState<GalleryFilter> — явно указываем тип, чтобы можно было
  // присваивать любую категорию, а не только стартовое значение "alle"
  const [filter, setFilter] = useState<GalleryFilter>("alle");
  // Индекс открытого фото или null, если лайтбокс закрыт (union-тип)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // useMemo кеширует отфильтрованный список, пока filter не изменится
  const visibleItems: GalleryItem[] = useMemo(
    () => (filter === "alle" ? [...GALLERY] : GALLERY.filter((item) => item.category === filter)),
    [filter],
  );

  // Блокируем скролл страницы, пока открыт лайтбокс
  useEffect(() => {
    document.body.style.overflow = lightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  return (
    <section id="galerie" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-7">
        <SectionHead
          eyebrow="03 — Galerie"
          title={
            <>
              Unsere <GoldWord>Arbeiten.</GoldWord>
            </>
          }
          description="Jeder Schnitt ist ein Statement. Ein Blick auf das, was unsere Kunden täglich von uns mitnehmen."
        />

        {/* Фильтры */}
        <Reveal>
          <div className="mb-10 flex flex-wrap gap-2.5">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                aria-pressed={filter === f.value}
                className={`rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-all duration-300 ${
                  filter === f.value
                    ? "border-gold bg-gradient-to-br from-gold to-gold-dark text-[#141007]"
                    : "border-white/15 bg-white/[0.03] text-ink/60 hover:border-gold/50 hover:text-ink"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Masonry-сетка. key={filter} перемонтирует сетку при смене фильтра,
            чтобы reveal-анимации проигрывались заново */}
        <div key={filter} className="masonry">
          {visibleItems.map((item, index) => (
            <Reveal key={item.src} delay={Math.min(index, 5) * 70} className="mb-5 break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`${item.title} – Foto vergrößern`}
                className="group relative block w-full overflow-hidden rounded-xl text-left ring-1 ring-white/10 transition-shadow duration-500 hover:shadow-[0_24px_60px_rgba(0,0,0,0.55)] hover:ring-gold/40"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 900px) 50vw, 33vw"
                  className="h-auto w-full transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.06]"
                />
                {/* Затемнение + подпись при наведении */}
                <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-bg/85 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="mb-1.5 w-fit rounded-full border border-gold/40 bg-bg/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-light backdrop-blur-sm">
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <span className="font-serif text-xl font-semibold tracking-[0.03em]">{item.title}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Лайтбокс рендерится только когда открыт */}
      {lightboxIndex !== null ? (
        <Lightbox
          items={visibleItems}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      ) : null}
    </section>
  );
}
