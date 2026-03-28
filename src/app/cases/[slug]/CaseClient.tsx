"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import styles from "./CaseDetail.module.scss";

import { getCaseBySlug } from "@/entities/cases";
import type { Case } from "@/entities/cases";

export default function CaseClient() {
  const params = useParams();
  const router = useRouter();
  const [data, setData] = useState<Case | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const slug = params.slug as string;

  useEffect(() => {
    const fetchCase = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!slug) {
          throw new Error("Некорректный slug кейса");
        }

        const result = await getCaseBySlug(slug);

        if (!result) {
          throw new Error("Кейс не найден");
        }

        setData(result);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Ошибка при загрузке кейса";
        setError(errorMessage);
        console.error(errorMessage, err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchCase();
  }, [slug]);

  const getImageUrl = (caseItem: Case): string => {
    const API_HOST = process.env.NEXT_PUBLIC_API_URL || "https://api-redcat-cms.dev.redcat.one";

    if (caseItem.videoPreview) {
      const cleanPath = caseItem.videoPreview.startsWith("/")
        ? caseItem.videoPreview
        : `/${caseItem.videoPreview}`;
      return `${API_HOST}/storage${cleanPath}`;
    }

    return "/cases/placeholder.png";
  };

  /**
   * Получить URL видео для iframe (VK Video)
   * Поддерживаемые форматы:
   * - https://vk.com/video-12345_67890
   * - https://vk.com/video/12345_67890
   * - https://vk.com/video/12345/67890
   * - https://vkvideo.ru/video-12345_67890
   * - https://vkvideo.ru/video/12345_67890
   */
  const getVideoEmbedUrl = (url: string | null): string | null => {
    if (!url) return null;

    // VK Video / VK Clips (vk.com и vkvideo.ru)
    if (
      url.includes("vk.com/video") ||
      url.includes("vk.com/clip") ||
      url.includes("vkvideo.ru/video")
    ) {
      // Формат: vk.com/video-12345_67890 или vkvideo.ru/video-12345_67890
      const match1 = url.match(/(?:vk\.com|vkvideo\.ru)\/(?:video|clip)(-?\d+)_?(\d+)/);
      if (match1) {
        const [, oid, id] = match1;
        return `https://vk.com/video_ext.php?oid=${oid}&id=${id}&hd=2`;
      }

      // Формат: vk.com/video/12345/67890 или vkvideo.ru/video/12345/67890
      const match2 = url.match(/(?:vk\.com|vkvideo\.ru)\/video\/(\d+)\/(\d+)/);
      if (match2) {
        const [, oid, id] = match2;
        return `https://vk.com/video_ext.php?oid=${oid}&id=${id}&hd=2`;
      }

      // Если не удалось распарсить, возвращаем как есть
      return url;
    }

    // YouTube
    if (url.includes("youtube.com/watch")) {
      const videoId = url.split("v=")[1]?.split("&")[0];
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }

    // YouTube Shorts
    if (url.includes("youtube.com/shorts")) {
      const videoId = url.split("/shorts/")[1]?.split("?")[0];
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }

    return url;
  };

  /**
   * Получить URL виджета Яндекс.Музыки
   * Преобразует обычную ссылку в виджет для встраивания
   * Форматы:
   * - https://music.yandex.ru/album/123/track/456 -> https://music.yandex.ru/iframe/#track/456/123
   * - https://music.yandex.ru/album/123 -> https://music.yandex.ru/iframe/#album/123
   */
  const getYandexMusicWidgetUrl = (url: string | null): string | null => {
    if (!url || !url.includes("music.yandex.ru")) return null;

    // Извлекаем ID альбома и трека из URL
    const albumTrackMatch = url.match(/music\.yandex\.ru\/album\/(\d+)\/track\/(\d+)/);
    if (albumTrackMatch) {
      const [, albumId, trackId] = albumTrackMatch;
      return `https://music.yandex.ru/iframe/#track/${trackId}/${albumId}`;
    }

    // Только альбом
    const albumMatch = url.match(/music\.yandex\.ru\/album\/(\d+)/);
    if (albumMatch) {
      const [, albumId] = albumMatch;
      return `https://music.yandex.ru/iframe/#album/${albumId}`;
    }

    // Если не удалось распарсить, возвращаем null
    return null;
  };

  if (loading) {
    return (
      <main className={styles.container}>
        <Link href="/" className={styles.back}>
          ← Назад
        </Link>
        <div className={styles.loader}>Загрузка...</div>
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className={styles.container}>
        <Link href="/" className={styles.back}>
          ← Назад
        </Link>
        <div className={styles.error}>
          {error || "Кейс не найден"}
          <button onClick={() => router.back()} className={styles.backButton}>
            Вернуться назад
          </button>
        </div>
      </main>
    );
  }

  const videoEmbedUrl = getVideoEmbedUrl(data.videoUrl);

  return (
    <main className={styles.container}>
      <Link href="/" className={styles.back}>
        ← Назад
      </Link>

      <header className={styles.header}>
        {/* Услуги ВЫШЕ названия (над заголовком) */}
        {data.services && data.services.length > 0 && (
          <div className={styles.meta}>
            {data.services.map((s) => s.name.toUpperCase()).join(" • ")}
          </div>
        )}

        {/* Название кейса */}
        <h1>{data.name}</h1>

        {/* Статус НИЖЕ названия */}
        {data.businessStatus && (
          <div className={styles.statusBadge}>{data.businessStatus.name}</div>
        )}
      </header>

      {/* Hero изображение */}
      <div className={styles.hero}>
        <Image
          src={getImageUrl(data)}
          alt={data.name}
          width={1200}
          height={600}
          unoptimized
          className={styles.image}
          priority
        />
      </div>

      {/* Основной контент из HTML */}
      {data.content && (
        <section className={styles.content} dangerouslySetInnerHTML={{ __html: data.content }} />
      )}

      {/* Видео */}
      {videoEmbedUrl && (
        <section className={styles.mediaSection}>
          <h2 className={styles.sectionTitle}>Видео</h2>
          <div className={styles.videoContainer}>
            <iframe
              src={videoEmbedUrl}
              title="Video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              className={styles.videoFrame}
              loading="lazy"
            />
          </div>
        </section>
      )}

      {/* Подкаст */}
      {data.podcastUrl && (
        <section className={styles.mediaSection}>
          <h2 className={styles.sectionTitle}>Подкаст</h2>
          <div className={styles.podcastContainer}>
            {data.podcastUrl.includes("music.yandex.ru") ? (
              /* Яндекс.Музыка */
              <iframe
                className={styles.yandexMusicFrame}
                src={getYandexMusicWidgetUrl(data.podcastUrl) || data.podcastUrl}
                width="100%"
                height="80"
                frameBorder="0"
                allow="clipboard-write; autoplay"
                title="Yandex Music Player"
              />
            ) : data.podcastUrl.includes("soundcloud.com") ? (
              /* SoundCloud */
              <iframe
                className={styles.soundcloudFrame}
                src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(data.podcastUrl)}`}
                width="100%"
                height="166"
                frameBorder="0"
                allow="autoplay"
                title="SoundCloud Player"
              />
            ) : data.podcastUrl.includes("open.spotify.com") ? (
              /* Spotify */
              <iframe
                className={styles.spotifyFrame}
                src={`https://open.spotify.com/embed/episode/${data.podcastUrl.split("/").pop()}`}
                width="100%"
                height="152"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                title="Spotify Player"
              />
            ) : (
              /* Прямая ссылка на аудиофайл (mp3, m4a, ogg и т.д.) */
              <audio controls className={styles.audioPlayer}>
                <source src={data.podcastUrl} type="audio/mpeg" />
                <source src={data.podcastUrl} type="audio/mp3" />
                <source src={data.podcastUrl} type="audio/ogg" />
                <source src={data.podcastUrl} type="audio/mp4" />
                Ваш браузер не поддерживает аудио элемент.
              </audio>
            )}
          </div>
        </section>
      )}

      {/* Дополнительная информация */}
      {(data.shortDescription || data.implementationDate || data.tags?.length) && (
        <footer className={styles.footer}>
          {data.shortDescription && (
            <div className={styles.description}>
              <span className={styles.label}>Описание:</span>
              <p>{data.shortDescription}</p>
            </div>
          )}

          {data.implementationDate && (
            <div className={styles.infoRow}>
              <span className={styles.label}>Дата реализации:</span>
              <span>
                {new Date(data.implementationDate).toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
          )}

          {data.tags && data.tags.length > 0 && (
            <div className={styles.tags}>
              <span className={styles.label}>Теги:</span>
              <div className={styles.tagList}>
                {data.tags.map((tag) => (
                  <span key={tag.id} className={styles.tag}>
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </footer>
      )}
    </main>
  );
}
