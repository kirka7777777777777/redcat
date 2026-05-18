import { env } from "./env";

/**
 * Базовый URL API. Источник: переменная окружения `NEXT_PUBLIC_API_URL`.
 * Используется единственный раз — здесь. Везде в проекте импортировать `API_HOST`.
 */
export const API_HOST = env.apiUrl;

/**
 * Префикс публичного хранилища файлов на бекенде.
 */
export const STORAGE_PREFIX = "/storage";

/**
 * Эндпоинты API. Все пути собираем здесь, чтобы не дублировать строки по проекту.
 */
export const API_ENDPOINTS = {
  about: "/api/about",
  approaches: "/api/approaches",
  contact: "/api/contact",
  mainPage: "/api/mainPage",
  applications: {
    create: "/api/applications/create",
  },
  cases: {
    list: "/api/cmsCases",
    byId: (id: number | string) => `/api/cmsCases/${id}`,
    filters: "/api/cmsCases/filters",
    counts: "/api/cmsCases/counts",
  },
  faqs: "/api/faqs",
  stagesOfWork: "/api/stagesOfWork",
  services: {
    list: "/api/service",
    bySlug: (slug: string) => `/api/service/${slug}`,
  },
} as const;

/**
 * Собирает абсолютный URL к файлу в `/storage/...`.
 *
 * - Если путь уже абсолютный (`http(s)://...`), возвращает его как есть.
 * - Иначе приклеивает `API_HOST` и при необходимости префикс `/storage`.
 */
export function buildStorageUrl(path: string): string {
  if (!path) return path;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;

  const normalized = path.startsWith("/") ? path : `/${path}`;
  const hasStoragePrefix = normalized.startsWith(STORAGE_PREFIX);

  return `${API_HOST}${hasStoragePrefix ? "" : STORAGE_PREFIX}${normalized}`;
}
