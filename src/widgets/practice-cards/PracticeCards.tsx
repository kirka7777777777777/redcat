"use client";

import { useRef, useEffect, useState } from "react";
import styles from "./PracticeCards.module.scss";
import historyIcon from "@/shared/assets/images/about/history-icon.svg?url";
import valuesIcon from "@/shared/assets/images/about/values-icon.svg?url";
import sincerityIcon from "@/shared/assets/images/about/sincerity-icon.svg?url";
import metaphorIcon from "@/shared/assets/images/about/metaphor-icon.svg?url";

const STATIC_ICONS = [historyIcon, valuesIcon, sincerityIcon, metaphorIcon] as const;

const VARIANTS = ["light", "red", "dark", "light"] as const;

const INITIAL_OFFSETS = [200, -200, 100, -80];
const TARGET_OFFSETS = [20, 60, 22, 62];
const PARALLAX_BREAKPOINT = 1440;

const calculateScrollProgress = (element: HTMLElement, windowHeight: number): number => {
  const rect = element.getBoundingClientRect();
  const blockTop = rect.top;
  const blockHeight = rect.height;
  const progress = 1 - blockTop / (windowHeight + blockHeight);
  return Math.max(0, Math.min(1, progress));
};

const calculateCurrentOffset = (index: number, progress: number): number => {
  const initial = INITIAL_OFFSETS[index % INITIAL_OFFSETS.length];
  const target = TARGET_OFFSETS[index % TARGET_OFFSETS.length];
  return initial * (1 - progress) + target * progress;
};

export type PracticeCardsItem = {
  title: string;
  description: string;
};

export type PracticeCardsProps = {
  items: PracticeCardsItem[];
};

type PracticeCardProps = {
  card: PracticeCardsItem;
  index: number;
  scrollProgress: number;
  isTabletOrMobile: boolean;
  variant: (typeof VARIANTS)[number];
};

const PracticeCard = ({
  card,
  index,
  scrollProgress,
  isTabletOrMobile,
  variant,
}: PracticeCardProps) => {
  const transformStyle = !isTabletOrMobile
    ? { transform: `translateY(${calculateCurrentOffset(index, scrollProgress)}px)` }
    : undefined;

  const iconUrl = STATIC_ICONS[index % STATIC_ICONS.length];

  return (
    <div
      className={`${styles.card} ${styles[variant]}`}
      style={transformStyle}
    >
      <div className={styles.cardHeader}>
        <img src={iconUrl} alt="" className={styles.cardIcon} width={48} height={48} />
        <h3 className={styles.cardTitle}>{card.title}</h3>
      </div>
      <div className={styles.cardContent}>
        <p className={styles.cardDescription}>{card.description}</p>
      </div>
    </div>
  );
};

export const PracticeCards = ({ items }: PracticeCardsProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isTabletOrMobile, setIsTabletOrMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsTabletOrMobile(window.innerWidth <= PARALLAX_BREAKPOINT);
    };

    const handleScroll = () => {
      if (!sectionRef.current || window.innerWidth <= PARALLAX_BREAKPOINT) return;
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

  if (!items.length) return null;

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Как это выглядит на практике</h2>

        <div className={styles.grid}>
          {items.map((card, index) => (
            <PracticeCard
              key={`${card.title}-${index}`}
              card={card}
              index={index}
              scrollProgress={scrollProgress}
              isTabletOrMobile={isTabletOrMobile}
              variant={VARIANTS[index % VARIANTS.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
