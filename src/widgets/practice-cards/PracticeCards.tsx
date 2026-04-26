"use client";

import { useRef, useEffect, useState } from "react";
import styles from "./PracticeCards.module.scss";

const HistoryIcon = () => (
  <svg width="48" height="48" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M45 0C55.4935 0 64 8.5065 64 19V64H52V19C52 15.134 48.866 12 45 12C41.134 12 38 15.134 38 19V45C38 55.4935 29.4935 64 19 64C8.5065 64 0 55.4935 0 45V0H12V45C12 48.866 15.134 52 19 52C22.866 52 26 48.866 26 45V19C26 8.5065 34.5065 0 45 0Z" fill="#E92D0A"/>
  </svg>
);

const ValuesIcon = () => (
  <svg width="48" height="48" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M41 0C47.0752 0 52 4.925 52 11C52 11.3542 51.9825 11.7045 51.9497 12.05C52.2955 12.0175 52.6457 12 53 12C59.0752 12 64 16.925 64 23C64 26.7208 62.1523 30.0093 59.325 32C62.1523 33.9907 64 37.2793 64 41C64 47.0752 59.0752 52 53 52C52.6457 52 52.2955 51.9825 51.9497 51.9497C51.9825 52.2955 52 52.6457 52 53C52 59.0752 47.0752 64 41 64C37.2793 64 33.9907 62.1523 32 59.325C30.0093 62.1523 26.7208 64 23 64C16.925 64 12 59.0752 12 53C12 52.6457 12.0175 52.2955 12.05 51.9497C11.701 51.983 11.3505 51.9997 11 52C4.925 52 0 47.0752 0 41C0 37.2795 1.8475 33.9907 4.675 32C1.8475 30.0093 0 26.7205 0 23C0 16.925 4.925 12 11 12C11.3542 12 11.7045 12.0175 12.05 12.05C12.0175 11.7045 12 11.3542 12 11C12 4.925 16.925 0 23 0C26.7205 0 30.0093 1.8475 32 4.675C33.9907 1.8475 37.2795 0 41 0ZM32 17.325C30.0093 20.1525 26.7208 22 23 22C22.6458 22 22.2955 21.9825 21.9498 21.9498C21.983 22.2988 21.9998 22.6493 22 23C22 26.7208 20.1525 30.0093 17.325 32C20.1525 33.9907 22 37.2793 22 41C22 41.3543 21.9825 41.7045 21.9498 42.05C22.2955 42.0173 22.6458 42 23 42C26.7205 42 30.0093 43.8475 32 46.6748C33.9907 43.8475 37.2795 42 41 42C41.3543 42 41.7045 42.0173 42.05 42.05C42.0168 41.701 42 41.3505 42 41C42 37.2795 43.8475 33.9907 46.6748 32C43.8475 30.0093 42 26.7205 42 23C42 22.6458 42.0173 22.2955 42.05 21.9498C41.701 21.983 41.3505 21.9998 41 22C37.2793 22 33.9907 20.1525 32 17.325Z" fill="white"/>
  </svg>
);

const SincerityIcon = () => (
  <svg width="48" height="48" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.3069 20.3459C23.3069 9.10931 32.4165 3.41314e-05 43.6535 0C54.8904 0 64 9.10929 64 20.3459V63.8216H63.823L63.8233 64H20.3463C9.10931 64 2.65474e-05 54.891 0 43.6543C0 32.4177 9.10929 23.3087 20.3463 23.3087H23.3066L23.3069 20.3459Z" fill="white"/>
  </svg>
);

const MetaphorIcon = () => (
  <svg width="48" height="48" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M64 48C64 56.8365 56.8365 64 48 64H0V16C0 7.1635 7.1635 0 16 0H64V48ZM32 48H48V32H32V16H16V32H32V48Z" fill="#E92D0A"/>
  </svg>
);

const PRACTICE_CARDS = [
  {
    id: 1,
    title: "ИСТОРИЯ, А НЕ РЕЗЮМЕ",
    description: "Мы не пишем «основана в 2020». Мы рассказываем, зачем вообще появился REDCAT и что за этим стоит.",
    variant: "light",
    icon: <HistoryIcon />,
  },
  {
    id: 2,
    title: "СВЯЗЬ С ЦЕННОСТЯМИ",
    description: "Каждое решение — от выбора стека до структуры документации — ведёт к одному: продукт должен жить после нас.",
    variant: "red",
    icon: <ValuesIcon />,
  },
  {
    id: 3,
    title: "ИСКРЕННОСТЬ, А НЕ МАРКЕТИНГ",
    description: "Мы говорим о своих ошибках и провалах. Именно это даёт клиентам понять: мы знаем цену плохого проекта.",
    variant: "dark",
    icon: <SincerityIcon />,
  },
  {
    id: 4,
    title: "МЕТАФОРА, А НЕ МЕМ",
    description: "Рыжий кот — не маскот для соцсетей. Это напоминание: удача приходит к тем, кто строит на совесть.",
    variant: "light",
    icon: <MetaphorIcon />,
  },
] as const;

const INITIAL_OFFSETS = [200, -200, 100, -80];
const TARGET_OFFSETS = [20, 60, 22, 62];
const BREAKPOINT = 1200;

const calculateScrollProgress = (element: HTMLElement, windowHeight: number): number => {
  const rect = element.getBoundingClientRect();
  const blockTop = rect.top;
  const blockHeight = rect.height;
  let progress = 1 - blockTop / (windowHeight + blockHeight);
  return Math.max(0, Math.min(1, progress));
};

const calculateCurrentOffset = (index: number, progress: number): number =>
  INITIAL_OFFSETS[index] * (1 - progress) + TARGET_OFFSETS[index] * progress;

type PracticeCardData = (typeof PRACTICE_CARDS)[number];

type PracticeCardProps = {
  card: PracticeCardData;
  index: number;
  scrollProgress: number;
  isTabletOrMobile: boolean;
};

const PracticeCard = ({ card, index, scrollProgress, isTabletOrMobile }: PracticeCardProps) => {
  const transformStyle = !isTabletOrMobile
    ? { transform: `translateY(${calculateCurrentOffset(index, scrollProgress)}px)` }
    : undefined;

  return (
    <div
      className={`${styles.card} ${styles[card.variant]}`}
      style={transformStyle}
    >
      <div className={styles.cardHeader}>
        {card.icon}
        <h3 className={styles.cardTitle}>{card.title}</h3>
      </div>
      <div className={styles.cardContent}>
        <p className={styles.cardDescription}>{card.description}</p>
      </div>
    </div>
  );
};

export const PracticeCards = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isTabletOrMobile, setIsTabletOrMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsTabletOrMobile(window.innerWidth <= BREAKPOINT);
    };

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
        <h2 className={styles.sectionTitle}>Как это выглядит на практике</h2>

        <div className={styles.grid}>
          {PRACTICE_CARDS.map((card, index) => (
            <PracticeCard
              key={card.id}
              card={card}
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