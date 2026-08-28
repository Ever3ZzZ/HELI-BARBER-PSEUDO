"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Кастомный курсор: золотая точка + кольцо, которое плавно догоняет мышь
 * и увеличивается над ссылками/кнопками. Рендерится только на устройствах
 * с мышью (hover: hover).
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);

    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let rafId = 0;

    const handleMove = (e: globalThis.MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${targetX}px`;
        dotRef.current.style.top = `${targetY}px`;
      }
    };

    // Кольцо догоняет курсор с инерцией (линейная интерполяция)
    const animate = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }
      rafId = requestAnimationFrame(animate);
    };

    // Увеличиваем кольцо над интерактивными элементами (делегирование событий)
    const handleOver = (e: globalThis.MouseEvent) => {
      const target = e.target as Element | null;
      setHovering(Boolean(target?.closest("a, button, [data-cursor='hover']")));
    };

    document.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed z-[99] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-light"
      />
      <div
        ref={ringRef}
        className={`pointer-events-none fixed z-[99] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color] duration-300 ${
          hovering ? "h-14 w-14 border-gold-light/90" : "h-9 w-9 border-gold/50"
        }`}
      />
    </>
  );
}
