"use client";

import { useEffect, useRef } from "react";

/** Описание одной частицы — обычный type-объект */
type Particle = {
  x: number; // позиция по X (0..1, доля ширины)
  y: number; // позиция по Y (0..1)
  radius: number;
  speed: number;
  opacity: number;
  phase: number; // фаза синусоиды для покачивания
};

/**
 * Мягкие золотые частицы в hero-секции (canvas).
 * При prefers-reduced-motion не запускается вообще.
 */
export function Particles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    // getContext может вернуть null — проверяем оба значения
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Array.from с функцией-фабрикой — тип Particle[] выводится автоматически
    const particles: Particle[] = Array.from({ length: 26 }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: Math.random() * 1.6 + 0.4,
      speed: Math.random() * 0.18 + 0.05,
      opacity: Math.random() * 0.45 + 0.12,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y -= p.speed / 900;
        if (p.y < -0.02) p.y = 1.02;
        const offsetX = Math.sin(time / 2400 + p.phase) * 10;
        const alpha = p.opacity * (0.6 + 0.4 * Math.sin(time / 1300 + p.phase));
        ctx.beginPath();
        ctx.arc(p.x * width + offsetX, p.y * height, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(233, 213, 166, ${alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
