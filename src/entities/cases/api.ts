import type { Case } from "./types";
import { normalizeCasesData } from "./normalize";

const API_HOST = process.env.NEXT_PUBLIC_API_URL || "https://api-redcat-cms.dev.redcat.one";

/**
 * Параметры для получения списка кейсов
 */
export interface GetCasesParams {
  /** Массив ID тегов для фильтрации */
  tags?: number[];
  /** ID статуса кейса */
  businessStatus?: number;
  /** Статус публикации */
  status?: "published" | "draft" | "archived";
}

/**
 * Получить список всех кейсов с фильтрацией
 * @param params - Параметры фильтрации
 * @returns Массив нормализованных кейсов
 */
export async function getCases(params?: GetCasesParams): Promise<Case[]> {
  try {
    const searchParams = new URLSearchParams();

    if (params?.tags && params.tags.length > 0) {
      params.tags.forEach((tagId) => {
        searchParams.append("tags[]", String(tagId));
      });
    }

    if (params?.businessStatus) {
      searchParams.append("business_status", String(params.businessStatus));
    }

    if (params?.status) {
      searchParams.append("status", params.status);
    }

    const queryString = searchParams.toString();
    const url = `${API_HOST}/api/cmsCases${queryString ? `?${queryString}` : ""}`;

    const response = await fetch(url, {
      headers: {
        accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return normalizeCasesData(data);
  } catch (error) {
    console.error("Ошибка при получении кейсов:", error);
    throw error;
  }
}

/**
 * Получить один кейс по ID
 * @param id - ID кейса
 * @returns Кейс или null
 */
export async function getCaseById(id: number | string): Promise<Case | null> {
  try {
    const url = `${API_HOST}/api/cmsCases/${id}`;

    const response = await fetch(url, {
      headers: {
        accept: "application/json",
      },
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    const cases = normalizeCasesData(data);
    return cases[0] ?? null;
  } catch (error) {
    console.error(`Ошибка при получении кейса ${id}:`, error);
    return null;
  }
}

/**
 * Получить кейс по slug
 * @param slug - Slug кейса
 * @returns Кейс или null
 */
export async function getCaseBySlug(slug: string): Promise<Case | null> {
  try {
    // Сначала получаем все кейсы и находим нужный по slug
    const allCases = await getCases();
    const targetCase = allCases.find((c) => c.slug === slug);

    if (!targetCase) {
      console.warn(`Кейс со slug "${slug}" не найден`);
      return null;
    }

    // Если нашли, но podcastUrl пустой, пробуем получить полный кейс по ID
    if (!targetCase.podcastUrl && targetCase.id) {
      const fullCase = await getCaseById(targetCase.id);
      return fullCase;
    }

    return targetCase;
  } catch (error) {
    console.error(`Ошибка при получении кейса по slug "${slug}":`, error);
    return null;
  }
}
