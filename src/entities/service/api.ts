import { apiInstance } from "@/shared/api";
import { API_ENDPOINTS } from "@/shared/config";
import type { Service, ServicesResponse } from "./types";

export const getServices = async (): Promise<ServicesResponse> => {
  const response = await apiInstance.get<ServicesResponse>(API_ENDPOINTS.services.list);
  return response.data;
};

export const getServiceBySlug = async (slug: string): Promise<Service> => {
  const response = await apiInstance.get<{ service: Service }>(
    API_ENDPOINTS.services.bySlug(slug)
  );
  return response.data.service;
};
