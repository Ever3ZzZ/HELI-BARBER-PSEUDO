# KLINGE & STIL — демо-шаблон на Next.js + TypeScript + Tailwind

Премиальный одностраничный демо-сайт для вымышленного барбершопа KLINGE & STIL (Berlin).
Весь контент сайта — на немецком, комментарии в коде и эта инструкция — на русском.

---

## 1. Быстрый старт

Нужен Node.js 18.17+ (лучше 20+). Проверить: `node -v`.

```bash
npm install      # установить зависимости (один раз)
npm run dev      # режим разработки — http://localhost:3000
npm run build    # продакшн-сборка
npm run start    # запуск собранной версии
```

В режиме `dev` любое сохранение файла мгновенно обновляет страницу в браузере.

---

## 2. Структура проекта

```
klinge-stil-demo/
├─ public/
│  └─ img/                  # нейтральный SVG-логотип
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx         # обёртка всех страниц: шрифты, <html lang="de">, SEO
│  │  ├─ page.tsx           # главная страница: собирает секции по порядку
│  │  ├─ globals.css        # глобальные стили (зерно, masonry, reduced-motion)
│  │  └─ icon.png           # фавикон (Next подхватывает автоматически)
│  ├─ data/                 # ВЕСЬ КОНТЕНТ САЙТА — редактируйте здесь
│  │  ├─ site.ts            # адрес, телефон, часы работы, ссылки, отзыв
│  │  ├─ prices.ts          # все услуги и цены
│  │  └─ gallery.ts         # список фото галереи, категории, подписи
│  ├─ hooks/
│  │  └─ useInView.ts       # хук «элемент появился на экране» для анимаций
│  └─ components/           # секции и UI-элементы
│     ├─ Preloader.tsx      # заставка KLINGE & STIL при загрузке
│     ├─ Header.tsx         # шапка + мобильное меню
│     ├─ Hero.tsx           # первый экран (буквы, параллакс, частицы)
│     ├─ Marquee.tsx        # бегущая строка
│     ├─ About.tsx          # «Über uns»
│     ├─ Prices.tsx         # «Цены» (данные берёт из data/prices.ts)
│     ├─ Gallery.tsx        # галерея с фильтрами
│     ├─ Lightbox.tsx       # полноэкранный просмотр фото
│     ├─ Why.tsx            # «Почему KLINGE & STIL»
│     ├─ Testimonial.tsx    # отзыв
│     ├─ Contact.tsx        # контакты + карта
│     ├─ HoursTable.tsx     # часы работы с подсветкой «сегодня»
│     ├─ Cta.tsx, Footer.tsx
│     └─ Reveal.tsx, MagneticButton.tsx, Cursor.tsx, Particles.tsx, SectionHead.tsx
├─ tailwind.config.ts       # цвета, шрифты, анимации (дизайн-токены)
├─ tsconfig.json            # настройки TypeScript (strict-режим)
└─ next.config.mjs
```

### Где что менять (самое частое)

| Задача | Файл |
|---|---|
| Цена или новая услуга | `src/data/prices.ts` |
| Телефон / адрес / часы | `src/data/site.ts` |
| Добавить фото в галерею | добавить Unsplash URL в `src/data/gallery.ts` |
| Цвета / шрифты | `tailwind.config.ts` |
| Тексты секций | соответствующий компонент в `src/components/` |
| SEO (title, description) | `src/app/layout.tsx` |

Пример — добавить фото из Unsplash (размер 800×1000):

```ts
// src/data/gallery.ts — добавить в массив GALLERY:
{ src: "https://images.unsplash.com/photo-…?auto=format&fit=crop&w=800&q=85", title: "Neuer Schnitt", category: "modern", width: 800, height: 1000 },
```

---

## 3. Мини-курс TypeScript для JS-разработчика

TypeScript = тот же JavaScript + типы. Весь ваш JS-код — валидный TS.
Типы проверяются ТОЛЬКО при сборке — в браузер попадает обычный JS.

### 3.1. Базовые аннотации

```ts
const name: string = "KLINGE & STIL";   // тип после двоеточия
const price: number = 20;
const open: boolean = true;
const tags: string[] = ["fade", "crop"];  // массив строк

// Обычно тип писать НЕ нужно — TS выводит его сам:
const city = "Berlin"; // TS уже знает, что это string
```

### 3.2. Описание формы объекта: `type` и `interface`

```ts
// Почти взаимозаменяемы. В проекте есть и то и другое.
interface GalleryItem {
  src: string;
  title: string;
  width: number;
  height: number;
}

type Feature = {
  icon: string;
  title: string;
  text?: string; // знак ? = поле необязательное
};
```

Если забыть поле или опечататься — ошибка ещё до запуска, а не `undefined` в браузере. Это главная польза TS.

### 3.3. Union-типы («или-или»)

```ts
// Переменная может быть ТОЛЬКО одной из этих строк:
type Category = "klassisch" | "modern" | "kinder" | "bart";

let cat: Category = "modern";  // ✅
cat = "trendy";                // ❌ ошибка компиляции

// Очень частый паттерн — «значение или null»:
let lightboxIndex: number | null = null; // закрыто
lightboxIndex = 3;                       // открыто фото №3
```

