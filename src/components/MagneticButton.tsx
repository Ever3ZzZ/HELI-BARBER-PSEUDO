"use client";

import { useRef } from "react";
import type { MouseEvent, ReactNode } from "react";

/**
 * «Магнитная» кнопка-ссылка:
 * — на десктопе мягко тянется за курсором (через CSS-transition — без рывков);
 * — при нажатии легко сжимается (scale 0.96) — и на мыши, и на таче;
 * — на тач-устройствах магнитный эффект отключён (проверка matchMedia).
 */
type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  /** Внешний вид: золотая заливка или прозрачная с рамкой */
  variant?: "gold" | "ghost";
  /** Открывать в новой вкладке (для внешних ссылок, например WhatsApp) */
  external?: boolean;
  className?: string;
};

export function MagneticButton({
  href,
  children,
  variant = "gold",
  external = false,
  className = "",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  // Смещение «магнита» и состояние нажатия храним в useRef,
  // а не в useState — чтобы не перерисовывать компонент
  // на каждое движение мыши (это было бы медленно)
  const offset = useRef({ x: 0, y: 0 });
  const isPressed = useRef(false);

  /** Собираем итоговый transform: магнитное смещение + сжатие при нажатии */
  const applyTransform = () => {
    const el = ref.current;
    if (!el) return;
    const { x, y } = offset.current;
    const scale = isPressed.current ? 0.96 : 1;
    el.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  };

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = el.getBoundingClientRect();
    // Коэффициенты небольшие — кнопка тянется еле заметно, без прыжков
    offset.current = {
      x: (e.clientX - rect.left - rect.width / 2) * 0.12,
      y: (e.clientY - rect.top - rect.height / 2) * 0.16,
    };
    applyTransform();
  };

  const handleMouseLeave = () => {
    offset.current = { x: 0, y: 0 };
    isPressed.current = false;
    // Пустая строка = вернуться в исходное положение (плавно, через transition)
    if (ref.current) ref.current.style.transform = "";
  };

  /** Нажатие/отпускание — общий обработчик для мыши и тача */
  const setPressed = (value: boolean) => {
    isPressed.current = value;
    applyTransform();
  };

  // transform в списке transition — ключ к плавности:
  // и магнитное движение, и сжатие анимируются, а не скачут
  const base =
    "inline-flex items-center justify-center whitespace-nowrap rounded-full px-8 py-4 text-[13px] font-bold uppercase tracking-[0.16em] transition-[transform,box-shadow,border-color,color,background] duration-300 ease-luxe will-change-transform";

  // Record<..., string> гарантирует, что для КАЖДОГО варианта есть стиль
  const variants: Record<NonNullable<MagneticButtonProps["variant"]>, string> = {
    gold: "bg-gradient-to-br from-gold to-gold-dark text-[#141007] hover:shadow-[0_8px_32px_rgba(201,163,92,0.35)]",
    ghost:
      "border border-ink/30 bg-white/[0.02] text-ink hover:border-gold hover:text-gold-light hover:shadow-[0_8px_28px_rgba(0,0,0,0.4)]",
  };

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      onTouchCancel={() => setPressed(false)}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
