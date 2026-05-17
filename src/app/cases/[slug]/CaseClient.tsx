"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./CaseDetail.module.scss";
import {
  getCaseBySlug,
  getCasePreviewImage,
  getVideoEmbedUrl,
  hasMediaLink,
} from "@/entities/cases";
import type { Case } from "@/entities/cases";
import { DiscussForm, Footer, Header } from "@/widgets";
import { BottomNav } from "./BottomNav";

function decodeHtmlEntities(html: string): string {
  if (typeof window === "undefined") return html;
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

export default function CaseClient() {
  const router = useRouter();
  const [data, setData] = useState<Case | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentSlug, setCurrentSlug] = useState<string>("");

  useEffect(() => {
    const slug = window.location.pathname.split("/").pop();
    if (slug) setCurrentSlug(slug);
  }, []);

  useEffect(() => {
    const fetchCase = async () => {
      try {
        setLoading(true);
        if (!currentSlug) throw new Error("Некорректный slug");
        const result = await getCaseBySlug(currentSlug);
        if (!result) throw new Error("Кейс не найден");
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Ошибка загрузки");
      } finally {
        setLoading(false);
      }
    };
    if (currentSlug) fetchCase();
  }, [currentSlug]);

  if (loading) {
    return (
      <>
        <Header />
        <main className={styles.container}>
          <Link href="/cases" className={styles.back}>← НАЗАД</Link>
          <div className={styles.loader}>Загрузка...</div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !data) {
    return (
      <>
        <Header />
        <main className={styles.container}>
          <Link href="/cases" className={styles.back}>← НАЗАД</Link>
          <div className={styles.error}>{error || "Кейс не найден"}</div>
        </main>
        <Footer />
      </>
    );
  }

  const showVideo = hasMediaLink(data.videoUrl);
  const showPodcast = hasMediaLink(data.podcastUrl);

  return (
    <>
      <Header />

      <main className={styles.casePage}>
        <section className={styles.caseHeader}>
          <div className={styles.headerContent}>
            <Link href="/cases" className={styles.headerBackButton}>
              ← НАЗАД
            </Link>

            <div className={styles.headerGrid}>
              <div className={styles.headerLeft}>
                <h1 className={styles.caseTitle}>{data.name}</h1>

                {data.videoUrl && data.videoUrl.includes("http") && (
                  <a href={data.videoUrl} target="_blank" rel="noopener noreferrer" className={styles.siteLink}>
                    {(() => {
                      try {
                        return new URL(data.videoUrl).hostname.replace("www.", "") + " →";
                      } catch {
                        return "Перейти →";
                      }
                    })()}
                  </a>
                )}

                <div className={styles.metaRow}>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>ГОД</span>
                    <span className={styles.metaValue}>
                      {data.implementationDate ? new Date(data.implementationDate).getFullYear() : "2025"}
                    </span>
                  </div>
                  {data.businessStatus && (
                    <div className={styles.metaItem}>
                      <span className={styles.metaLabel}>СТАТУС</span>
                      <span className={styles.metaValue}>{data.businessStatus.name}</span>
                    </div>
                  )}
                </div>

                {data.tags?.length > 0 && (
                  <div className={styles.tagsSection}>
                    <span className={styles.sectionLabel}>ТЕГИ</span>
                    <div className={styles.tagList}>
                      {data.tags.map((tag) => (
                        <span key={tag.id} className={styles.tag}>{tag.name}</span>
                      ))}
                    </div>
                  </div>
                )}

                {data.services?.length > 0 && (
                  <div className={styles.servicesSection}>
                    <span className={styles.sectionLabel}>УСЛУГИ</span>
                    <div className={styles.serviceList}>
                      {data.services.map((s) => (
                        <span key={s.id} className={styles.service}>{s.name.toUpperCase()}</span>
                      ))}
                    </div>
                  </div>
                )}

                {data.shortDescription && (
                  <p className={styles.caseDescription}>{data.shortDescription}</p>
                )}
              </div>

              <div className={styles.headerRight}>
                <div className={styles.heroImage}>
                  <Image
                    src={getCasePreviewImage(data)}
                    alt={data.name}
                    width={600}
                    height={400}
                    className={styles.heroImageObj}
                    unoptimized
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className={styles.contentWrapper}>
          <div className={styles.contentInner}>
            <aside className={styles.sidebar}>
              <button className={styles.navBackButton} onClick={() => router.back()}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                <span>НАЗАД</span>
              </button>

              <nav className={styles.navigation}>
                <a href="#introduction" className={styles.navLink}>
                  <span className={styles.navTitle}>ВВЕДЕНИЕ</span>
                  <span className={styles.navTime}>Читать: 2 мин.</span>
                </a>
                <a href="#problem" className={styles.navLink}>
                  <span className={styles.navTitle}>ПРОБЛЕМА</span>
                  <span className={styles.navTime}>Читать: 3 мин.</span>
                </a>
                <a href="#solution" className={styles.navLink}>
                  <span className={styles.navTitle}>РЕШЕНИЕ</span>
                  <span className={styles.navTime}>Читать: 5 мин.</span>
                </a>
              </nav>

              <div className={styles.shareSection}>
                <span className={styles.shareLabel}>ПОДЕЛИТЬСЯ:</span>
                <div className={styles.shareButtons}>
                  <button
                    className={styles.shareButton}
                    onClick={() =>
                      window.open(
                        `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}`,
                        "_blank"
                      )
                    }
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0z" />
                    </svg>
                  </button>
                  <button
                    className={styles.shareButton}
                    onClick={() =>
                      navigator.clipboard
                        .writeText(window.location.href)
                        .then(() => alert("Ссылка скопирована!"))
                    }
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                  </button>
                </div>
              </div>
            </aside>

            <div className={styles.mainContent}>
              {showPodcast && (
                <section id="introduction" className={styles.podcastSection}>
                  <h2 className={styles.sectionTitle}>Коротко о главном</h2>
                  <PodcastPlayer 
                    url={data.podcastUrl as string}
                    title="Как создавалась платформа управления лабораторным оборудованием? Обсуждаем самое интересное"
                    speakers={[
                      { name: "Иван Иванович", role: "ПРЕДСТАВИТЕЛЬ ЗАКАЗЧИКА GOLAB.RU", avatar: "/avatars/cat.jpg" },
                      { name: "Ирина", role: "SEO КОМПАНИИ RED CAT", avatar: "/avatars/irina.jpg" }
                    ]}
                    duration="28:00"
                  />
                </section>
              )}

              {showVideo && (
                <section className={styles.videoSection}>
                  <h2 className={styles.sectionTitle}>Как платформа решает проблемы в реальных условиях? Демонстрация работы</h2>
                  <div className={styles.videoContainer}>
                    <iframe
                      src={getVideoEmbedUrl(data.videoUrl as string)}
                      title="Видео кейса"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className={styles.videoFrame}
                    />
                  </div>
                </section>
              )}

              {data.content && (
                <div
                  className={styles.richContent}
                  dangerouslySetInnerHTML={{ __html: decodeHtmlEntities(data.content) }}
                />
              )}
            </div>
          </div>
        </div>
        
        <DiscussForm />
        <BottomNav />
        <div className={styles.bottomNavSpacer} />
      </main>
      <Footer />
    </>
  );
}

interface PodcastSpeaker {
  name: string;
  role: string;
  avatar: string;
}

interface PodcastPlayerProps {
  url: string;
  title: string;
  speakers: PodcastSpeaker[];
  duration: string;
}

function PodcastPlayer({ url, title, speakers, duration }: PodcastPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState("01:38");
  const [playbackSpeed, setPlaybackSpeed] = useState("1x");

  const togglePlay = () => setIsPlaying(!isPlaying);

  const toggleSpeed = () => {
    const speeds = ["0.5x", "1x", "1.5x", "2x"];
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextIndex = (currentIndex + 1) % speeds.length;
    setPlaybackSpeed(speeds[nextIndex]);
  };

  return (
    <div className={styles.podcastPlayer}>
      <div className={styles.podcastHeader}>
        <p className={styles.podcastTitle}>{title}</p>
      </div>

      <div className={styles.podcastSpeakers}>
        {speakers.map((speaker, index) => (
          <div key={index} className={styles.speaker}>
            <div className={styles.speakerAvatar}>
              <Image
                src={speaker.avatar}
                alt={speaker.name}
                width={80}
                height={80}
                className={styles.speakerAvatarImg}
              />
              <div className={styles.speakerWave}>
                {[...Array(3)].map((_, i) => (
                  <div key={i} className={styles.waveLine} />
                ))}
              </div>
            </div>
            <div className={styles.speakerInfo}>
              <p className={styles.speakerName}>{speaker.name}</p>
              <p className={styles.speakerRole}>{speaker.role}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.podcastControls}>
        <button className={styles.playButton} onClick={togglePlay}>
          {isPlaying ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <div className={styles.waveform}>
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className={`${styles.waveBar} ${isPlaying ? styles.playing : ''}`}
              style={{
                height: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.05}s`
              }}
            />
          ))}
        </div>

        <div className={styles.podcastMeta}>
          <span className={styles.currentTime}>{currentTime}</span>
          <span className={styles.duration}>/ {duration}</span>
          <button className={styles.speedButton} onClick={toggleSpeed}>
            {playbackSpeed}
          </button>
        </div>
      </div>

      <audio 
        src={url} 
        ref={(audio) => {
          if (audio) {
            audio.addEventListener('timeupdate', () => {
              const mins = Math.floor(audio.currentTime / 60);
              const secs = Math.floor(audio.currentTime % 60);
              setCurrentTime(`${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`);
            });
          }
        }}
        style={{ display: 'none' }}
      />
    </div>
  );
}