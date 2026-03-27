import CaseClient from "./CaseClient";

// 1. Функция генерации путей (Серверная часть)
export async function generateStaticParams() {
  try {
    const API_HOST = "https://api-redcat-cms.dev.redcat.one";

    const response = await fetch(`${API_HOST}/api/cmsCases`, {
      headers: { accept: "application/json" },
      // Отключаем кеширование для билда, чтобы точно взять свежие данные
      cache: "no-store",
    });

    // Проверяем тип контента перед парсингом
    const contentType = response.headers.get("content-type");
    if (!response.ok || !contentType?.includes("application/json")) {
      console.warn("⚠ Бэкенд не отдал JSON при сборке. Используем пустой список ID.");
      return [];
    }

    const data = await response.json();

    // Безопасно достаем массив кейсов
    const cases = data?.cases || [];

    return cases.map((item: { id: number }) => ({
      id: String(item.id),
    }));
  } catch (error) {
    console.error("❌ Ошибка при сборке ID:", error);
    // Возвращаем пустой массив, чтобы билд НЕ падал
    return [];
  }
}

// 2. Сама страница (Серверный компонент)
// В Next.js 15+ params — это Promise
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CaseClient id={id} />;
}
