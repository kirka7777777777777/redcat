import { normalizeContentSections } from "@/shared/lib";
import type {
  ApiCase,
  ApiCaseService,
  ApiCaseTag,
  ApiCaseBusinessStatus,
  ApiCasePodcastParticipant,
  ApiCasesResponse,
  Case,
  CasesListResponse,
  CaseService,
  CaseTag,
  CaseBusinessStatus,
  CasePodcastParticipant,
} from "./types";

/**
 * Нормализует данные услуги из API
 */
export function normalizeService(apiService: ApiCaseService): CaseService {
  return {
    id: apiService.id,
    name: apiService.name,
  };
}

/**
 * Нормализует данные тега из API
 */
export function normalizeTag(apiTag: ApiCaseTag): CaseTag {
  return {
    id: apiTag.id,
    name: apiTag.name,
  };
}

/**
 * Нормализует данные бизнес-статуса из API
 */
export function normalizeBusinessStatus(apiStatus: ApiCaseBusinessStatus): CaseBusinessStatus {
  return {
    id: apiStatus.id,
    name: apiStatus.name,
  };
}

export function normalizePodcastParticipant(
  apiParticipant: ApiCasePodcastParticipant
): CasePodcastParticipant {
  return {
    name: apiParticipant.name,
    role: apiParticipant.role,
    image: apiParticipant.image,
    sortOrder: apiParticipant.sort_order,
  };
}

/**
 * Нормализует один кейс из API во внутренний формат
 */
export function normalizeCase(apiCase: ApiCase): Case {
  return {
    id: apiCase.id,
    slug: apiCase.slug,
    name: apiCase.name,
    shortDescription: apiCase.short_description,
    content: apiCase.content,
    metaTitle: apiCase.meta_title,
    metaDescription: apiCase.meta_description,
    status: apiCase.status_published,
    implementationDate: apiCase.implementation_date,
    videoUrl: apiCase.video_url,
    podcastUrl: apiCase.podcat_url ?? apiCase.podcast_url ?? null,
    videoPreview: apiCase.video_preview,
    caseImage: apiCase.case_image ?? null,
    podcastParticipants: (apiCase.podcast_participants ?? []).map(normalizePodcastParticipant),
    businessStatus: apiCase.business_status
      ? normalizeBusinessStatus(apiCase.business_status)
      : null,
    services: apiCase.services.map(normalizeService),
    tags: apiCase.tags.map(normalizeTag),
    sections: normalizeContentSections(apiCase.sections),
    createdAt: apiCase.created_at,
    updatedAt: apiCase.updated_at,
  };
}

/**
 * Нормализует ответ API со списком кейсов
 */
export function normalizeCasesResponse(apiResponse: ApiCasesResponse): CasesListResponse {
  return {
    cases: apiResponse.cases.map(normalizeCase),
  };
}

/**
 * Универсальная функция нормализации ответа API
 * Обрабатывает разные форматы ответов:
 * - { cases: [...] } — список кейсов
 * - { cmsCase: {...} } — одиночный кейс (объект)
 * - [...] — массив кейсов
 */
export function normalizeCasesData(data: unknown): Case[] {
  if (!data) return [];

  // Если это массив кейсов
  if (Array.isArray(data)) {
    return data.map((item) => normalizeCase(item as ApiCase));
  }

  // Если это объект
  if (typeof data === "object") {
    const obj = data as Record<string, unknown>;

    // Если есть свойство cases (массив)
    if (Array.isArray(obj.cases)) {
      return obj.cases.map((item) => normalizeCase(item as ApiCase));
    }

    // Если есть свойство cmsCase (одиночный кейс)
    if (obj.cmsCase && typeof obj.cmsCase === "object") {
      return [normalizeCase(obj.cmsCase as unknown as ApiCase)];
    }

    // Если это одиночный кейс (есть id и name)
    if ("id" in obj && "name" in obj) {
      return [normalizeCase(obj as unknown as ApiCase)];
    }
  }

  return [];
}
