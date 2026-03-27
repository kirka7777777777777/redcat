"use client"; // ТЕПЕРЬ ОШИБКИ НЕ БУДЕТ, ТАК КАК ЭТО ОТДЕЛЬНЫЙ ФАЙЛ

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./CaseDetail.module.scss";

type ApiSingleCase = {
  id: number;
  name: string;
  short_description: string;
  content: string;
  video_preview: string | null;
  services: { name: string }[];
};

export default function CaseClient({ id }: { id: string }) {
  const [data, setData] = useState<ApiSingleCase | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSingleCase = async () => {
      try {
        const API_HOST = "https://api-redcat-cms.dev.redcat.one";
        const response = await fetch(`${API_HOST}/api/cmsCases/${id}`, {
          headers: { accept: "application/json" },
        });

        if (!response.ok) throw new Error("Ошибка");
        const result = await response.json();

        // ПРОВЕРЬ: если данные не приходят, попробуй setData(result.case)
        // в зависимости от того, что возвращает бэк для одного ID
        setData(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchSingleCase();
  }, [id]);

  if (loading) return <div className={styles.loader}>Загрузка...</div>;
  if (!data) return <div className={styles.error}>Кейс не найден</div>;

  const API_HOST = "https://api-redcat-cms.dev.redcat.one";
  const imageSrc = data.video_preview
    ? `${API_HOST}/storage${data.video_preview.startsWith("/") ? "" : "/"}${data.video_preview}`
    : "/cases/placeholder.png";

  return (
    <main className={styles.container}>
      <Link href="/" className={styles.back}>
        ← Назад
      </Link>
      <h1>{data.name}</h1>
      <Image src={imageSrc} alt="" width={1200} height={600} unoptimized className={styles.image} />
      <div className={styles.content} dangerouslySetInnerHTML={{ __html: data.content }} />
    </main>
  );
}
