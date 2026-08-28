import type { Config } from "tailwindcss";

/**
 * Дизайн-токены всего сайта: цвета, шрифты, анимации.
 * Меняете здесь — меняется везде.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#08080a", // основной фон (почти чёрный)
        "bg-2": "#0d0d10", // фон чередующихся секций (чуть светлее)
        ink: "#F4F1EA", // основной цвет текста (тёплый белый)
        gold: {
          DEFAULT: "#C9A35C", // золотой акцент
          light: "#E9D5A6", // светлое золото (текст, подсветки)
          dark: "#B08A45", // тёмное золото (градиенты кнопок)
        },
      },
      fontFamily: {
        // Переменные задаются в src/app/layout.tsx через next/font
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        // Фирменная «дорогая» кривая анимации — класс ease-luxe
        luxe: "cubic-bezier(0.19, 1, 0.22, 1)",
      },
      transitionDuration: {
        "400": "400ms",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        scrollHint: {
          "0%": { top: "-40%" },
          "100%": { top: "110%" },
        },
        heroZoom: {
          from: { transform: "scale(1.14)" },
          to: { transform: "scale(1)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        scrollHint: "scrollHint 2s cubic-bezier(0.19, 1, 0.22, 1) infinite",
        heroZoom: "heroZoom 2.6s cubic-bezier(0.19, 1, 0.22, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
