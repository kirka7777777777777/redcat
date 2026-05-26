"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./CaseDetail.module.scss";
import {
  getCaseBySlug,
  getCasePodcastSpeakers,
  getCasePodcastUrl,
  getCasePreviewImage,
  getVideoEmbedUrl,
  hasMediaLink,
} from "@/entities/cases";
import type { Case } from "@/entities/cases";
import {
  cn,
  extractSectionFromHtml,
  getSectionAnchorId,
  toSectionNavItems,
  useSectionScrollSpy,
} from "@/shared/lib";
import type { CaseSection } from "@/entities/cases/types";
import { DiscussForm, Footer, Header } from "@/widgets";
import { BottomNav } from "./BottomNav";

function decodeHtmlEntities(html: string): string {
  if (typeof window === "undefined") return html;
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

function CaseRichHtml({ html, className }: { html: string; className?: string }) {
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: decodeHtmlEntities(html) }}
    />
  );
}

function CaseContentSections({
  sections,
  content,
  contentBlocks,
}: {
  sections: CaseSection[];
  content: string | null;
  contentBlocks: Case["contentBlocks"];
}) {
  if (contentBlocks.length > 0) {
    return (
      <>
        {contentBlocks.map((block, index) => {
          const section = sections[index];
          const sectionId = getSectionAnchorId(
            section?.id ?? index + 1,
            section?.anchorId ?? block.slug
          );

          return (
            <section key={block.slug} id={sectionId} className={styles.contentSection}>
              {block.title && <h2 className={styles.contentSectionTitle}>{block.title}</h2>}
              {block.rawContent && (
                <CaseRichHtml html={block.rawContent} className={styles.richContent} />
              )}
            </section>
          );
        })}
      </>
    );
  }

  if (sections.length > 0 && content) {
    return (
      <>
        {sections.map((section, index) => {
          const nextSections = sections.slice(index + 1);
          const sectionHtml = extractSectionFromHtml(content, section, nextSections);
          const sectionId = getSectionAnchorId(section.id, section.anchorId);

          return (
            <section key={section.id} id={sectionId} className={styles.contentSection}>
              <h2 className={styles.contentSectionTitle}>{section.name}</h2>
              {sectionHtml ? (
                <CaseRichHtml html={sectionHtml} className={styles.richContent} />
              ) : (
                <p className={styles.contentSectionEmpty}>Контент не найден</p>
              )}
            </section>
          );
        })}
      </>
    );
  }

  if (content) {
    return <CaseRichHtml html={content} className={styles.richContent} />;
  }

  return null;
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

  const sectionNavItems = useMemo(
    () => (data ? toSectionNavItems(data.sections) : []),
    [data]
  );
  const sectionIds = useMemo(() => sectionNavItems.map((item) => item.id), [sectionNavItems]);
  const activeSectionId = useSectionScrollSpy(sectionIds);

  const handleSectionNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    const element = document.getElementById(sectionId);
    if (!element) return;

    const top = element.getBoundingClientRect().top + window.scrollY - 140;
    window.scrollTo({ top, behavior: "smooth" });
  };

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
  const podcastUrl = getCasePodcastUrl(data);
  const showPodcast = hasMediaLink(podcastUrl);
  const podcastSpeakers = getCasePodcastSpeakers(data);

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

              {sectionNavItems.length > 0 && (
                <nav className={styles.navigation}>
                  {sectionNavItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={cn(
                        styles.navLink,
                        activeSectionId === item.id && styles.navLinkActive
                      )}
                      onClick={(event) => handleSectionNavClick(event, item.id)}
                    >
                      <span className={styles.navTitle}>{item.label}</span>
                      <span className={styles.navTime}>{item.time}</span>
                    </a>
                  ))}
                </nav>
              )}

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
              {showPodcast && podcastUrl && (
                <section className={styles.podcastSection}>
                  <h2 className={styles.sectionTitle}>Коротко о главном</h2>
                  <PodcastPlayer url={podcastUrl} speakers={podcastSpeakers} />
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

              <div className={styles.caseContent}>
                <CaseContentSections
                  sections={data.sections}
                  content={data.content}
                  contentBlocks={data.contentBlocks}
                />
              </div>
            </div>
          </div>
        </div>
        
        <DiscussForm />
        <BottomNav sections={data.sections} />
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

const PODCAST_TITLE = "Обсуждаем самое интересное и важное для вас";

const SPEAKER_WAVE_RADII = [42, 48, 54];
const SPEAKER_WAVE_ARC_CX = 75;
const SPEAKER_WAVE_ARC_CY = 40;
const SPEAKER_WAVE_RX_SCALE = 1.2;
const SPEAKER_WAVE_RY_SCALE = 1.25;
const SPEAKER_WAVE_VIEWBOX = "-30 -8 56 96";

function speakerWaveArcPath(radius: number): string {
  const rx = radius * SPEAKER_WAVE_RX_SCALE;
  const ry = radius * SPEAKER_WAVE_RY_SCALE;
  const top = SPEAKER_WAVE_ARC_CY - ry;
  const bottom = SPEAKER_WAVE_ARC_CY + ry;
  return `M ${SPEAKER_WAVE_ARC_CX} ${top} A ${rx} ${ry} 0 0 0 ${SPEAKER_WAVE_ARC_CX} ${bottom}`;
}

function SpeakerSoundWaves({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      className={`${styles.speakerWaveSvg}${mirrored ? ` ${styles.speakerWaveSvgMirrored}` : ""}`}
      viewBox={SPEAKER_WAVE_VIEWBOX}
      preserveAspectRatio={mirrored ? "xMinYMid meet" : "xMaxYMid meet"}
      aria-hidden
    >
      {SPEAKER_WAVE_RADII.map((radius) => (
        <path
          key={radius}
          d={speakerWaveArcPath(radius)}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

interface PodcastPlayerProps {
  url: string;
  speakers: PodcastSpeaker[];
}

const WAVE_BAR_COUNT = 50;

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function createWaveHeights(count: number): number[] {
  return Array.from({ length: count }, (_, index) => {
    const seed = Math.sin((index + 1) * 12.9898) * 43758.5453;
    const normalized = seed - Math.floor(seed);
    return 35 + normalized * 65;
  });
}

function PodcastPlayer({ url, speakers }: PodcastPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const waveformRef = useRef<HTMLDivElement>(null);
  const waveHeights = useMemo(() => createWaveHeights(WAVE_BAR_COUNT), []);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState("00:00");
  const [durationLabel, setDurationLabel] = useState("00:00");
  const [durationSec, setDurationSec] = useState(0);
  const [progress, setProgress] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState("1x");

  useEffect(() => {
    setProgress(0);
    setCurrentTime("00:00");
    setDurationLabel("00:00");
    setDurationSec(0);
    setIsPlaying(false);
  }, [url]);

  const seekToRatio = useCallback(
    (ratio: number) => {
      const audio = audioRef.current;
      if (!audio || !Number.isFinite(durationSec) || durationSec <= 0) return;

      const clamped = Math.max(0, Math.min(1, ratio));
      audio.currentTime = clamped * durationSec;
      setProgress(clamped);
      setCurrentTime(formatAudioTime(audio.currentTime));
    },
    [durationSec]
  );

  const handleWaveformPointer = useCallback(
    (clientX: number) => {
      const waveform = waveformRef.current;
      if (!waveform) return;

      const rect = waveform.getBoundingClientRect();
      if (rect.width <= 0) return;

      seekToRatio((clientX - rect.left) / rect.width);
    },
    [seekToRatio]
  );

  const handleWaveformClick = (event: React.MouseEvent<HTMLDivElement>) => {
    handleWaveformPointer(event.clientX);
  };

  const handleWaveformKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!durationSec) return;

    const stepSec = 10;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      seekToRatio(progress + stepSec / durationSec);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      seekToRatio(progress - stepSec / durationSec);
    }
  };

  const filledBars = progress * WAVE_BAR_COUNT;
  const playedBars = Math.floor(filledBars);
  const activeBarFill = filledBars - playedBars;

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    audio.pause();
    setIsPlaying(false);
  };

  const toggleSpeed = () => {
    const audio = audioRef.current;
    const speeds = [0.5, 1, 1.5, 2];
    const labels = ["0.5x", "1x", "1.5x", "2x"];
    const currentIndex = labels.indexOf(playbackSpeed);
    const nextIndex = (currentIndex + 1) % speeds.length;
    const nextSpeed = speeds[nextIndex];
    const nextLabel = labels[nextIndex];

    if (audio) audio.playbackRate = nextSpeed;
    setPlaybackSpeed(nextLabel);
  };

  return (
    <div className={styles.podcastPlayer}>
      <div className={styles.podcastHeader}>
        <p className={styles.podcastTitle}>{PODCAST_TITLE}</p>
      </div>

      {speakers.length > 0 && (
      <div className={styles.podcastSpeakers}>
        {speakers.map((speaker, index) => (
          <div key={`${speaker.name}-${index}`} className={styles.speaker}>
            <div className={styles.speakerAvatar}>
              <SpeakerSoundWaves />
              <Image
                src={speaker.avatar}
                alt={speaker.name}
                width={80}
                height={80}
                className={styles.speakerAvatarImg}
              />
              <SpeakerSoundWaves mirrored />
            </div>
            <div className={styles.speakerInfo}>
              <p className={styles.speakerName}>{speaker.name}</p>
              <p className={styles.speakerRole}>{speaker.role}</p>
            </div>
          </div>
        ))}
      </div>
      )}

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

        <div className={styles.podcastTimeline}>
          <div
            ref={waveformRef}
            className={styles.waveform}
            role="slider"
            tabIndex={0}
            aria-label="Прогресс подкаста"
            aria-valuemin={0}
            aria-valuemax={durationSec || 0}
            aria-valuenow={progress * (durationSec || 0)}
            aria-valuetext={`${currentTime} из ${durationLabel}`}
            onClick={handleWaveformClick}
            onKeyDown={handleWaveformKeyDown}
          >
            {waveHeights.map((height, index) => {
              const isPlayed = index < playedBars;
              const isActive = index === playedBars && activeBarFill > 0 && activeBarFill < 1;

              return (
                <div
                  key={index}
                  className={`${styles.waveBar} ${isPlayed ? styles.waveBarPlayed : ""}`}
                  style={{
                    height: `${height}%`,
                    ...(isActive
                      ? {
                          background: `linear-gradient(to right, var(--accent-primary) ${activeBarFill * 100}%, #e3e3e3 ${activeBarFill * 100}%)`,
                        }
                      : undefined),
                  }}
                />
              );
            })}
          </div>

          <div className={styles.podcastMeta}>
            <span className={styles.currentTime}>{currentTime}</span>
            <span className={styles.duration}>/ {durationLabel}</span>
            <button className={styles.speedButton} onClick={toggleSpeed}>
              {playbackSpeed}
            </button>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={url}
        preload="metadata"
        onLoadedMetadata={(event) => {
          const audio = event.currentTarget;
          const total = audio.duration;
          setDurationSec(Number.isFinite(total) ? total : 0);
          setDurationLabel(formatAudioTime(total));
        }}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          const total = audio.duration;
          setCurrentTime(formatAudioTime(audio.currentTime));
          if (Number.isFinite(total) && total > 0) {
            setProgress(audio.currentTime / total);
          }
        }}
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        style={{ display: "none" }}
      />
    </div>
  );
}