import { Button } from "@/shared/ui";

// Главная страница сайта
export default function HomePage() {
  return (
    <main style={{ padding: "20px", textAlign: "center" }}>
      <h1 style={{ color: "#333", marginBottom: "10px" }}>REDCAT</h1>
      <p style={{ color: "#666", marginBottom: "20px" }}>Корпоративный сайт</p>
      <Button>Пример кнопки</Button>
    </main>
  );
}

