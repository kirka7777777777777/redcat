"use client";

import React, { useRef, useEffect, useState } from "react";
import styles from "./StatsBlock.module.scss";
import { StatCard } from "@/shared/ui/StatCard/StatCard";

export const StatsBlock: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 1200);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      let progress = 1 - rect.top / (windowHeight + rect.height);
      progress = Math.max(0, Math.min(1, progress));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  const initialOffsets = [700, -300, 800];
  const targetOffsets = [65, -5, 90];

  const stats = [
    {
      count: "8 проектов",
      description: "Зарегистрированы в Минцифры",
      variant: "black" as const,
      hasPattern: false,
    },
    {
      count: "13 проектов",
      description: "Передано в инхауз",
      variant: "red" as const,
      hasPattern: true,
      patternType: "red" as const,
    },
    {
      count: "23 проекта",
      description: "Поддерживаются независимо",
      variant: "gray" as const,
      hasPattern: true,
      patternType: "gray" as const,
    },
  ];

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {stats.map((item, index) => {
            const offset = isMobile
              ? 0
              : initialOffsets[index] * (1 - scrollProgress) +
                targetOffsets[index] * scrollProgress;

            return (
              <div
                key={index}
                className={`${styles.cardWrapper} ${item.hasPattern ? styles.hasPattern : ""}`}
              >
                {item.hasPattern && (
                  <div className={styles.patternBackground}>
                    {item.patternType === "red" ? (
                      <svg
                        className={styles.patternSvg}
                        viewBox="0 0 581 560"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M580.998 0C580.998 77.3194 515.93 140 435.665 140C515.93 140 580.998 202.681 580.998 280C580.998 357.319 515.93 420 435.665 420C515.93 420 580.998 482.681 580.998 560H-0.332031C-0.332031 482.681 64.7361 420 145 420C64.7361 420 -0.332031 357.319 -0.332031 280C-0.332031 202.681 64.7361 140 145 140C64.7361 140 -0.332031 77.3194 -0.332031 0H580.998Z"
                          fill="currentColor"
                        />
                      </svg>
                    ) : (
                      <svg
                        className={styles.patternSvg}
                        viewBox="0 0 582 560"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M345.562 148.275L458.186 35.6487L535.349 112.814L422.725 225.438H582V334.562H422.725L535.349 447.186L458.186 524.349L345.562 411.725V571H236.438V411.725L123.811 524.349L46.6509 447.186L159.275 334.562H0V225.438H159.275L46.6487 112.811L123.814 35.6509L236.438 148.275V-11H345.562V148.275Z"
                          fill="currentColor"
                        />
                      </svg>
                    )}
                  </div>
                )}

                <StatCard
                  count={item.count}
                  description={item.description}
                  variant={item.variant}
                  style={!isMobile ? { transform: `translateY(${offset}px)` } : {}}
                  className={styles.cardItem}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
