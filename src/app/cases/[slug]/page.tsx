import CaseClient from "./CaseClient";
import { API_HOST, API_ENDPOINTS } from "@/shared/config";

const STATIC_PARAMS_REVALIDATE_SECONDS = 3600;

export async function generateStaticParams() {
  try {
    const response = await fetch(`${API_HOST}${API_ENDPOINTS.cases.list}`, {
      headers: { accept: "application/json" },
      next: { revalidate: STATIC_PARAMS_REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      console.warn("⚠ Бэкенд не ответил при генерации путей. Используем пустой список.");
      return [];
    }

    const contentType = response.headers.get("content-type");
    if (!contentType?.includes("application/json")) {
      console.warn("⚠ Бэкенд не отдал JSON. Используем пустой список.");
      return [];
    }

    const data = await response.json();
    const cases = data?.cases || [];

    return cases.map((item: { slug: string }) => ({
      slug: item.slug,
    }));
  } catch (error) {
    console.error(" Ошибка при генерации путей:", error);
    return [];
  }
}

export default function Page() {
  return <CaseClient />;
}
