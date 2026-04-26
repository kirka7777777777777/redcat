import { apiInstance } from "@/shared/api";
import { API_ENDPOINTS } from "@/shared/config";
import { BUDGET_MAP, DEFAULT_BUDGET_ID } from "./constants";

/**
 * Данные для создания заявки
 */
export interface CreateApplicationData {
  name: string;
  contact: string;
  budget_id: number;
  message: string;
  consent_given: boolean;
}

/**
 * Ответ от API при создании заявки
 */
export interface CreateApplicationResponse {
  status: string;
  message: string;
}

/**
 * Создать новую заявку
 * @param data - Данные заявки
 * @returns Ответ от API
 */
export async function createApplication(
  data: CreateApplicationData
): Promise<CreateApplicationResponse> {
  const response = await apiInstance.post<CreateApplicationResponse>(
    API_ENDPOINTS.applications.create,
    data,
    {
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
}

/**
 * Отправить заявку из формы обсуждения
 * @param formData - Данные из формы DiscussModal
 * @returns Ответ от API
 */
export async function submitDiscussForm(formData: {
  name: string;
  contact: string;
  description: string;
  budget: string;
  consent: boolean;
}): Promise<CreateApplicationResponse> {
  const budgetId = BUDGET_MAP[formData.budget] ?? DEFAULT_BUDGET_ID;

  const applicationData: CreateApplicationData = {
    name: formData.name,
    contact: formData.contact,
    budget_id: budgetId,
    message: formData.description,
    consent_given: formData.consent,
  };

  return createApplication(applicationData);
}
