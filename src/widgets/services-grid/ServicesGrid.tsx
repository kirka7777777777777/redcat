"use client";

import { useRouter } from "next/navigation";
import styles from "./ServicesGrid.module.scss";

interface ServiceCard {
  id: number;
  title: string;
  tags: string[];
  description: string;
  variant: "light" | "red" | "dark";
  icon: React.ReactNode; // 🔴 Меняем string на ReactNode
  slug: string;
}

// 🔴 Встроенные SVG-иконки (чтобы не создавать файлы)
const DesignIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <rect x="8" y="8" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="2"/>
    <circle cx="24" cy="24" r="6" stroke="currentColor" strokeWidth="2"/>
    <path d="M16 16l4 4M32 32l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const DevIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <path d="M12 16l-8 8 8 8M36 16l8 8-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M24 8v32" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const ResearchIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="20" cy="20" r="12" stroke="currentColor" strokeWidth="2"/>
    <path d="M28 28l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M14 20h12M20 14v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const ExpertIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2"/>
    <path d="M18 24l4 4 8-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const services: ServiceCard[] = [
  {
    id: 1,
    title: "ДИЗАЙН",
    tags: ["UX/UI", "ПОДДЕРЖКА", "СТРАТЕГИЯ"],
    description: "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент.",
    variant: "light",
    icon: <DesignIcon />, // 🔴 Вставляем компонент
    slug: "design",
  },
  {
    id: 2,
    title: "РАЗРАБОТКА",
    tags: ["РАЗРАБОТКА", "СЛОЖНЫЕ СИСТЕМЫ"],
    description: "Лорем Ипсум на русском языке происходит от латинского текста римского философа Цицерона и используется с 1960-х годов.",
    variant: "red",
    icon: <DevIcon />,
    slug: "razrabotka",
  },
  {
    id: 3,
    title: "ИССЛЕДОВАНИЕ",
    tags: ["АНАЛИЗ", "СТРАТЕГИЯ"],
    description: "Текст бессмысленный и не несет никакого конкретного смысла, позволяя дизайнерам сосредоточиться на макете и визуальных элементах, не отвлекаясь на значимый контент.",
    variant: "dark",
    icon: <ResearchIcon />,
    slug: "research",
  },
  {
    id: 4,
    title: "ЭКСПЕРТИЗА И ОЦЕНКА",
    tags: ["ТЕХ. ДОКУМЕНТАЦИЯ", "ОЦЕНКА ПРОЕКТА", "КАДРЫ"],
    description: "Текст-заполнитель имеет решающее значение для дизайнеров, чтобы визуализировать макеты, не отвлекаясь от реального контента. Он позволяет сосредоточиться на эстетике и структуре, обеспечивая сбалансированную презентацию.",
    variant: "light",
    icon: <ExpertIcon />,
    slug: "expertise",
  },
];

export const ServicesGrid: React.FC = () => {
  const router = useRouter();

  const handleCardClick = (slug: string) => {
    router.push(`/services/${slug}`);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Наши услуги</h2>

        <div className={styles.grid}>
          {services.map((service) => (
            <div
              key={service.id}
              className={`${styles.card} ${styles[service.variant]}`}
              onClick={() => handleCardClick(service.slug)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleCardClick(service.slug);
                }
              }}
              aria-label={`Перейти к услуге: ${service.title}`}
            >
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon}>
                  {service.icon}
                </div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
              </div>

              <div className={styles.cardTags}>
                {service.tags.map((tag, index) => (
                  <span key={index} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <p className={styles.cardDescription}>{service.description}</p>

              <div className={styles.cardFooter}>
                <span className={styles.moreLink}>
                  подробнее
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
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