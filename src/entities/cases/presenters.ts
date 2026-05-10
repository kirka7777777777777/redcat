import type { Case } from "./types";
import { publicImages } from "@/shared/assets";
import { buildStorageUrl } from "@/shared/config";

const CASES_DEFAULT_IMAGE = publicImages.catInHand;
const CASES_DEFAULT_SERVICE = "РАЗРАБОТКА";

export type CaseServiceLineItem = {
  id: number;
  label: string;
};

export function getCaseServiceLineItems(caseItem: Case): CaseServiceLineItem[] {
  if (!caseItem.services?.length) {
    return [{ id: 0, label: CASES_DEFAULT_SERVICE }];
  }
  return caseItem.services.map((service) => ({
    id: service.id,
    label: service.name.toUpperCase(),
  }));
}

export function getCaseTagLineItems(caseItem: Case): CaseServiceLineItem[] {
  if (!caseItem.tags?.length) return [];
  return caseItem.tags.map((tag) => ({
    id: tag.id,
    label: tag.name.toUpperCase(),
  }));
}

/**
 * Лейблы под карточкой кейса: приоритет тегам, иначе услуги (как раньше).
 */
export function getCaseCardLineItems(caseItem: Case): CaseServiceLineItem[] {
  const fromTags = getCaseTagLineItems(caseItem);
  if (fromTags.length > 0) return fromTags;
  return getCaseServiceLineItems(caseItem);
}

export function getCasePreviewImage(caseItem: Case): string {
  if (!caseItem.videoPreview) {
    return CASES_DEFAULT_IMAGE;
  }

  return buildStorageUrl(caseItem.videoPreview);
}

export function getCaseServicesLabel(caseItem: Case): string {
  if (!caseItem.services?.length) {
    return CASES_DEFAULT_SERVICE;
  }

  return caseItem.services.map((service) => service.name.toUpperCase()).join(" • ");
}
