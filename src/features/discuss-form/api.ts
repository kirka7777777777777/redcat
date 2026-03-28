import { apiInstance } from "@/shared/api";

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
 * Маппинг значений бюджета из формы в ID для API
 */
const BUDGET_MAP: Record<string, number> = {
  "до 5 млн": 1,
  "5-10 млн": 2,
  "10-25 млн": 3,
  "более 25 млн": 4,
};

/**
 * Создать новую заявку
 * @param data - Данные заявки
 * @returns Ответ от API
 */
export async function createApplication(
  data: CreateApplicationData
): Promise<CreateApplicationResponse> {
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api-redcat-cms.dev.redcat.one";

    console.log("📤 Отправка заявки:");
    console.log("   API URL:", API_URL);
    console.log("   Полный URL:", `${API_URL}/api/applications/create`);
    console.log("   Данные:", data);

    const response = await apiInstance.post<CreateApplicationResponse>(
      "/api/applications/create",
      data,
      {
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ Ответ API:", response.data);
    return response.data;
  } catch (error) {
    console.error("❌ Ошибка при создании заявки:", error);
    throw error;
  }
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
  // Маппим значение бюджета в ID
  const budgetId = BUDGET_MAP[formData.budget] || 1;

  const applicationData: CreateApplicationData = {
    name: formData.name,
    contact: formData.contact,
    budget_id: budgetId,
    message: formData.description,
    consent_given: formData.consent,
  };

  return createApplication(applicationData);
}
