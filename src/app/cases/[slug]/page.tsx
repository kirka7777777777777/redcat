import CaseClient from "./CaseClient";

// Генерация статических путей для всех кейсов по slug
export async function generateStaticParams() {
  try {
    const API_HOST = "https://api-redcat-cms.dev.redcat.one";

    const response = await fetch(`${API_HOST}/api/cmsCases`, {
      headers: { accept: "application/json" },
      // Кэшируем на 1 час для стабильности билда
      next: { revalidate: 3600 },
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

    // Генерируем пути по slug
    return cases.map((item: { slug: string }) => ({
      slug: item.slug,
    }));
  } catch (error) {
    console.error("❌ Ошибка при генерации путей:", error);
    // Возвращаем пустой массив, чтобы билд не падал
    return [];
  }
}

// Явно указываем, что хотим статическую генерацию
export const dynamicParams = false;

export default function Page() {
  return <CaseClient />;
}
