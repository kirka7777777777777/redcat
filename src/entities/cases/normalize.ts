import {
  estimateReadingTimeMinutes,
  normalizeContentSections,
  type ContentSection,
} from "@/shared/lib";
import type {
  ApiCase,
  ApiCaseContentBlock,
  ApiCaseService,
  ApiCaseTag,
  ApiCaseBusinessStatus,
  ApiCasePodcastParticipant,
  ApiCasesResponse,
  Case,
  CaseContentBlock,
  CasesListResponse,
  CaseService,
  CaseTag,
  CaseBusinessStatus,
  CasePodcastParticipant,
} from "./types";

function normalizeContentBlocks(raw: unknown): CaseContentBlock[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .map((item, index) => {
      if (!item || typeof item !== "object") return null;

      const block = item as ApiCaseContentBlock;
      const slug = String(block.slug ?? `block-${index}`);
      const title = String(block.title ?? "");
      const rawContent = String(block.raw_content ?? "");

      if (!title && !rawContent) return null;

      return { slug, title, rawContent };
    })
    .filter((block): block is CaseContentBlock => block !== null);
}

function normalizeCaseContent(raw: ApiCase["content"]): {
  content: string | null;
  contentBlocks: CaseContentBlock[];
} {
  if (!raw) return { content: null, contentBlocks: [] };
  if (typeof raw === "string") return { content: raw, contentBlocks: [] };
  if (Array.isArray(raw)) {
    return { content: null, contentBlocks: normalizeContentBlocks(raw) };
  }
  return { content: null, contentBlocks: [] };
}

function deriveSectionsFromContentBlocks(blocks: CaseContentBlock[]): ContentSection[] {
  return blocks.map((block, index) => ({
    id: index + 1,
    name: block.title,
    readingTime: estimateReadingTimeMinutes(block.rawContent),
    anchorId: block.slug,
  }));
}

function resolveCaseSections(
  apiSections: ApiCase["sections"],
  contentBlocks: CaseContentBlock[]
): ContentSection[] {
  const sections = normalizeContentSections(apiSections);
  if (sections.length > 0) return sections;
  return deriveSectionsFromContentBlocks(contentBlocks);
}

export function normalizeService(apiService: ApiCaseService): CaseService {
  return {
    id: apiService.id,
    name: apiService.name,
  };
}

export function normalizeTag(apiTag: ApiCaseTag): CaseTag {
  return {
    id: apiTag.id,
    name: apiTag.name,
  };
}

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

export function normalizeCase(apiCase: ApiCase): Case {
  const { content, contentBlocks } = normalizeCaseContent(apiCase.content);

  return {
    id: apiCase.id,
    slug: apiCase.slug,
    name: apiCase.name,
    shortDescription: apiCase.short_description,
    content,
    contentBlocks,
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
    sections: resolveCaseSections(apiCase.sections, contentBlocks),
    createdAt: apiCase.created_at,
    updatedAt: apiCase.updated_at,
  };
}

export function normalizeCasesResponse(apiResponse: ApiCasesResponse): CasesListResponse {
  return {
    cases: apiResponse.cases.map(normalizeCase),
  };
}

export function normalizeCasesData(data: unknown): Case[] {
  if (!data) return [];

  if (Array.isArray(data)) {
    return data.map((item) => normalizeCase(item as ApiCase));
  }

  if (typeof data === "object") {
    const obj = data as Record<string, unknown>;

    if (Array.isArray(obj.cases)) {
      return obj.cases.map((item) => normalizeCase(item as ApiCase));
    }

    if (obj.cmsCase && typeof obj.cmsCase === "object") {
      return [normalizeCase(obj.cmsCase as unknown as ApiCase)];
    }

    if ("id" in obj && "name" in obj) {
      return [normalizeCase(obj as unknown as ApiCase)];
    }
  }

  return [];
}
