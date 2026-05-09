"use client";

import { useRef, useEffect, useState } from "react";
import styles from "./StatsBlock.module.scss";
import { StatCard } from "@/shared/ui";
import { getCasesCounts } from "@/entities/cases";

/** Ключи совпадают с полями ответа GET /api/cmsCases/counts */
const STATS_CONFIG = [
  {
    apiKey: "Зарегистрирован в Минцифры",
    description: "Зарегистрированы в Минцифры",
    variant: "black" as const,
    hasPattern: false,
  },
  {
    apiKey: "Передан в инхауз",
    description: "Передано в инхауз",
    variant: "red" as const,
    hasPattern: true,
    patternType: "red" as const,
  },
  {
    apiKey: "Сложная разработка",
    description: "Сложная разработка",
    variant: "gray" as const,
    hasPattern: true,
    patternType: "gray" as const,
  },
] as const;

function pluralizeProject(n: number): string {
  const nAbs = Math.abs(Math.trunc(n));
  const mod100 = nAbs % 100;
  if (mod100 >= 11 && mod100 <= 14) return "проектов";
  const mod10 = nAbs % 10;
  if (mod10 === 1) return "проект";
  if (mod10 >= 2 && mod10 <= 4) return "проекта";
  return "проектов";
}

function formatProjectCount(n: number): string {
  return `${n} ${pluralizeProject(n)}`;
}

const INITIAL_OFFSETS = [700, -300, 800];
const TARGET_OFFSETS = [65, -5, 90];

const calculateScrollProgress = (element: HTMLElement, windowHeight: number): number => {
  const rect = element.getBoundingClientRect();
  const progress = 1 - rect.top / (windowHeight + rect.height);
  return Math.max(0, Math.min(1, progress));
};

const calculateOffset = (index: number, progress: number): number =>
  INITIAL_OFFSETS[index] * (1 - progress) + TARGET_OFFSETS[index] * progress;

const PatternSvg = ({ type }: { type: "red" | "gray" }) => (
  <svg className={styles.patternSvg} viewBox={type === "red" ? "0 0 581 560" : "0 0 582 560"} fill="none">
    {type === "red" ? (
      <path d="M580.998 0C580.998 77.3194 515.93 140 435.665 140C515.93 140 580.998 202.681 580.998 280C580.998 357.319 515.93 420 435.665 420C515.93 420 580.998 482.681 580.998 560H-0.332031C-0.332031 482.681 64.7361 420 145 420C64.7361 420 -0.332031 357.319 -0.332031 280C-0.332031 202.681 64.7361 140 145 140C64.7361 140 -0.332031 77.3194 -0.332031 0H580.998Z" fill="currentColor" />
    ) : (
      <path d="M345.562 148.275L458.186 35.6487L535.349 112.814L422.725 225.438H582V334.562H422.725L535.349 447.186L458.186 524.349L345.562 411.725V571H236.438V411.725L123.811 524.349L46.6509 447.186L159.275 334.562H0V225.438H159.275L46.6487 112.811L123.814 35.6509L236.438 148.275V-11H345.562V148.275Z" fill="currentColor" />
    )}
  </svg>
);

export const StatsBlock = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [countsByKey, setCountsByKey] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getCasesCounts();
        if (!cancelled) setCountsByKey(data);
      } catch {
        if (!cancelled) setCountsByKey({});
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const progress = calculateScrollProgress(sectionRef.current, window.innerHeight);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {STATS_CONFIG.map((item, index) => (
            <div key={item.apiKey} className={`${styles.cardWrapper} ${item.hasPattern ? styles.hasPattern : ""}`}>
              {item.hasPattern && (
                <div className={styles.patternBackground}>
                  <PatternSvg type={item.patternType!} />
                </div>
              )}
              <StatCard
                count={
                  countsByKey === null
                    ? "…"
                    : formatProjectCount(
                        typeof countsByKey[item.apiKey] === "number" ? countsByKey[item.apiKey] : 0,
                      )
                }
                description={item.description}
                variant={item.variant}
                style={{ transform: `translateY(${calculateOffset(index, scrollProgress)}px)` }}
                className={`${styles.cardItem} ${styles.noTransform}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};