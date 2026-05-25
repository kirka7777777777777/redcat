import { apiInstance } from "@/shared/api";
import { API_ENDPOINTS } from "@/shared/config";
import { BUDGET_MAP, DEFAULT_BUDGET_ID } from "./constants";

export interface CreateApplicationData {
  name: string;
  contact: string;
  budget_id: number;
  message: string;
  consent_given: boolean;
}

export interface CreateApplicationResponse {
  status: string;
  message: string;
}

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
