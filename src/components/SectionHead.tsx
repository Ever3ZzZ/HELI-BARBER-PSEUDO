import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

/**
 * Единый заголовок секции: золотой надзаголовок + крупный serif-заголовок.
 * title имеет тип ReactNode — можно передать не только строку, но и JSX
 * (например, слово с золотым курсивом внутри).
 */
type SectionHeadProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
};

export function SectionHead({ eyebrow, title, description, className = "" }: SectionHeadProps) {
  return (
    <div className={`mb-16 ${className}`}>
      <Reveal>
        <span className="block text-xs font-bold uppercase tracking-[0.4em] text-gold">{eyebrow}</span>
      </Reveal>
      <Reveal delay={120}>
        <h2 className="mt-4 font-serif text-[clamp(40px,6vw,72px)] font-semibold leading-[1.04] tracking-[0.02em]">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={240}>
          <p className="mt-5 max-w-lg text-[16.5px] text-ink/60">{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

/** Золотое курсивное слово внутри заголовка */
export function GoldWord({ children }: { children: ReactNode }) {
  return <em className="italic text-gold-light">{children}</em>;
}
