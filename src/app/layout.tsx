import { Inter } from "next/font/google";
import "@/shared/styles/globals.scss";
import { ErrorNotifications } from "@/shared/ui/ErrorNotifications";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata = {
  title: "Frontend Components",
  description: "Frontend components library",
};

/**
 * Root layout. Содержит div-ы для порталов (modal, notifications)
 * и ErrorNotifications для показа API ошибок.
 */
export default function RootLayout({ children }: any) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        {children}
        <div id="modal-root" />
        <div id="notifications-root" />
        <ErrorNotifications />
      </body>
    </html>
  );
}
