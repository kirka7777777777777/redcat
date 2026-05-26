import axios from "axios";
import { apiInstance } from "@/shared/api";
import { API_ENDPOINTS } from "@/shared/config";
import { normalizeCasesData } from "./normalize";
import type { Case, FiltersResponse } from "./types";

export interface GetCasesParams {
  tags?: number[];
  businessStatus?: number;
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

// List response may omit podcast fields; refetch by id when needed
export async function getCaseBySlug(slug: string): Promise<Case | null> {
  try {
    const allCases = await getCases();
    const targetCase = allCases.find((c) => c.slug === slug);

    if (!targetCase) {
      console.warn(`Кейс со slug "${slug}" не найден`);
      return null;
    }

    const needsPodcastDetails =
      Boolean(targetCase.podcastUrl) && targetCase.podcastParticipants.length === 0;
    const needsSections =
      Boolean(targetCase.content) &&
      targetCase.contentBlocks.length === 0 &&
      targetCase.sections.length === 0;

    const needsFullCase =
      targetCase.id &&
      (!targetCase.podcastUrl || needsPodcastDetails || needsSections);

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

export async function getCasesFilters(): Promise<FiltersResponse> {
  try {
    const response = await apiInstance.get<FiltersResponse>(API_ENDPOINTS.cases.filters);
    return response.data;
  } catch (error) {
    console.error("Ошибка при получении фильтров:", error);
    throw error;
  }
}

export async function getCasesCounts(): Promise<Record<string, number>> {
  try {
    const response = await apiInstance.get<Record<string, number>>(API_ENDPOINTS.cases.counts);
    return response.data;
  } catch (error) {
    console.error("Ошибка при получении счётчиков кейсов:", error);
    throw error;
  }
}
