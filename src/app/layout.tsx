import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

/*
 * Шрифты подключаются через next/font — Next.js сам скачает их при сборке
 * и отдаст с вашего домена (быстрее и без запросов к Google в рантайме).
 * Переменные --font-serif / --font-sans используются в tailwind.config.ts.
 */
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

/* SEO-метаданные всего сайта (Next.js Metadata API) */
export const metadata: Metadata = {
  title: "HELI Barbershop – Bad Kissingen | Haarschnitt, Bartpflege & mehr",
  description:
    "HELI Barbershop am Marktplatz in Bad Kissingen. Präzise Haarschnitte, Bartpflege und Kinderhaarschnitte – mit und ohne Termin. Untere Marktstraße 2, 97688 Bad Kissingen.",
  openGraph: {
    title: "HELI Barbershop – Bad Kissingen",
    description:
      "Präzise Haarschnitte, Bartpflege und Kinderhaarschnitte am Marktplatz in Bad Kissingen. Mo–Fr 09:00–19:00 · Sa 09:00–17:00.",
    type: "website",
    locale: "de_DE",
    // TODO: при деплое добавить url и images с реальным доменом
  },
};

/*
 * Корневой layout — обёртка всех страниц.
 * { children }: { children: ReactNode } — типизация пропсов:
 * children может быть любым валидным React-содержимым.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
