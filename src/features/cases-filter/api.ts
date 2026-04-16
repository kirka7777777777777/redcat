const API_HOST = process.env.NEXT_PUBLIC_API_URL || "https://api-redcat-cms.dev.redcat.one";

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
    const url = `${API_HOST}/api/cmsCases/filters`;

    const response = await fetch(url, {
      headers: {
        accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return response.json();
  } catch (error) {
    console.error("Ошибка при получении фильтров:", error);
    throw error;
  }
}
