import { cache } from "react";
import { apiInstance } from "@/shared/api";
import { API_ENDPOINTS } from "@/shared/config";
import type { StagesOfWorkItem } from "./types";

export const getStagesOfWork = cache(async (): Promise<StagesOfWorkItem[]> => {
  try {
    const { data } = await apiInstance.get<{ data: StagesOfWorkItem[] }>(
      API_ENDPOINTS.stagesOfWork
    );
    return data?.data ?? [];
  } catch (error) {
    console.error("Ошибка при получении этапов работы:", error);
    return [];
  }
});
