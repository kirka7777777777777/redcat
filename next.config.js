const path = require("path");

const API_HOST =
  process.env.NEXT_PUBLIC_API_URL || "https://api-redcat-cms.dev.redcat.one";

// `output: "export"` форсит чисто статический экспорт под nginx и при этом
// отключает rewrites/headers. Поэтому статику собираем только в проде; в dev
// поднимаем обычный `next dev` и проксируем API через rewrites, чтобы обойти
// CORS на стороне бэкенда (браузер ходит на тот же origin localhost:3000).
const isProd = process.env.NODE_ENV === "production";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isProd ? { output: "export" } : {}),
  reactStrictMode: true,
  async rewrites() {
    if (isProd) return [];
    return [
      { source: "/api/:path*", destination: `${API_HOST}/api/:path*` },
      { source: "/storage/:path*", destination: `${API_HOST}/storage/:path*` },
    ];
  },
  sassOptions: {
    // Абсолютные пути надёжнее: позволяют писать `@use "shared/styles" as *;`
    // из любого .module.scss-файла, где бы он ни лежал.
    // `loadPaths` — современное имя в dart-sass 1.x, `includePaths` — алиас
    // для совместимости со старыми версиями sass-loader.
    loadPaths: [path.resolve(__dirname, "src")],
    includePaths: [path.resolve(__dirname, "src")],
  },
  // Настройка Turбopack для совместимости
  turbopack: {},
  // Оптимизация изображений
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
  // Исключаем папку pages из обработки Next.js (используем только App Router)
  pageExtensions: ["tsx", "ts", "jsx", "js"],
  // Настройка импорта SVG как React компонентов
  webpack(config) {
    // 1) Находим встроенное правило Next/Webpack, которое матчится на svg, и исключаем из него svg
    const existingSvgRule = config.module.rules.find((rule) => {
      if (!rule || typeof rule !== "object") return false;
      if (!("test" in rule)) return false;
      const { test } = rule;
      return test instanceof RegExp ? test.test(".svg") : false;
    });

    if (existingSvgRule && typeof existingSvgRule === "object") {
      existingSvgRule.exclude = [
        ...(Array.isArray(existingSvgRule.exclude)
          ? existingSvgRule.exclude
          : existingSvgRule.exclude
            ? [existingSvgRule.exclude]
            : []),
        /\.svg$/i,
      ];
    }

    // 2) *.svg?url -> файл (asset/resource)
    config.module.rules.push({
      test: /\.svg$/i,
      resourceQuery: /url/,
      type: "asset/resource",
    });

    // 3) *.svg (без ?url) -> React компонент через SVGR
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      resourceQuery: { not: [/url/] },
      use: ["@svgr/webpack"],
    });
    return config;
  },
};

module.exports = nextConfig;
