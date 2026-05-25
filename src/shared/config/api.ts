import { env } from "./env";

export const API_HOST = env.apiUrl;

export const STORAGE_PREFIX = "/storage";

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

export function buildStorageUrl(path: string): string {
  if (!path) return path;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;

  const normalized = path.startsWith("/") ? path : `/${path}`;
  const hasStoragePrefix = normalized.startsWith(STORAGE_PREFIX);

  return `${API_HOST}${hasStoragePrefix ? "" : STORAGE_PREFIX}${normalized}`;
}
