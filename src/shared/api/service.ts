import { apiInstance } from "./instance";
import type { Service, ServicesResponse } from "@/shared/types/service";

/**
 * Получение списка всех опубликованных услуг
 */
export const getServices = async (): Promise<ServicesResponse> => {
  const response = await apiInstance.get<ServicesResponse>("/api/service");
  return response.data;
};

/**
 * Получение одной услуги по slug
 */
export const getServiceBySlug = async (slug: string): Promise<Service> => {
  const response = await apiInstance.get<{ service: Service }>(`/api/service/${slug}`);
  return response.data.service;
};
