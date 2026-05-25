import axios from "axios";
import { apiInstance } from "@/shared/api";
import { API_ENDPOINTS } from "@/shared/config";
import { normalizeCasesData } from "./normalize";
import type { Case, FiltersResponse } from "./types";

/**
 * Параметры для получения списка кейсов.
 */
export interface GetCasesParams {
  /** Массив id тегов для фильтрации */
  tags?: number[];
  /** id бизнес-статуса */
  businessStatus?: number;
  /** Статус публикации */
  status?: "published" | "draft" | "archived";
}

function buildCasesQuery(params?: GetCasesParams): Record<string, unknown> | undefined {
  if (!params) return undefined;

  const query: Record<string, unknown> = {};

  if (params.tags && params.tags.length > 0) {
    query["tags[]"] = params.tags;
  }
  if (params.businessStatus !== undefined) {
    query.business_status = params.businessStatus;
  }
  if (params.status) {
    query.status = params.status;
  }

  return Object.keys(query).length > 0 ? query : undefined;
}

/**
 * Получить список всех кейсов с фильтрацией.
 */
export async function getCases(params?: GetCasesParams): Promise<Case[]> {
  try {
    const response = await apiInstance.get(API_ENDPOINTS.cases.list, {
      params: buildCasesQuery(params),
      paramsSerializer: { indexes: null },
    });
    return normalizeCasesData(response.data);
  } catch (error) {
    console.error("Ошибка при получении кейсов:", error);
    throw error;
  }
}

/**
 * Получить один кейс по id.
 */
export async function getCaseById(id: number | string): Promise<Case | null> {
  try {
    const response = await apiInstance.get(API_ENDPOINTS.cases.byId(id));
    const cases = normalizeCasesData(response.data);
    return cases[0] ?? null;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    console.error(`Ошибка при получении кейса ${id}:`, error);
    return null;
  }
}

/**
 * Получить кейс по slug. Если в списке нашли укороченный объект без podcastUrl,
 * добираем полный кейс по id.
 */
export async function getCaseBySlug(slug: string): Promise<Case | null> {
  try {
    const allCases = await getCases();
    const targetCase = allCases.find((c) => c.slug === slug);

    if (!targetCase) {
      console.warn(`Кейс со slug "${slug}" не найден`);
      return null;
    }

    const needsFullCase =
      targetCase.id &&
      (!targetCase.podcastUrl ||
        (Boolean(targetCase.podcastUrl) && targetCase.podcastParticipants.length === 0));

    if (needsFullCase) {
      const fullCase = await getCaseById(targetCase.id);
      return fullCase ?? targetCase;
    }

    return targetCase;
  } catch (error) {
    console.error(`Ошибка при получении кейса по slug "${slug}":`, error);
    return null;
  }
}

/**
 * Получить доступные фильтры для кейсов (теги и бизнес-статусы).
 */
export async function getCasesFilters(): Promise<FiltersResponse> {
  try {
    const response = await apiInstance.get<FiltersResponse>(API_ENDPOINTS.cases.filters);
    return response.data;
  } catch (error) {
    console.error("Ошибка при получении фильтров:", error);
    throw error;
  }
}

/**
 * Счётчики кейсов по бизнес-статусам (главная страница).
 */
export async function getCasesCounts(): Promise<Record<string, number>> {
  try {
    const response = await apiInstance.get<Record<string, number>>(API_ENDPOINTS.cases.counts);
    return response.data;
  } catch (error) {
    console.error("Ошибка при получении счётчиков кейсов:", error);
    throw error;
  }
}
