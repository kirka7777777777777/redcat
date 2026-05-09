"use client";

import { useRef, useEffect, useState } from "react";
import styles from "./Advantages.module.scss";
import whiteIcon from "@/shared/assets/images/white-icon.svg?url";
import whiteIcon2 from "@/shared/assets/images/white-icon-2.svg?url";
import redIcon from "@/shared/assets/images/red-icon.svg?url";
import redIcon2 from "@/shared/assets/images/red-icon-2.svg?url";

export type AdvantageItem = {
  imageUrl: string;
  title: string;
  content: string;
};

const FALLBACK_ADVANTAGES_RAW = [
  {
    title: "ДОЛГОЖИВУЧЕСТЬ",
    content:
      "Продукт, который ваша команда сможет поддерживать через 3 года – даже если вы забудете, как он работает.",
    variant: "light" as const,
    icon: redIcon,
  },
  {
    title: "ГЛУБИНА ПРОРАБОТКИ",
    content:
      "От рекомендательных систем до управления оборудованием – берёмся за сложное, где другие отказываются.",
    variant: "red" as const,
    icon: whiteIcon2,
  },
  {
    title: "ПАРТНЁРСТВО БЕЗ ГРАНИЦ",
    content: "Даже если задачи нет в нашем списке – всё равно спросите. Мы найдём путь.",
    variant: "dark" as const,
    icon: whiteIcon,
  },
  {
    title: "ЦЕЛОСТНОСТЬ ПРОЦЕССА",
    content:
      "Анализ → финмодель → дизайн → разработка → регистрация → передача. Всё под одной ответственностью.",
    variant: "light" as const,
    icon: redIcon2,
  },
] as const;

const VARIANT_CYCLE = ["light", "red", "dark", "light"] as const;

const FALLBACK_ITEMS = FALLBACK_ADVANTAGES_RAW.map((row) => ({
  imageUrl: row.icon,
  title: row.title,
  content: row.content,
  variant: row.variant,
}));

const SECTION_TITLE = "Почему предприниматели выбирают REDCAT?";
const BREAKPOINT = 1200;
const INITIAL_OFFSETS = [200, -200, 100, -80];
const TARGET_OFFSETS = [20, 60, 22, 62];

const calculateScrollProgress = (element: HTMLElement, windowHeight: number): number => {
  const rect = element.getBoundingClientRect();
  const progress = 1 - rect.top / (windowHeight + rect.height);
  return Math.max(0, Math.min(1, progress));
};

const calculateOffset = (index: number, progress: number): number =>
  INITIAL_OFFSETS[index % INITIAL_OFFSETS.length] * (1 - progress) +
  TARGET_OFFSETS[index % TARGET_OFFSETS.length] * progress;

type ResolvedAdvantage = AdvantageItem & {
  variant: (typeof VARIANT_CYCLE)[number] | (typeof FALLBACK_ADVANTAGES_RAW)[number]["variant"];
};

type AdvantageCardProps = {
  advantage: ResolvedAdvantage;
  index: number;
  scrollProgress: number;
  isTabletOrMobile: boolean;
  /** true для картинок с бэка — без фильтра инверсии на красных/тёмных карточках */
  naturalIconColors: boolean;
};

const AdvantageCard = ({
  advantage,
  index,
  scrollProgress,
  isTabletOrMobile,
  naturalIconColors,
}: AdvantageCardProps) => {
  const transformStyle = !isTabletOrMobile
    ? { transform: `translateY(${calculateOffset(index, scrollProgress)}px)` }
    : undefined;

  return (
    <div className={`${styles.card} ${styles[advantage.variant]}`} style={transformStyle}>
      <div className={styles.cardHeader}>
        {advantage.imageUrl ? (
          <img
            src={advantage.imageUrl}
            alt=""
            className={`${styles.cardIcon}${naturalIconColors ? ` ${styles.cardIconNatural}` : ""}`}
          />
        ) : null}
        <h3 className={styles.cardTitle}>{advantage.title}</h3>
      </div>
      <div className={styles.cardContent}>
        <p className={styles.cardMainText}>{advantage.content}</p>
      </div>
    </div>
  );
};

export type AdvantagesProps = {
  items?: AdvantageItem[];
};

export const Advantages = ({ items }: AdvantagesProps) => {
  const fromCms = Boolean(items?.length);
  const resolved: ResolvedAdvantage[] =
    fromCms && items
      ? items.map((item, index) => ({
          ...item,
          variant: VARIANT_CYCLE[index % VARIANT_CYCLE.length],
        }))
      : FALLBACK_ITEMS;

  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isTabletOrMobile, setIsTabletOrMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsTabletOrMobile(window.innerWidth <= BREAKPOINT);

    const handleScroll = () => {
      if (!sectionRef.current || window.innerWidth <= BREAKPOINT) return;
      const progress = calculateScrollProgress(sectionRef.current, window.innerHeight);
      setScrollProgress(progress);
    };

    handleResize();
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>{SECTION_TITLE}</h2>
        <div className={styles.grid}>
          {resolved.map((advantage, index) => (
            <AdvantageCard
              key={`${advantage.title}-${advantage.imageUrl}-${index}`}
              advantage={advantage}
              index={index}
              scrollProgress={scrollProgress}
              isTabletOrMobile={isTabletOrMobile}
              naturalIconColors={fromCms}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
