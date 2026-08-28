import { Reveal } from "@/components/Reveal";
import { SectionHead, GoldWord } from "@/components/SectionHead";

/** Карточка преимущества — локальный тип, нужен только в этом файле */
type Feature = {
  icon: string;
  title: string;
  text: string;
};

const FEATURES: readonly Feature[] = [
  {
    icon: "\u2702",
    title: "Präzision im Detail",
    text: "Saubere Konturen, perfekte Übergänge und Fades, die sitzen – wir arbeiten so lange, bis alles stimmt.",
  },
  {
    icon: "\u2726",
    title: "Moderne Schnitte",
    text: "Von klassischem Side Part bis Modern Mullet – wir beherrschen aktuelle Trends genauso wie zeitlose Klassiker.",
  },
  {
    icon: "\u2665",
    title: "Familienfreundlich",
    text: "Kinder sind bei uns herzlich willkommen. Geduld, Spaß und ein cooler Schnitt – auch für die Kleinsten.",
  },
  {
    icon: "\u25c8",
    title: "Zentrale Lage",
    text: "Direkt am Marktplatz von Bad Kissingen – perfekt erreichbar, mitten im Herzen der Stadt.",
  },
  {
    icon: "\u23f1",
    title: "Ohne Termin",
    text: "Spontan vorbeikommen oder bequem telefonisch reservieren – beides ist bei uns jederzeit möglich.",
  },
  {
    icon: "\u2605",
    title: "Faire Preise",
    text: "Top-Qualität muss nicht teuer sein. Ehrliche Preise für ehrliches Handwerk – ohne Kompromisse.",
  },
];

export function Why() {
  return (
    <section className="relative bg-bg-2 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_15%_100%,rgba(201,163,92,0.06),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-7">
        <SectionHead
          eyebrow="04 — Warum HELI"
          title={
            <>
              Mehr als nur
              <br />
              ein <GoldWord>Haarschnitt.</GoldWord>
            </>
          }
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 120}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-500 ease-luxe hover:-translate-y-1.5 hover:border-gold/40 hover:bg-white/[0.055]">
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-lg text-gold-light transition-transform duration-500 group-hover:scale-110">
                  {feature.icon}
                </span>
                <h3 className="font-serif text-[22px] font-semibold tracking-[0.03em]">{feature.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink/60">{feature.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