См. живой пример: `src/data/gallery.ts` и `src/components/Gallery.tsx`.

### 3.4. Типизация функций

```ts
// аргументы: тип, после скобок — тип результата
function formatPrice(price: number): string {
  return `${price} €`;
}

// тип «функция» в пропсах:
type Props = {
  onClose: () => void;              // ничего не принимает, ничего не возвращает
  onNavigate: (index: number) => void; // принимает число
};
```

### 3.5. React + TS: пропсы компонентов

```tsx
type ButtonProps = {
  href: string;
  children: React.ReactNode;      // любой JSX-контент внутри компонента
  variant?: "gold" | "ghost";     // необязательный, с ограниченным набором значений
};

// деструктуризация + значение по умолчанию
function Button({ href, children, variant = "gold" }: ButtonProps) {
  return <a href={href}>{children}</a>;
}
```

Живые примеры: `MagneticButton.tsx`, `Reveal.tsx`, `Lightbox.tsx`.

### 3.6. React + TS: хуки

```tsx
// Чаще всего тип выводится сам:
const [open, setOpen] = useState(false);          // boolean — автоматически

// Но если стартовое значение «уже» будущего типа — указываем явно:
const [index, setIndex] = useState<number | null>(null);
const [filter, setFilter] = useState<Category | "alle">("alle");

// useRef на DOM-элемент: указываем тип элемента + null
const ref = useRef<HTMLDivElement | null>(null);
// теперь ref.current?.getBoundingClientRect() — TS знает все методы div'а
```

Знак `?.` (optional chaining) — это из обычного JS: «вызови, если не null».

### 3.7. События мыши/клавиатуры

```tsx
import type { MouseEvent } from "react";

// Событие React на конкретном элементе:
const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
  console.log(e.clientX); // TS знает: это число
};

// Событие браузера (addEventListener) — глобальный тип:
const onKey = (e: KeyboardEvent) => {
  if (e.key === "Escape") { /* ... */ }
};
```

Важно: `MouseEvent` из React и браузерный `MouseEvent` — разные типы.
Если нужен браузерный внутри файла, где импортирован React-овский — пишем `globalThis.MouseEvent` (см. `Cursor.tsx`, `Hero.tsx`).

### 3.8. Дженерики (обобщённые типы)

```ts
// <T> — «параметр-тип». Функция работает с любым типом,
// но внутри одного вызова тип зафиксирован.
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}
first([1, 2, 3]);        // T = number, результат number | undefined
first(["a", "b"]);      // T = string

// В проекте: useInView<HTMLDivElement>() — говорим хуку,
// какой именно DOM-элемент он будет наблюдать (см. hooks/useInView.ts)
```

### 3.9. `as const` и `readonly`

```ts
export const SITE = {
  phoneDisplay: "030 12345678",
} as const;
// Без as const: тип поля — string (любая строка).
// С as const: тип — ровно "030 12345678", и объект нельзя менять.

const items: readonly string[] = ["a", "b"];
items.push("c"); // ❌ массив только для чтения
```

### 3.10. Специфика Next.js App Router

- **Серверные компоненты (по умолчанию):** без `useState`/`useEffect`/событий. Рендерятся на сервере — быстрее и меньше JS в браузере (`About.tsx`, `Prices.tsx`, `Footer.tsx`…).
- **Клиентские компоненты:** первая строка файла — `"use client";`. Нужны для интерактива (`Gallery.tsx`, `Header.tsx`, `Hero.tsx`…).
- **Картинки:** `next/image` вместо `<img>` — автоматическая оптимизация, lazy loading, нет «прыжков» макета. Обязательны `width`/`height` (или `fill`).
- **Шрифты:** `next/font/google` в `layout.tsx` — без внешних запросов к Google в рантайме.
- **Алиас `@/`:** настроен в `tsconfig.json`; `@/components/...` = `src/components/...` — без длинных `../../..`.

### 3.11. Частые ошибки компилятора и что они значат

| Ошибка | Перевод |
|---|---|
| `Type 'string' is not assignable to type 'Category'` | Строка не входит в список разрешённых значений union-типа |
| `Object is possibly 'null'` | Сначала проверьте: `if (!ref.current) return;` или используйте `?.` |
| `Property 'x' does not exist on type 'y'` | Опечатка в имени поля или поле не описано в типе |
| `Argument of type 'X' is not assignable to parameter of type 'Y'` | Функция ждёт другой тип аргумента |

Золотое правило: ошибка TS — это не «мешающий запрет», а найденный до запуска баг, который в JS вы бы ловили в браузере.

---

## 4. Деплой

Самый простой вариант — [Vercel](https://vercel.com) (создатели Next.js, бесплатно для таких проектов):

1. Залить папку в GitHub-репозиторий.
2. На vercel.com → Add New Project → выбрать репозиторий → Deploy (настройки по умолчанию подходят).
3. Подключить домен в настройках проекта.

После покупки домена не забудьте (помечено TODO в коде):

- добавить `openGraph.url` и `openGraph.images` в `src/app/layout.tsx`;
- проверить данные в `src/data/site.ts`.

---

## 5. Команды-шпаргалка

```bash
npm run dev      # разработка
npm run build    # сборка + проверка типов (запускайте перед деплоем)
npx tsc --noEmit # только проверить типы, без сборки
```
