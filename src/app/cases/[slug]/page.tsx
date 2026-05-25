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
      console.warn("Backend did not respond when generating paths. Using empty list.");
      return [];
    }

    const contentType = response.headers.get("content-type");
    if (!contentType?.includes("application/json")) {
      console.warn("Backend did not return JSON when generating paths. Using empty list.");
      return [];
    }

    const data = await response.json();
    const cases = data?.cases || [];

    return cases.map((item: { slug: string }) => ({
      slug: item.slug,
    }));
  } catch (error) {
    console.error("Error generating paths:", error);
    return [];
  }
}

export default function Page() {
  return <CaseClient />;
}
