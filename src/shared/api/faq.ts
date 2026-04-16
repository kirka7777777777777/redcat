import { apiInstance } from "@/shared/api/instance";
import type { FAQResponse, FAQItem } from "@/shared/types/faq";

export async function getFAQs(): Promise<FAQItem[]> {
  const response = await apiInstance.get<FAQResponse>("/api/faqs");
  return response.data.data;
}
