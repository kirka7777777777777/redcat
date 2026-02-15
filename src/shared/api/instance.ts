import axios from "axios";
import { handleApiError } from "@/shared/lib/handleApiError";

/**
 * Инстанс axios для запросов к бэкенду.
 * baseURL берётся из env, timeout 10 сек.
 * При любой ошибке ответа interceptor вызывает handleApiError ->
 * сообщение добавляется в errorStore и показывается тост через ErrorNotifications.
 */
export const apiInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Успешный ответ - прокидываем как есть
apiInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Ловим ошибку, показываем в UI и пробрасываем дальше
    handleApiError(error);
    return Promise.reject(error);
  }
);

