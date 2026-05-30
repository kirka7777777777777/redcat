import Image from "next/image";
import Link from "next/link";
import { getCasePreviewImage } from "@/entities/cases";
import type { Case } from "@/entities/cases";
import styles from "../CaseDetail.module.scss";

type CaseHeaderProps = {
  data: Case;
};

function getSiteLinkLabel(videoUrl: string): string {
  try {
    return `${new URL(videoUrl).hostname.replace("www.", "")} →`;
  } catch {
    return "Перейти →";
  }
}

export function CaseHeader({ data }: CaseHeaderProps) {
  const implementationYear = data.implementationDate
    ? new Date(data.implementationDate).getFullYear()
    : "2025";

  return (
    <section className={styles.caseHeader}>
      <div className={styles.headerContent}>
        <Link href="/cases" className={styles.headerBackButton}>
          ← НАЗАД
        </Link>

        <div className={styles.headerGrid}>
          <div className={styles.headerLeft}>
            <h1 className={styles.caseTitle}>{data.name}</h1>

            {data.videoUrl && data.videoUrl.includes("http") && (
              <a
                href={data.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.siteLink}
              >
                {getSiteLinkLabel(data.videoUrl)}
              </a>
            )}

            <div className={styles.metaRow}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>ГОД</span>
                <span className={styles.metaValue}>{implementationYear}</span>
              </div>
              {data.businessStatus && (
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>СТАТУС</span>
                  <span className={styles.metaValue}>{data.businessStatus.name}</span>
                </div>
              )}
            </div>

            {data.tags.length > 0 && (
              <div className={styles.tagsSection}>
                <span className={styles.sectionLabel}>ТЕГИ</span>
                <div className={styles.tagList}>
                  {data.tags.map((tag) => (
                    <span key={tag.id} className={styles.tag}>
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {data.services.length > 0 && (
              <div className={styles.servicesSection}>
                <span className={styles.sectionLabel}>УСЛУГИ</span>
                <div className={styles.serviceList}>
                  {data.services.map((service) => (
                    <span key={service.id} className={styles.service}>
                      {service.name.toUpperCase()}
                    </span>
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
  );
}
