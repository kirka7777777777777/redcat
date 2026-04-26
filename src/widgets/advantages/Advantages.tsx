"use client";

import { useRef, useEffect, useState } from "react";
import styles from "./Advantages.module.scss";
import whiteIcon from '@/shared/assets/images/white-icon.svg?url';
import whiteIcon2 from '@/shared/assets/images/white-icon-2.svg?url';
import redIcon from '@/shared/assets/images/red-icon.svg?url';
import redIcon2 from '@/shared/assets/images/red-icon-2.svg?url';

const ADVANTAGES = [
  {
    id: 1,
    title: "ДОЛГОЖИВУЧЕСТЬ",
    mainText: "Продукт, который ваша команда сможет поддерживать через 3 года –",
    secondaryText: "даже если вы забудете, как он работает.",
    variant: "light",
    icon: redIcon,
  },
  {
    id: 2,
    title: "ГЛУБИНА ПРОРАБОТКИ",
    mainText: "От рекомендательных систем до управления оборудованием –",
    secondaryText: "берёмся за сложное, где другие отказываются.",
    variant: "red",
    icon: whiteIcon2,
  },
  {
    id: 3,
    title: "ПАРТНЁРСТВО БЕЗ ГРАНИЦ",
    mainText: "Даже если задачи нет в нашем списке – всё равно спросите.",
    secondaryText: "Мы найдём путь.",
    variant: "dark",
    icon: whiteIcon,
  },
  {
    id: 4,
    title: "ЦЕЛОСТНОСТЬ ПРОЦЕССА",
    mainText: "Анализ → финмодель → дизайн → разработка → регистрация → передача.",
    secondaryText: "Всё под одной ответственностью.",
    variant: "light",
    icon: redIcon2,
  },
] as const;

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
  INITIAL_OFFSETS[index] * (1 - progress) + TARGET_OFFSETS[index] * progress;

type Advantage = (typeof ADVANTAGES)[number];

type AdvantageCardProps = {
  advantage: Advantage;
  index: number;
  scrollProgress: number;
  isTabletOrMobile: boolean;
};

const AdvantageCard = ({ advantage, index, scrollProgress, isTabletOrMobile }: AdvantageCardProps) => {
  const transformStyle = !isTabletOrMobile
    ? { transform: `translateY(${calculateOffset(index, scrollProgress)}px)` }
    : undefined;

  return (
    <div className={`${styles.card} ${styles[advantage.variant]}`} style={transformStyle}>
      <div className={styles.cardHeader}>
        {advantage.icon && <img src={advantage.icon} alt="" className={styles.cardIcon} />}
        <h3 className={styles.cardTitle}>{advantage.title}</h3>
      </div>
      <div className={styles.cardContent}>
        <p className={styles.cardMainText}>
          {advantage.mainText}{" "}
          <span className={styles.cardSecondaryText}>{advantage.secondaryText}</span>
        </p>
      </div>
    </div>
  );
};

export const Advantages = () => {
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
          {ADVANTAGES.map((advantage, index) => (
            <AdvantageCard
              key={advantage.id}
              advantage={advantage}
              index={index}
              scrollProgress={scrollProgress}
              isTabletOrMobile={isTabletOrMobile}
            />
          ))}
        </div>
      </div>
    </section>
  );
};