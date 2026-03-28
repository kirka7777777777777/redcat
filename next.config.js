/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  reactStrictMode: true,
  sassOptions: {
    includePaths: ["./src"],
  },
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
    // чтобы избежать конфликтов (например, с image/asset loader'ом).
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
    const nextConfig = {
      trailingSlash: false, // or false
    };
    module.exports = nextConfig;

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
  // Настройка Turbopack (для Next.js 16+)
  turbopack: {
    resolveAlias: {},
  },
};

module.exports = nextConfig;
