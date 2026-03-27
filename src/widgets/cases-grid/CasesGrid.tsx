"use client";

import { useEffect, useState } from "react";
import classNames from "classnames";
import Image from "next/image";
import styles from "./CasesGrid.module.scss";

// Описываем структуру данных, которая приходит из твоего Swagger
type ApiCase = {
  id: number;
  name: string;
  short_description: string;
  video_preview: string | null;
  services: { name: string }[];
};

type CaseItem = {
  id: string;
  badge: string;
  meta: string;
  title: string;
  size: "small" | "large";
  imageSrc: string;
};

function BadgeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
      <path
        d="M7 1.6c.2 0 .4.1.6.2l1.2 1c.2.2.6.3.9.2l1.4-.3c.5-.1.9.2 1 .7l.1 1.4c0 .3.2.6.5.8l1.1.9c.4.3.4.9 0 1.2l-1.1.9c-.2.2-.4.5-.5.8l-.1 1.4c0 .5-.5.8-1 .7l-1.4-.3c-.3-.1-.6 0-.9.2l-1.2 1c-.4.3-.8.3-1.2 0l-1.2-1c-.2-.2-.6-.3-.9-.2l-1.4.3c-.5.1-.9-.2-1-.7l-.1-1.4c0-.3-.2-.6-.5-.8l-1.1-.9c-.4-.3-.4-.9 0-1.2l1.1-.9c.2-.2.4-.5.5-.8l.1-1.4c0-.5.5-.8 1-.7l1.4.3c.3.1.6 0 .9-.2l1.2-1c.2-.2.4-.2.6-.2Z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}

export function CasesGrid({ className }: { className?: string }) {
  const [items, setItems] = useState<CaseItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const API_HOST = "https://api-redcat-cms.dev.redcat.one";

        const response = await fetch(`${API_HOST}/api/cmsCases`, {
          headers: { accept: "application/json" },
        });

        if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);

        const data = await response.json();

        // Превращаем данные из API в формат твоего UI
        const transformed: CaseItem[] = data.cases.map((item: ApiCase, index: number) => {
          const API_HOST = "https://api-redcat-cms.dev.redcat.one";
          let finalImg = "/cases/placeholder.png";

          if (item.video_preview) {
            // 1. Убираем лишние слэши в начале пути, если они есть
            const cleanPath = item.video_preview.startsWith("/")
              ? item.video_preview
              : `/${item.video_preview}`;

            // 2. Добавляем /storage перед путем, так как Laravel хранит файлы там
            finalImg = `${API_HOST}/storage${cleanPath}`;
          }

          return {
            id: String(item.id),
            badge: "Кейс",
            meta: item.services?.map((s) => s.name.toUpperCase()).join(" • ") || "РАЗРАБОТКА",
            title: item.name,
            size: index < 3 ? "small" : "large",
            imageSrc: finalImg,
          };
        });

        setItems(transformed);
      } catch (error) {
        console.error("Ошибка при загрузке кейсов:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: "100px", textAlign: "center", color: "#fff" }}>Загрузка кейсов...</div>
    );
  }

  return (
    <section className={classNames(styles.root, className)}>
      <div className={styles.grid}>
        {items.map((item) => (
          <article
            key={item.id}
            className={classNames(styles.card, item.size === "small" ? styles.small : styles.large)}
          >
            <div
              className={classNames(
                styles.preview,
                item.size === "small" ? styles.previewSmall : styles.previewLarge
              )}
            >
              <Image
                src={item.imageSrc}
                alt={item.title}
                fill
                className={styles.previewImage}
                unoptimized // Важно для работы с внешними URL в режиме export
              />

              <div className={styles.badge}>
                <span className={styles.badgeIcon}>
                  <BadgeIcon />
                </span>
                <span className={styles.badgeText}>{item.badge}</span>
              </div>

              <div className={styles.meta} aria-hidden="true">
                {item.meta}
              </div>
            </div>

            <div className={classNames(styles.title, "text-body")}>{item.title}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
