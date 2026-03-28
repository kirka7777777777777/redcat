import type { StorybookConfig } from "@storybook/nextjs";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["@storybook/addon-links", "@storybook/addon-docs", "@storybook/addon-essentials"],
  framework: {
    name: "@storybook/nextjs",
    options: {
      nextConfigPath: "../next.config.js",
    },
  },
  typescript: {
    reactDocgen: "react-docgen-typescript",
    check: false,
  },
  staticDirs: ["../public"],
  webpackFinal: async (config) => {
    if (!config.module) return config;

    // Исключаем svg из существующего правила, чтобы избежать конфликтов
    const existingSvgRule = config.module.rules?.find((rule: any) => {
      const test = rule?.test;
      return test instanceof RegExp ? test.test(".svg") : false;
    });

    if (existingSvgRule) {
      existingSvgRule.exclude = [
        ...(Array.isArray(existingSvgRule.exclude)
          ? existingSvgRule.exclude
          : existingSvgRule.exclude
            ? [existingSvgRule.exclude]
            : []),
        /\.svg$/i,
      ];
    }

    config.module.rules?.push(
      // *.svg?url -> файл
      {
        test: /\.svg$/i,
        resourceQuery: /url/,
        type: "asset/resource",
      },
      // *.svg (без ?url) -> React компонент
      {
        test: /\.svg$/i,
        issuer: /\.[jt]sx?$/,
        resourceQuery: { not: [/url/] },
        use: ["@svgr/webpack"],
      }
    );

    return config;
  },
};

export default config;
