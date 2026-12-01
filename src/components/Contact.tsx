import { HoursTable } from "@/components/HoursTable";
import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";
import { SectionHead, GoldWord } from "@/components/SectionHead";
import { SITE } from "@/data/site";

/** Контакты: адрес, часы, кнопки действий и интерактивная карта */
export function Contact() {
  return (
    <section id="kontakt" className="scroll-mt-20 bg-bg-2 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-7">
        <SectionHead
          eyebrow="06 — Kontakt"
          title={
            <>
              Besucht uns in der <GoldWord>Musterstraße.</GoldWord>
            </>
          }
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div>
            {/* Адрес */}
            <Reveal>
              <address className="not-italic">
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">Adresse</span>
                <p className="mt-2 font-serif text-[26px] font-semibold leading-tight tracking-[0.02em]">
                  {SITE.address.street}
                  <br />
                  {SITE.address.zip} {SITE.address.city}
                </p>
              </address>
            </Reveal>

            {/* Часы работы */}
            <Reveal delay={120}>
              <div className="mt-9">
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">Öffnungszeiten</span>
                <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-2.5">
                  <HoursTable />
                </div>
              </div>
            </Reveal>

            {/* Кнопки действий */}
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <MagneticButton href={SITE.phoneHref}>Jetzt anrufen</MagneticButton>
                <MagneticButton href={SITE.whatsappHref} variant="ghost" external>
                  WhatsApp
                </MagneticButton>
                <MagneticButton href={SITE.mapsDirectionsUrl} variant="ghost" external>
                  Route planen
                </MagneticButton>
                <MagneticButton href={SITE.instagramUrl} variant="ghost" external>
                  Instagram
                </MagneticButton>
              </div>
            </Reveal>

            <Reveal delay={360}>
              <p className="mt-7 text-[14px] text-ink/60">
                Telefon:{" "}
                <a href={SITE.phoneHref} className="font-semibold text-gold-light hover:underline">
                  {SITE.phoneDisplay}
                </a>{" "}
                · <a href={SITE.emailHref} className="font-semibold text-gold-light hover:underline">{SITE.email}</a> · {SITE.instagramHandle}
              </p>
            </Reveal>
          </div>

          {/* Карта: чёрно-белая, при наведении — цветная */}
          <Reveal variant="mask" delay={150}>
            <div className="group h-[420px] overflow-hidden rounded-2xl ring-1 ring-gold/15 lg:h-full lg:min-h-[540px]">
              <iframe
                src={SITE.mapsEmbedUrl}
                title="KLINGE & STIL auf Google Maps"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[0.92] contrast-[1.05] transition-[filter] duration-700 group-hover:grayscale-0"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
