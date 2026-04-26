import { apiInstance } from "@/shared/api";
import { API_ENDPOINTS } from "@/shared/config";
import type { FAQItem, FAQResponse } from "./types";

export async function getFAQs(): Promise<FAQItem[]> {
  const response = await apiInstance.get<FAQResponse>(API_ENDPOINTS.faqs);
  return response.data.data;
}
