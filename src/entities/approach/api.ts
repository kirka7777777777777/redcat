import { cache } from "react";
import { API_HOST, API_ENDPOINTS } from "@/shared/config";
import type { ApproachPageData } from "./types";
import { parseApproachesApiJson } from "./normalize";

/**
 * Загрузка через `fetch` к абсолютному URL.
 * `cache: "no-store"` — не кешировать в Data Cache Next (иначе возможны устаревшие/пустые карточки).
 */
export const getApproachPage = cache(async (): Promise<ApproachPageData | null> => {
  try {
    const url = `${API_HOST}${API_ENDPOINTS.approaches}`;
    const response = await fetch(url, {
      headers: { accept: "application/json" },
      cache: "no-store",
    });

    if (!response.ok) {
      console.warn("Подход: API вернул статус", response.status, url);
      return null;
    }

    const json: unknown = await response.json();
    return parseApproachesApiJson(json);
  } catch (error) {
    console.error("Ошибка при получении страницы «Подход»:", error);
    return null;
  }
});
