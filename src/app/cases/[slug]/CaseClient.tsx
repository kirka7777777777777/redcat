// src/app/cases/[slug]/CaseClient.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import styles from "./CaseDetail.module.scss";
import { getCaseBySlug } from "@/entities/cases";
import type { Case } from "@/entities/cases";
import { Header } from "@/widgets";

function decodeHtmlEntities(html: string): string {
  if (typeof window === 'undefined') return html;
  const txt = document.createElement('textarea');
  txt.innerHTML = html;
  return txt.value;
}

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
        if (!slug) throw new Error("Некорректный slug");
        const result = await getCaseBySlug(slug);
        if (!result) throw new Error("Кейс не найден");
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Ошибка загрузки");
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchCase();
  }, [slug]);

  const getImageUrl = (caseItem: Case): string => {
    const API_HOST = process.env.NEXT_PUBLIC_API_URL || "https://api-redcat-cms.dev.redcat.one";
    
    if (caseItem.videoPreview) {
      if (caseItem.videoPreview.startsWith("http")) {
        return caseItem.videoPreview;
      }
      const cleanPath = caseItem.videoPreview.startsWith("/") 
        ? caseItem.videoPreview 
        : `/${caseItem.videoPreview}`;
      const hasStorage = cleanPath.includes('/storage');
      return `${API_HOST}${hasStorage ? '' : '/storage'}${cleanPath}`;
    }
    return "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=1200&h=600&fit=crop";
  };

  if (loading) {
    return (
      <>
        <Header isCasesPage={true} />
        <main className={styles.container}>
          <Link href="/cases" className={styles.back}>← НАЗАД</Link>
          <div className={styles.loader}>Загрузка...</div>
        </main>
      </>
    );
  }

  if (error || !data) {
    return (
      <>
        <Header isCasesPage={true} />
        <main className={styles.container}>
          <Link href="/cases" className={styles.back}>← НАЗАД</Link>
          <div className={styles.error}>{error || "Кейс не найден"}</div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header isCasesPage={true} />
      
      <main className={styles.casePage}>
        {/* HEADER КЕЙСА */}
        <section className={styles.caseHeader}>
          <div className={styles.headerContent}>
            {/* КНОПКА НАЗАД - сразу после Header, перед заголовком */}
            <Link href="/cases" className={styles.headerBackButton}>
              ← НАЗАД
            </Link>

            <div className={styles.headerGrid}>
              {/* ЛЕВАЯ КОЛОНКА */}
              <div className={styles.headerLeft}>
                <h1 className={styles.caseTitle}>{data.name}</h1>

                {data.videoUrl && data.videoUrl.includes("http") && (
                  <a href={data.videoUrl} target="_blank" rel="noopener noreferrer" className={styles.siteLink}>
                    {new URL(data.videoUrl).hostname.replace("www.", "")} →
                  </a>
                )}

                <div className={styles.metaRow}>
                  <div className={styles.metaItem}>
                    <span className={styles.metaLabel}>ГОД</span>
                    <span className={styles.metaValue}>{data.implementationDate ? new Date(data.implementationDate).getFullYear() : '2025'}</span>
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

              {/* ПРАВАЯ КОЛОНКА - Изображение */}
              <div className={styles.headerRight}>
                <div className={styles.heroImage}>
                  <Image
                    src={getImageUrl(data)}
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

        {/* КОНТЕНТ С САЙДБАРОМ */}
        <div className={styles.contentWrapper}>
          <div className={styles.contentInner}>
            <aside className={styles.sidebar}>
              <button className={styles.navBackButton} onClick={() => router.back()}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
                <span>НАЗАД</span>
              </button>

              <nav className={styles.navigation}>
                <a href="#problem" className={styles.navLink}>
                  <span className={styles.navTitle}>ПРОБЛЕМА</span>
                  <span className={styles.navTime}>Читать: 2 мин.</span>
                </a>
                <a href="#solution" className={styles.navLink}>
                  <span className={styles.navTitle}>РЕШЕНИЕ</span>
                  <span className={styles.navTime}>Читать: 3 мин.</span>
                </a>
              </nav>

              <div className={styles.shareSection}>
                <span className={styles.shareLabel}>ПОДЕЛИТЬСЯ:</span>
                <div className={styles.shareButtons}>
                  <button className={styles.shareButton} onClick={() => window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}`, '_blank')}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0z"/>
                    </svg>
                  </button>
                  <button className={styles.shareButton} onClick={() => navigator.clipboard.writeText(window.location.href).then(() => alert('Ссылка скопирована!'))}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="9" y="9" width="13" height="13" rx="2"/>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                    </svg>
                  </button>
                </div>
              </div>
            </aside>

            <div className={styles.mainContent}>
              {data.videoUrl && (
                <section className={styles.videoSection}>
                  <h2 className={styles.sectionTitle}>Демонстрация работы</h2>
                  <div className={styles.videoContainer}>
                    <iframe
                      src={data.videoUrl}
                      title="Case video"
                      frameBorder="0"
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

        {/* ФОРМА */}
        <section className={styles.formSection}>
          <div className={styles.contentInner}>
            <div className={styles.formWrapper}>
              <div className={styles.formLeft}>
                <h2 className={styles.formTitle}>Нужно решить похожую задачу?</h2>
                <p className={styles.formSubtitle}>Расскажите о вашей задаче — мы ответим в течение 24 часов.</p>
              </div>
              <div className={styles.formRight}>
                <div className={styles.formPlaceholder}>Форма обсуждения</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}