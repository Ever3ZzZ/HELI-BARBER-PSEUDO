import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

/** Финальный призыв к действию перед футером */
export function Cta() {
  return (
    <section className="relative overflow-hidden py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_100%,rgba(201,163,92,0.1),transparent)]" />
      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-7">
        <Reveal>
          <h2 className="font-serif text-[clamp(44px,7vw,84px)] font-semibold leading-[1.02] tracking-[0.02em]">
            Bereit für euren
            <br />
            <em className="italic text-gold-light">besten Schnitt?</em>
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="mx-auto mt-6 max-w-md text-[17.5px] leading-relaxed text-ink/70">
            Schreibt uns, ruft an oder kommt einfach vorbei – wir freuen uns auf euch. Mit Termin und ohne Termin.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <MagneticButton href={SITE.whatsappHref} external>
              Termin über WhatsApp
            </MagneticButton>
            <MagneticButton href={SITE.phoneHref} variant="ghost">
              {SITE.phoneDisplay}
            </MagneticButton>
            <MagneticButton href="#kontakt" variant="ghost">
              So findet ihr uns
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
