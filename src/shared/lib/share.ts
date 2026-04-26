/**
 * Поддерживаемые платформы для шеринга.
 */
export const SHARE_PLATFORMS = ["telegram", "vk", "whatsapp", "copy"] as const;

export type SharePlatform = (typeof SHARE_PLATFORMS)[number];

/**
 * Шаблоны share-ссылок. Хранятся отдельно от компонентов,
 * чтобы их можно было переиспользовать на разных страницах
 * и легко добавлять новые платформы.
 */
const SHARE_URL_BUILDERS: Record<Exclude<SharePlatform, "copy">, (url: string, text: string) => string> = {
  telegram: (url, text) =>
    `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  vk: (url, text) =>
    `https://vk.com/share.php?url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`,
  whatsapp: (url, text) => `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
};

/**
 * Возвращает URL для шеринга в указанной платформе.
 * Для платформы `copy` возвращается исходный URL — его обычно
 * нужно копировать в буфер, а не открывать.
 */
export function getShareUrl(platform: SharePlatform, url: string, text: string): string {
  if (platform === "copy") return url;
  const builder = SHARE_URL_BUILDERS[platform];
  return builder ? builder(url, text) : url;
}
