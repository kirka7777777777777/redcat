"use client";

import classNames from "classnames";
import Image, { type StaticImageData } from "next/image";
import styles from "./CasesGrid.module.scss";

type CaseSize = "small" | "large";

type CaseItem = {
  id: string;
  badge: string;
  meta: string;
  title: string;
  size: CaseSize;
  imageSrc?: string | StaticImageData;
};

const CASES: CaseItem[] = [
  {
    id: "lab",
    badge: "Гражданин науки",
    meta: "ЛИЧНЫЙ КАБИНЕТ • ИНТЕГРАЦИЯ ПО API • ДИЗАЙН ИНТЕРФЕЙСА",
    title: "Система управления лабораторным оборудованием",
    size: "small",
    imageSrc: "/cases/case-1.png",
  },
  {
    id: "lms",
    badge: "Зарегистрируем в Минцифры",
    meta: "ЛИЧНЫЙ КАБИНЕТ • ИНТЕГРАЦИЯ ПО API • ДИЗАЙН ИНТЕРФЕЙСА",
    title: "LMS для регистрации образцов",
    size: "small",
    imageSrc: "/cases/case-2.png",
  },
  {
    id: "portal",
    badge: "Сложная разработка",
    meta: "ЛИЧНЫЙ КАБИНЕТ • ИНТЕГРАЦИЯ ПО API • ДИЗАЙН ИНТЕРФЕЙСА",
    title: "Портал заявок на лабораторные услуги",
    size: "small",
    imageSrc: "/cases/case-3.png",
  },
  {
    id: "lab2",
    badge: "Сложная разработка",
    meta: "ЛИЧНЫЙ КАБИНЕТ • ИНТЕГРАЦИЯ ПО API • ДИЗАЙН ИНТЕРФЕЙСА",
    title: "Система управления лабораторным оборудованием",
    size: "large",
    imageSrc: "/cases/case-4.png",
  },
  {
    id: "service",
    badge: "Проверки и наказы",
    meta: "ЛИЧНЫЙ КАБИНЕТ • ИНТЕГРАЦИЯ ПО API • ДИЗАЙН ИНТЕРФЕЙСА",
    title: "Сервис калибровки и поверки приборов",
    size: "large",
    imageSrc: "/cases/case-5.png",
  },
];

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

type CasesGridProps = {
  className?: string;
  items?: CaseItem[];
};

export function CasesGrid({ className, items = CASES }: CasesGridProps) {
  return (
    <section className={classNames(styles.root, className)}>
      <div className={styles.grid}>
        {items.map((item) => (
          <article
            key={item.id}
            className={classNames(styles.card, item.size === "small" ? styles.small : styles.large)}
          >
            <div className={classNames(styles.preview, item.size === "small" ? styles.previewSmall : styles.previewLarge)}>
              {item.imageSrc ? (
                <Image
                  src={item.imageSrc}
                  alt=""
                  fill
                  sizes={item.size === "small" ? "(max-width: 900px) 100vw, 560px" : "(max-width: 900px) 100vw, 900px"}
                  className={styles.previewImage}
                  priority={false}
                />
              ) : (
                <div className={styles.previewPlaceholder} />
              )}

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

