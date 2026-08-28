"use client";

import type { CSSProperties, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

/**
 * Универсальная обёртка для reveal-анимаций при скролле.
 *
 * `type RevealProps = {...}` — описание формы пропсов компонента.
 * Знак `?` означает «необязательный проп» — можно не передавать.
 */
type RevealProps = {
  children: ReactNode;
  /** Задержка появления в миллисекундах (для каскадных эффектов) */
  delay?: number;
  /** "up" — всплытие снизу, "mask" — раскрытие картинки шторкой */
  variant?: "up" | "mask";
  className?: string;
};

export function Reveal({ children, delay = 0, variant = "up", className = "" }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  // Стили для варианта "mask" задаются через style,
  // потому что clip-path нельзя анимировать готовыми классами Tailwind.
  const maskStyle: CSSProperties =
    variant === "mask"
      ? {
          clipPath: inView ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          transition: `clip-path 1.2s var(--ease-luxe) ${delay}ms`,
        }
      : {
          transitionDelay: `${delay}ms`,
        };

  const upClasses =
    variant === "up"
      ? `transition-all duration-1000 ease-luxe ${inView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"}`
      : "";

  return (
    <div ref={ref} style={maskStyle} className={`${upClasses} ${className}`}>
      {children}
    </div>
  );
}
