import { cache } from "react";
import { apiInstance } from "@/shared/api";
import { API_ENDPOINTS } from "@/shared/config";
import type { AboutPageData } from "./types";

export const getAboutPage = cache(async (): Promise<AboutPageData | null> => {
  try {
    const { data } = await apiInstance.get<{ data: AboutPageData }>(
      API_ENDPOINTS.about
    );
    return data?.data ?? null;
  } catch (error) {
    console.error("Ошибка при получении страницы «О компании»:", error);
    return null;
  }
});
