/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
      unoptimized: true,
  },
  reactStrictMode: true,
  sassOptions: {
    includePaths: ['./src'],
  },
  // Оптимизация изображений
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Исключаем папку pages из обработки Next.js (используем только App Router)
  pageExtensions: ['tsx', 'ts', 'jsx', 'js'],
  // Настройка импорта SVG как React компонентов
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    });
    return config;
  },
  // Отключаем Turbopack, так как используем webpack для SVG
  turbopack: undefined,
};

module.exports = nextConfig;

