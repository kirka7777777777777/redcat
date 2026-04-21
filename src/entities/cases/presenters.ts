import type { Case } from "./types";
import { publicImages } from "@/shared/assets";

const CASES_API_HOST = process.env.NEXT_PUBLIC_API_URL || "https://api-redcat-cms.dev.redcat.one";

const CASES_DEFAULT_IMAGE = publicImages.catInHand;
const CASES_DEFAULT_SERVICE = "РАЗРАБОТКА";
const CASES_STORAGE_PREFIX = "/storage";

export function getCasePreviewImage(caseItem: Case): string {
  if (!caseItem.videoPreview) {
    return CASES_DEFAULT_IMAGE;
  }

  if (caseItem.videoPreview.startsWith("http")) {
    return caseItem.videoPreview;
  }

  const normalizedPath = caseItem.videoPreview.startsWith("/")
    ? caseItem.videoPreview
    : `/${caseItem.videoPreview}`;
  const hasStoragePrefix = normalizedPath.startsWith(CASES_STORAGE_PREFIX);

  return `${CASES_API_HOST}${hasStoragePrefix ? "" : CASES_STORAGE_PREFIX}${normalizedPath}`;
}

export function getCaseServicesLabel(caseItem: Case): string {
  if (!caseItem.services?.length) {
    return CASES_DEFAULT_SERVICE;
  }

  return caseItem.services.map((service) => service.name.toUpperCase()).join(" • ");
}
