import type { Case } from "./types";
import { publicImages } from "@/shared/assets";
import { buildStorageUrl } from "@/shared/config";

const CASES_DEFAULT_IMAGE = publicImages.catInHand;
const CASES_DEFAULT_SERVICE = "РАЗРАБОТКА";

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
