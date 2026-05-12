"use client";

import { useRouter } from "next/navigation";
import type { ServiceListItem } from "@/entities/service";
import styles from "./ServicesGrid.module.scss";

interface ServicesGridProps {
  services: ServiceListItem[];
}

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

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M3 8H13M13 8L9 4M13 8L9 12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const SERVICE_ICONS = {
  design: <DesignIcon />,
  dev: <DevIcon />,
  research: <ResearchIcon />,
  default: <ExpertIcon />,
} as const;

const SERVICE_TAGS: Record<string, string[]> = {
  design: ["UX/UI", "ПОДДЕРЖКА", "СТРАТЕГИЯ"],
  dev: ["РАЗРАБОТКА", "СЛОЖНЫЕ СИСТЕМЫ"],
  research: ["АНАЛИЗ", "СТРАТЕГИЯ"],
  default: ["ЭКСПЕРТИЗА", "ОЦЕНКА"],
};

const CARD_VARIANTS = ["light", "red", "dark", "light"] as const;

const SECTION_TITLE = "Наши услуги";
const EMPTY_TITLE = "Услуги скоро появятся";
const MORE_LINK_TEXT = "подробнее";

const getServiceIconKey = (name: string): keyof typeof SERVICE_ICONS => {
  const lower = name.toLowerCase();
  if (lower.includes("дизайн") || lower.includes("design")) return "design";
  if (lower.includes("разработ") || lower.includes("dev")) return "dev";
  if (lower.includes("исслед") || lower.includes("research")) return "research";
  return "default";
};

const getServiceTagsKey = (name: string): keyof typeof SERVICE_TAGS => {
  const lower = name.toLowerCase();
  if (lower.includes("дизайн") || lower.includes("design")) return "design";
  if (lower.includes("разработ") || lower.includes("dev")) return "dev";
  if (lower.includes("исслед") || lower.includes("research")) return "research";
  return "default";
};

const getCardVariant = (index: number) => CARD_VARIANTS[index % CARD_VARIANTS.length];

export const ServicesGrid: React.FC<ServicesGridProps> = ({ services }) => {
  const router = useRouter();

  if (!services?.length) {
    return (
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>{EMPTY_TITLE}</h2>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>{SECTION_TITLE}</h2>
        <div className={styles.grid}>
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onClick={() => router.push(`/services/${service.slug}`)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

type ServiceCardProps = {
  service: ServiceListItem;
  index: number;
  onClick: () => void;
};

const getDisplayTagLabels = (service: ServiceListItem, tagsKey: keyof typeof SERVICE_TAGS) => {
  if (service.tags?.length) {
    return service.tags.map((t) => t.name.trim().toUpperCase());
  }
  return SERVICE_TAGS[tagsKey];
};

const ServiceCard = ({ service, index, onClick }: ServiceCardProps) => {
  const iconKey = getServiceIconKey(service.name);
  const tagsKey = getServiceTagsKey(service.name);
  const variant = getCardVariant(index);
  const tagLabels = getDisplayTagLabels(service, tagsKey);

  return (
    <div
      className={`${styles.card} ${styles[variant]}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }}
      aria-label={`Перейти к услуге: ${service.name}`}
    >
      <div className={styles.cardHeader}>
        <div className={styles.cardIcon}>{SERVICE_ICONS[iconKey]}</div>
        <h3 className={styles.cardTitle}>{service.name.toUpperCase()}</h3>
      </div>

      <div className={styles.cardTags}>
        {tagLabels.map((tag, tagIndex) => (
          <span key={`${tag}-${tagIndex}`} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>

      <p className={styles.cardDescription}>{service.short_description}</p>

      <div className={styles.cardFooter}>
        <span className={styles.moreLink}>
          {MORE_LINK_TEXT}
          <ArrowIcon />
        </span>
      </div>
    </div>
  );
};