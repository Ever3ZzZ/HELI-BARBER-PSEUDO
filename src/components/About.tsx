import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHead, GoldWord } from "@/components/SectionHead";

/** Факты под текстом — локальный типизированный массив */
const FACTS: readonly { value: string; label: string }[] = [
  { value: "Berlin Mitte", label: "Zentral gelegen" },
  { value: "Mo – Sa", label: "Für euch geöffnet" },
  { value: "Ohne Termin", label: "Einfach vorbeikommen" },
];

export function About() {
  return (
    <section id="ueber" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-7">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* Фото с эффектом «шторки» */}
          <Reveal variant="mask">
            <div className="group relative overflow-hidden rounded-2xl shadow-[0_40px_90px_rgba(0,0,0,0.55)] ring-1 ring-gold/15">
              <Image
                src="https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1400&q=85"
                alt="Stilvolles Interieur eines Barbershops"
                width={1236}
                height={914}
                className="h-[380px] w-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.045] lg:h-[560px]"
              />
              <div className="absolute bottom-5 left-5 flex items-center gap-3.5 rounded-xl border border-gold/15 bg-bg/65 px-5 py-4 backdrop-blur-md">
                <b className="font-serif text-2xl font-bold tracking-[0.06em] text-gold-light">2025</b>
                <small className="text-[11.5px] uppercase leading-normal tracking-[0.14em] text-ink/60">
                  Eröffnet am
                  <br />
                  Design-Konzept
                </small>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHead
              className="!mb-0"
              eyebrow="01 — Über uns"
              title={
                <>
                  Handwerk.
                  <br />
                  Stil. <GoldWord>Vertrauen.</GoldWord>
                </>
              }
            />
            <Reveal delay={120}>
              <p className="mt-6 text-[17px] text-ink/60">
                Willkommen bei <b className="font-semibold text-ink">KLINGE &amp; STIL</b> – einem fiktiven
                Barbershop-Konzept im Herzen von Berlin. Hier verbinden sich traditionelle Barbierkunst und moderne
                Schnitttechniken in einem zeitlosen Ambiente.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-5 text-[17px] text-ink/60">
                Ob präziser Fade, klassischer Herrenhaarschnitt, gepflegter Bart oder der erste Schnitt für die Kleinen
                – bei uns nehmen wir uns Zeit für <b className="font-semibold text-ink">jedes Detail</b>. In
                entspannter Atmosphäre, mit und ohne Termin.
              </p>
            </Reveal>

            <div className="mt-11 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
              {FACTS.map((fact, i) => (
                <Reveal key={fact.value} delay={120 * (i + 1)} className="bg-bg-2">
                  <div className="px-5 py-5">
                    <b className="block font-serif text-[22px] font-semibold leading-tight tracking-[0.04em] text-gold-light">
                      {fact.value}
                    </b>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-ink/60">{fact.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
