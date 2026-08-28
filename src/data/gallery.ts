/**
 * Данные галереи.
 *
 * `Category` — это union-тип (объединение строковых литералов):
 * переменная такого типа может быть ТОЛЬКО одной из этих строк.
 * Если опечататься ("modern1") — TypeScript сразу покажет ошибку.
 */
export type Category = "klassisch" | "modern" | "kinder" | "bart";

/** Фильтр галереи: либо конкретная категория, либо "alle" (все) */
export type GalleryFilter = Category | "alle";

/** Описание одной фотографии в галерее */
export interface GalleryItem {
  /** Путь к файлу в папке public/ */
  src: string;
  /** Подпись на немецком */
  title: string;
  category: Category;
  /** Ширина/высота оригинала — нужны компоненту next/image */
  width: number;
  height: number;
}

/** Подписи категорий для бейджей и фильтров (Record = объект-словарь) */
export const CATEGORY_LABELS: Record<Category, string> = {
  klassisch: "Klassisch",
  modern: "Modern",
  kinder: "Kinder",
  bart: "Bart",
};

export const FILTERS: readonly { value: GalleryFilter; label: string }[] = [
  { value: "alle", label: "Alle" },
  { value: "klassisch", label: "Klassisch & Fade" },
  { value: "modern", label: "Modern" },
  { value: "kinder", label: "Kinder" },
  { value: "bart", label: "Bart" },
];

export const GALLERY: readonly GalleryItem[] = [
  { src: "/img/p01.jpg", title: "Side Part & Skin Fade", category: "klassisch", width: 593, height: 900 },
  { src: "/img/p04.jpg", title: "Moderner Quiff & Low Fade", category: "modern", width: 549, height: 900 },
  { src: "/img/p02.jpg", title: "Kids-Schnitt mit Design", category: "kinder", width: 680, height: 900 },
  { src: "/img/p17.jpg", title: "Buzz Cut & Skin Fade", category: "klassisch", width: 558, height: 900 },
  { src: "/img/p08.jpg", title: "Locken & Taper Fade", category: "modern", width: 684, height: 900 },
  { src: "/img/p12.jpg", title: "Side Part & Design für Kids", category: "kinder", width: 716, height: 900 },
  { src: "/img/p11.jpg", title: "Texturierter Crop", category: "modern", width: 664, height: 892 },
  { src: "/img/p14.jpg", title: "Bartpflege im Detail", category: "bart", width: 662, height: 888 },
  { src: "/img/p16.jpg", title: "Comb Over für Kids", category: "kinder", width: 847, height: 900 },
  { src: "/img/p06.jpg", title: "Klassischer Side Part", category: "klassisch", width: 661, height: 900 },
  { src: "/img/p09.jpg", title: "Low Taper & Textur", category: "modern", width: 588, height: 900 },
  { src: "/img/p15.jpg", title: "Design-Schnitt für Kids", category: "kinder", width: 640, height: 900 },
  { src: "/img/p07.jpg", title: "Comb Over & High Fade", category: "klassisch", width: 725, height: 900 },
  { src: "/img/p18.jpg", title: "Modern Mullet", category: "modern", width: 891, height: 900 },
  { src: "/img/p05.jpg", title: "French Crop & Taper", category: "modern", width: 676, height: 900 },
  { src: "/img/p03.jpg", title: "Frisch gestylt – Kids", category: "kinder", width: 731, height: 900 },
  { src: "/img/p10.jpg", title: "Familienbesuch bei HELI", category: "kinder", width: 681, height: 900 },
];
