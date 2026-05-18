import { cache } from "react";
import { apiInstance } from "@/shared/api";
import { API_ENDPOINTS } from "@/shared/config";
import type { MainPageData } from "./types";

export const getMainPage = cache(async (): Promise<MainPageData | null> => {
  try {
    const { data } = await apiInstance.get<{ data: MainPageData }>(API_ENDPOINTS.mainPage);
    return data?.data ?? null;
  } catch (error) {
    console.error("Ошибка при получении главной страницы:", error);
    return null;
  }
});
