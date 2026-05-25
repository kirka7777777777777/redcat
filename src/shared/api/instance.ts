import axios from "axios";
import { API_HOST } from "@/shared/config";
import { handleApiError } from "@/shared/lib/handleApiError";

const REQUEST_TIMEOUT_MS = 10_000;

// Browser dev: relative /api/* via next rewrites (CORS). SSR/prod: absolute API_HOST
const isBrowser = typeof window !== "undefined";
const isDev = process.env.NODE_ENV !== "production";
const baseURL = isBrowser && isDev ? "" : API_HOST;

export const apiInstance = axios.create({
  baseURL,
  timeout: REQUEST_TIMEOUT_MS,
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
