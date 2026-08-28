import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { SectionHead, GoldWord } from "@/components/SectionHead";
import { EXTRA_SERVICES, MAIN_SERVICES } from "@/data/prices";
import { SITE } from "@/data/site";

/**
 * Секция цен: стеклянные карточки с фото для основных услуг
 * и список с золотым пунктиром для дополнительных.
 * Сами цены и пути к фото живут в src/data/prices.ts.
 */
export function Prices() {
  return (
    <section id="preise" className="relative scroll-mt-20 bg-bg-2 py-24 md:py-32">
      {/* Мягкое золотое свечение сверху справа */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgba(201,163,92,0.07),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-7">
        <SectionHead
          eyebrow="02 — Leistungen & Preise"
          title={
            <>
              Faire Preise,
              <br />
              <GoldWord>erstklassige</GoldWord> Arbeit.
            </>
          }
        />

        {/* Основные услуги — карточки с фото */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {MAIN_SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={120 * (i + 1)}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-md transition-all duration-500 ease-luxe hover:-translate-y-2 hover:border-gold/45 hover:bg-white/[0.06]">
                {/* Золотая линия сверху при наведении */}
                <span className="absolute inset-x-0 top-0 z-[2] h-px bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Фото услуги */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover object-[center_28%] transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.07]"
                  />
                  {/* Плавный переход фото в фон карточки */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-bg/60 text-base text-gold-light backdrop-blur-sm">
                    {service.icon}
                  </span>
                </div>

                <div className="p-7 pt-5">
                  <h3 className="font-serif text-2xl font-semibold leading-tight tracking-[0.03em]">{service.title}</h3>
                  <p className="mt-1.5 text-xs tracking-[0.06em] text-ink/60">{service.note}</p>
                  <p className="mt-5 flex items-baseline gap-1.5">
                    <b className="font-serif text-5xl font-bold leading-none text-gold-light">{service.price}</b>
                    <span className="text-[15px] text-ink/60">€</span>
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Дополнительные услуги */}
        <Reveal delay={240}>
          <div className="mt-6 grid gap-x-14 rounded-2xl border border-white/10 bg-white/[0.035] px-8 py-3.5 backdrop-blur-md sm:grid-cols-2">
            {EXTRA_SERVICES.map((extra) => (
              <div
                key={extra.title}
                className="flex items-baseline gap-3.5 border-b border-white/10 py-4 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
              >
                <span className="whitespace-nowrap text-[15.5px] font-semibold">{extra.title}</span>
                <span className="-translate-y-1 flex-1 border-b border-dotted border-gold/35" />
                <span className="whitespace-nowrap font-serif text-[22px] font-bold text-gold-light">{extra.price} €</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={360}>
          <p className="mt-6 flex items-center gap-2.5 text-[13px] tracking-[0.04em] text-ink/60">
            <span className="text-gold">✦</span> Barzahlung vor Ort · Termine unter{" "}
            <a href={SITE.phoneHref} className="font-semibold text-gold-light hover:underline">
              {SITE.phoneDisplay}
            </a>{" "}
            – oder einfach spontan vorbeikommen.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
