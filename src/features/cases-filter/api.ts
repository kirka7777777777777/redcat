import { apiInstance } from "@/shared/api";

/**
 * Данные фильтра из API
 */
export interface FilterTag {
  id: number;
  name: string;
}

export interface FilterBusinessStatus {
  id: number;
  name: string;
}

export interface FiltersResponse {
  tags: FilterTag[];
  business_statuses: FilterBusinessStatus[];
}

/**
 * Получить доступные фильтры для кейсов
 * @returns Объект с тегами и статусами
 */
export async function getCasesFilters(): Promise<FiltersResponse> {
  try {
    const response = await apiInstance.get<FiltersResponse>("/api/cmsCases/filters", {
      headers: {
        accept: "application/json",
      },
    });

    return response.data;
  } catch (error) {
    console.error("Ошибка при получении фильтров:", error);
    throw error;
  }
}
