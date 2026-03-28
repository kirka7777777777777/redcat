import { Inter } from "next/font/google";
import "@/shared/styles/globals.scss";
import { ErrorNotifications } from "@/shared/ui/ErrorNotifications";
import { ToastContainer } from "@/shared/ui/Toast/ToastContainer";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata = {
  title: "Frontend Components",
  description: "Frontend components library",
};

export default function RootLayout({ children }: any) {
  return (
    <html lang="ru" data-scroll-behavior="smooth">
      <body className={inter.className}>
        {children}
        <div id="modal-root" />
        <div id="notifications-root" />
        <ErrorNotifications />
        <ToastContainer />
      </body>
    </html>
  );
}
