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
  /** Прямая ссылка на изображение Unsplash */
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

const UNSPLASH = "https://images.unsplash.com/";

export const GALLERY: readonly GalleryItem[] = [
  { src: `${UNSPLASH}photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=760&q=85`, title: "Side Part & Skin Fade", category: "klassisch", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1521498542256-5aeb47ba2b36?auto=format&fit=crop&w=760&q=85`, title: "Moderner Quiff & Low Fade", category: "modern", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=760&q=85`, title: "Kinder-Schnitt", category: "kinder", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=760&q=85`, title: "Buzz Cut & Skin Fade", category: "klassisch", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1521119989659-a83eee488004?auto=format&fit=crop&w=760&q=85`, title: "Locken & Taper Fade", category: "modern", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=760&q=85`, title: "Klassischer Kinder-Schnitt", category: "kinder", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1521369909029-2afed882baee?auto=format&fit=crop&w=760&q=85`, title: "Texturierter Crop", category: "modern", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1593702295094-aea22597af65?auto=format&fit=crop&w=760&q=85`, title: "Bartpflege im Detail", category: "bart", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=760&q=85`, title: "Zeitloser Schnitt für Kids", category: "kinder", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=760&q=85`, title: "Klassischer Side Part", category: "klassisch", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=760&q=85`, title: "Low Taper & Textur", category: "modern", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=760&q=80&sat=-20`, title: "Frischer Kinder-Schnitt", category: "kinder", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1517832207067-4db24a2ae47c?auto=format&fit=crop&w=760&q=85`, title: "Comb Over & High Fade", category: "klassisch", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1567894340315-735d7c361db0?auto=format&fit=crop&w=760&q=85`, title: "Moderner Mullet", category: "modern", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=760&q=85`, title: "French Crop & Taper", category: "modern", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=760&q=85`, title: "Kinder-Schnitt mit Stil", category: "kinder", width: 760, height: 1050 },
  { src: `${UNSPLASH}photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=760&q=85`, title: "Bart-Detail & Konturen", category: "bart", width: 760, height: 1050 },
];
