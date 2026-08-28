/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Фото отдаются как есть, без сервиса оптимизации Next (image optimizer).
  // Все картинки проекта уже сжаты заранее, поэтому так надёжнее:
  // на телефонах не будет «зависших» пустых карточек из-за оптимизатора.
  images: { unoptimized: true },
};

export default nextConfig;
