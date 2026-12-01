/**
 * Все данные о бизнесе в одном месте.
 * Нужно поменять телефон/часы — меняете только здесь.
 *
 * `as const` в конце говорит TypeScript: «это неизменяемые конкретные
 * значения, а не просто string/number» — так автодополнение работает точнее.
 */

export type OpeningHoursRow = {
  /** Подпись в таблице, например "Montag – Freitag" */
  label: string;
  /** Время работы или "Geschlossen" */
  value: string;
  /** Дни недели как в JS Date.getDay(): 0 = воскресенье */
  days: readonly number[];
  /** Выходной день — подсвечивается приглушённым цветом */
  closed?: boolean;
};

export const SITE = {
  name: "KLINGE & STIL",
  city: "Berlin",
  address: {
    street: "Musterstraße 12",
    zip: "10115",
    city: "Berlin",
  },
  phoneDisplay: "030 12345678",
  phoneHref: "tel:+493012345678",
  email: "info@klinge-stil-demo.de",
  emailHref: "mailto:info@klinge-stil-demo.de",
  /**
   * WhatsApp-ссылка с готовым сообщением.
   * Текст закодирован через encodeURIComponent:
   * «Guten Tag, ich würde gerne einen Termin vereinbaren.»
   */
  whatsappHref:
    "https://wa.me/493012345678?text=Guten%20Tag%2C%20ich%20w%C3%BCrde%20gerne%20einen%20Termin%20vereinbaren.",
  instagramUrl: "https://www.instagram.com/klinge_stil_demo/",
  instagramHandle: "@klinge_stil_demo",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Musterstra%C3%9Fe+12%2C+10115+Berlin",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Musterstra%C3%9Fe+12,+10115+Berlin&z=17&output=embed",
} as const;

export const OPENING_HOURS: readonly OpeningHoursRow[] = [
  { label: "Montag – Freitag", value: "09:00 – 19:00", days: [1, 2, 3, 4, 5] },
  { label: "Samstag", value: "09:00 – 17:00", days: [6] },
  { label: "Sonntag", value: "Geschlossen", days: [0], closed: true },
];

/** Нейтральный демонстрационный отзыв */
export const TESTIMONIAL = {
  text: "Sorgfältige Beratung, angenehme Atmosphäre und ein Ergebnis, das genau zu mir passt.",
  source: "Demo-Bewertung",
} as const;
