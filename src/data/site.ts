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
  name: "HELI Barbershop",
  city: "Bad Kissingen",
  address: {
    street: "Untere Marktstraße 2",
    zip: "97688",
    city: "Bad Kissingen",
  },
  phoneDisplay: "0176 84459689",
  phoneHref: "tel:+4917684459689",
  /**
   * WhatsApp-ссылка с готовым сообщением.
   * Текст закодирован через encodeURIComponent:
   * «Guten Tag, ich würde gerne einen Termin vereinbaren.»
   */
  whatsappHref:
    "https://wa.me/4917684459689?text=Guten%20Tag%2C%20ich%20w%C3%BCrde%20gerne%20einen%20Termin%20vereinbaren.",
  instagramUrl: "https://www.instagram.com/heli_barbershop/",
  instagramHandle: "@heli_barbershop",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Untere+Marktstra%C3%9Fe+2%2C+97688+Bad+Kissingen",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Untere+Marktstra%C3%9Fe+2,+97688+Bad+Kissingen&z=17&output=embed",
} as const;

export const OPENING_HOURS: readonly OpeningHoursRow[] = [
  { label: "Montag – Freitag", value: "09:00 – 19:00", days: [1, 2, 3, 4, 5] },
  { label: "Samstag", value: "09:00 – 17:00", days: [6] },
  { label: "Sonntag", value: "Geschlossen", days: [0], closed: true },
];

/** Отзыв — реальная цитата клиента из Facebook */
export const TESTIMONIAL = {
  text: "Bin sehr zufrieden gewesen. Service und Freundlichkeit super. Immer wieder gerne – sehr zu empfehlen.",
  source: "Facebook",
} as const;
