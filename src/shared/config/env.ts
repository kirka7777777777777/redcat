const DEFAULT_API_URL = "https://api-redcat-cms.dev.redcat.one";
const DEFAULT_APP_NAME = "REDCAT";

export const env = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL,
  appName: process.env.NEXT_PUBLIC_APP_NAME || DEFAULT_APP_NAME,
} as const;
