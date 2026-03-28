import axios from "axios";
import { handleApiError } from "@/shared/lib/handleApiError";


export const apiInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "/api",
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
