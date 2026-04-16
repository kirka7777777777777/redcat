import axios from "axios";
import { handleApiError } from "@/shared/lib/handleApiError";

// Явно указываем URL - process.env может быть undefined в некоторых случаях
const API_HOST = process.env.NEXT_PUBLIC_API_URL || "https://api-redcat-cms.dev.redcat.one";

console.log("[API] baseURL:", API_HOST);

export const apiInstance = axios.create({
  baseURL: API_HOST,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    handleApiError(error);
    return Promise.reject(error);
  }
);
