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

      // Возвращаем твою исходную формулу расчета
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
    { count: "8 проектов", description: "Зарегистрированы в Минцифры", variant: "black" as const },
    { count: "13 проектов", description: "Передано в инхауз", variant: "red" as const },
    { count: "23 проекта", description: "Поддерживаются независимо", variant: "gray" as const },
  ];

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {stats.map((item, index) => {
            // Расчет смещения
            const offset = isMobile
              ? 0
              : initialOffsets[index] * (1 - scrollProgress) +
                targetOffsets[index] * scrollProgress;

            return (
              <StatCard
                key={index}
                count={item.count}
                description={item.description}
                variant={item.variant}
                // На мобилках полностью убираем transform из инлайна
                style={!isMobile ? { transform: `translateY(${offset}px)` } : {}}
                className={styles.cardItem}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
