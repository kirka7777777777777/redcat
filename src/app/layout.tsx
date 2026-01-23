// подключения шрифта
import { Inter } from "next/font/google";
import "@/shared/styles/globals.scss";

// Настройка шрифта
const inter = Inter({ subsets: ["latin", "cyrillic"] });

// Метаданные для страницы
export const metadata = {
  title: "REDCAT - Корпоративный сайт",
  description: "Корпоративный сайт REDCAT",
};

// Главный layout для всего приложения
export default function RootLayout({ children }: any) {
  return (
    <html lang="ru">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

