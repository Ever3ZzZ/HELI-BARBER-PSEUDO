/**
 * ВСЕ ЦЕНЫ САЙТА — редактируйте только этот файл, чтобы поменять цены.
 * Компонент Prices.tsx берёт данные отсюда.
 */

/** Основная услуга (карточка с фото) */
export type Service = {
  icon: string;
  title: string;
  note: string; // подпись под названием
  price: number; // цена в евро
  image: string; // путь к фото в public/img/
  imageAlt: string; // описание фото (для SEO и скринридеров, на немецком)
};

/** Дополнительная услуга (строка в списке) */
export type ExtraService = {
  title: string;
  price: number;
};

export const MAIN_SERVICES: readonly Service[] = [
  {
    icon: "\u2702",
    title: "Haarschnitt",
    note: "Schnitt, Styling & Finish",
    price: 20,
    image: "/img/service-haarschnitt.jpg",
    imageAlt: "Präziser Herrenhaarschnitt mit der Maschine",
  },
  {
    icon: "\u2726",
    title: "Haarschnitt & Bart",
    note: "Das komplette Programm",
    price: 30,
    image: "/img/service-bart.jpg",
    imageAlt: "Bartpflege mit dem Rasiermesser",
  },
  {
    icon: "\u2727",
    title: "Bartrasur",
    note: "Konturen & Pflege",
    price: 16,
    image: "/img/service-bartrasur.jpg",
    imageAlt: "Einseifen des Bartes vor der Rasur",
  },
  {
    icon: "\u2605",
    title: "Kinderhaarschnitt",
    note: "Bis 10 Jahre",
    price: 15,
    image: "/img/service-kinder.jpg",
    imageAlt: "Kinderhaarschnitt mit Schere und Kamm",
  },
];

export const EXTRA_SERVICES: readonly ExtraService[] = [
  { title: "Augenbrauen zupfen", price: 8 },
  { title: "Nasenwachs", price: 3 },
  { title: "Ohrenwachs", price: 3 },
  { title: "Haare waschen", price: 3 },
];
