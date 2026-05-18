import { AxiosError } from "axios";
import { useErrorStore } from "./errorStore";


export function handleApiError(error: unknown): string {
  let message = "Произошла ошибка";

  if (error instanceof AxiosError) {
    if (error.response?.data?.message) {
      message = error.response.data.message;
    } else if (error.response?.status === 404) {
      message = "Не найдено";
    } else if (error.response?.status === 500) {
      message = "Ошибка сервера";
    } else if (error.code === "ECONNABORTED") {
      message = "Превышено время ожидания";
    } else if (error.message) {
      message = error.message;
    }
  } else if (error instanceof Error) {
    message = error.message;
  }

  if (typeof window !== "undefined") {
    useErrorStore.getState().addError(message, "error");
  }
  return message;
}
