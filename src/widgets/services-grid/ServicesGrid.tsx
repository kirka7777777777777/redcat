"use client";

import { useRouter } from "next/navigation";
import type { Service } from "@/shared/types/service";
import styles from "./ServicesGrid.module.scss";

interface ServicesGridProps {
  services: Service[];
}

// Встроенные SVG-иконки
const DesignIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <rect x="8" y="8" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="2" />
    <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="2" />
    <path d="M16 16l4 4M32 32l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const DevIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <path
      d="M12 16l-8 8 8 8M36 16l8 8-8 8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M24 8v32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ResearchIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="2" />
    <path d="M28 28l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M14 20h12M20 14v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ExpertIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2" />
    <path
      d="M18 24l4 4 8-8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Маппинг иконок для разных услуг
const getServiceIcon = (name: string) => {
  const nameLower = name.toLowerCase();
  if (nameLower.includes("дизайн") || nameLower.includes("design")) return <DesignIcon />;
  if (nameLower.includes("разработ") || nameLower.includes("dev")) return <DevIcon />;
  if (nameLower.includes("исслед") || nameLower.includes("research")) return <ResearchIcon />;
  return <ExpertIcon />;
};

// Маппинг тегов для услуг
const getServiceTags = (name: string): string[] => {
  const nameLower = name.toLowerCase();
  if (nameLower.includes("дизайн") || nameLower.includes("design"))
    return ["UX/UI", "ПОДДЕРЖКА", "СТРАТЕГИЯ"];
  if (nameLower.includes("разработ") || nameLower.includes("dev"))
    return ["РАЗРАБОТКА", "СЛОЖНЫЕ СИСТЕМЫ"];
  if (nameLower.includes("исслед") || nameLower.includes("research"))
    return ["АНАЛИЗ", "СТРАТЕГИЯ"];
  return ["ЭКСПЕРТИЗА", "ОЦЕНКА"];
};

// Определение варианта карточки
const getCardVariant = (index: number): "light" | "red" | "dark" => {
  const variants: Array<"light" | "red" | "dark"> = ["light", "red", "dark", "light"];
  return variants[index % variants.length];
};

export const ServicesGrid: React.FC<ServicesGridProps> = ({ services }) => {
  const router = useRouter();

  const handleCardClick = (slug: string) => {
    router.push(`/services/${slug}`);
  };

  if (!services || services.length === 0) {
    return (
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Услуги скоро появятся</h2>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Наши услуги</h2>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`${styles.card} ${styles[getCardVariant(index)]}`}
              onClick={() => handleCardClick(service.slug)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleCardClick(service.slug);
                }
              }}
              aria-label={`Перейти к услуге: ${service.name}`}
            >
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>{getServiceIcon(service.name)}</div>
                <h3 className={styles.cardTitle}>{service.name.toUpperCase()}</h3>
              </div>

              <div className={styles.cardTags}>
                {getServiceTags(service.name).map((tag, tagIndex) => (
                  <span key={tagIndex} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <p className={styles.cardDescription}>{service.short_description}</p>

              <div className={styles.cardFooter}>
                <span className={styles.moreLink}>
                  подробнее
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8H13M13 8L9 4M13 8L9 12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
