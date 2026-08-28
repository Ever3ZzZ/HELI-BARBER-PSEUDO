"use client";

import { useEffect, useState } from "react";
import { OPENING_HOURS } from "@/data/site";

/**
 * Таблица часов работы с подсветкой сегодняшнего дня.
 *
 * Важный паттерн для Next.js: текущий день вычисляем в useEffect
 * (только в браузере), иначе сервер и клиент могут отрендерить
 * разный HTML (hydration mismatch).
 */
export function HoursTable() {
  // number | null: до монтирования в браузере день неизвестен
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    setToday(new Date().getDay()); // 0 = воскресенье, 1 = понедельник …
  }, []);

  return (
    <ul className="divide-y divide-white/10">
      {OPENING_HOURS.map((row) => {
        const isToday = today !== null && row.days.includes(today);
        return (
          <li key={row.label} className="flex items-center justify-between gap-4 py-3">
            <span className={`text-[14.5px] ${isToday ? "font-semibold text-gold-light" : "text-ink/70"}`}>
              {row.label}
              {isToday ? (
                <span className="ml-2.5 rounded-full border border-gold/40 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold-light">
                  Heute
                </span>
              ) : null}
            </span>
            <span
              className={`whitespace-nowrap text-[14.5px] font-semibold ${
                row.closed ? "text-ink/40" : isToday ? "text-gold-light" : "text-ink"
              }`}
            >
              {row.value}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
