import { cache } from "react";
import { apiInstance } from "@/shared/api";
import { API_ENDPOINTS } from "@/shared/config";
import type { ContactPageData } from "./types";

export const getContactPage = cache(async (): Promise<ContactPageData | null> => {
  try {
    const { data } = await apiInstance.get<{ data: ContactPageData[] }>(
      API_ENDPOINTS.contact
    );
    const first = data?.data?.[0];
    return first ?? null;
  } catch (error) {
    console.error("Ошибка при получении страницы «Контакты»:", error);
    return null;
  }
});
