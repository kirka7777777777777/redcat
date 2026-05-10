import { cache } from "react";
import { apiInstance } from "@/shared/api";
import { API_ENDPOINTS } from "@/shared/config";
import { faqListResponseSchema } from "./schema";
import type { FAQItem } from "./types";

export const getFAQs = cache(async (): Promise<FAQItem[]> => {
  try {
    const { data } = await apiInstance.get<unknown>(API_ENDPOINTS.faqs);
    const parsed = faqListResponseSchema.safeParse(data);
    if (!parsed.success) {
      console.error("Некорректный ответ FAQ:", parsed.error.flatten());
      return [];
    }
    const normalized: FAQItem[] = parsed.data.data.map((row) => ({
      id: row.id,
      question: row.question,
      answer: row.answer,
      sort_order: row.sort_order,
      created_at: row.created_at ?? "",
      updated_at: row.updated_at ?? "",
    }));
    return normalized.sort((a, b) => a.sort_order - b.sort_order);
  } catch (error) {
    console.error("Ошибка при получении FAQ:", error);
    return [];
  }
});
