import axios from "axios";

// Настройка axios для запросов к API
export const apiInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Обработка ответов от сервера
apiInstance.interceptors.response.use(
  (response) => {
    // Если всё ок, просто возвращаем ответ
    return response;
  },
  (error) => {
    // Если ошибка, возвращаем её дальше
    return Promise.reject(error);
  }
);

