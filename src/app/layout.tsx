import { Inter } from "next/font/google";
import "@/shared/styles/globals.scss";
import { ErrorNotifications, ToastContainer } from "@/shared/ui";
import { DiscussModalRoot } from "@/widgets/discuss-modal/DiscussModalRoot";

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
        <DiscussModalRoot />
        <div id="modal-root" />
        <div id="notifications-root" />
        <ErrorNotifications />
        <ToastContainer />
      </body>
    </html>
  );
}
