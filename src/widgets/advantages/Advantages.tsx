"use client";

import React, { useRef, useEffect, useState } from "react";
import styles from "./Advantages.module.scss";

const advantages = [
  {
    id: 1,
    title: "ДОЛГОЖИВУЧЕСТЬ",
    mainText: "Продукт, который ваша команда сможет поддерживать через 3 года –",
    secondaryText: "даже если вы забудете, как он работает.",
    variant: "light",
  },
  {
    id: 2,
    title: "ГЛУБИНА ПРОРАБОТКИ",
    mainText: "От рекомендательных систем до управления оборудованием –",
    secondaryText: "берёмся за сложное, где другие отказываются.",
    variant: "red",
  },
  {
    id: 3,
    title: "ПАРТНЁРСТВО БЕЗ ГРАНИЦ",
    mainText: "Даже если задачи нет в нашем списке – всё равно спросите.",
    secondaryText: "Мы найдём путь.",
    variant: "dark",
  },
  {
    id: 4,
    title: "ЦЕЛОСТНОСТЬ ПРОЦЕССА",
    mainText: "Анализ → финмодель → дизайн → разработка → регистрация → передача.",
    secondaryText: "Всё под одной ответственностью.",
    variant: "light",
  },
];

export const Advantages: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isTabletOrMobile, setIsTabletOrMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsTabletOrMobile(window.innerWidth <= 1200);
    };

    const handleScroll = () => {
      // Если планшет/мобилка, не тратим ресурсы на расчеты
      if (!sectionRef.current || window.innerWidth <= 1200) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const blockTop = rect.top;
      const blockHeight = rect.height;
      let progress = 1 - blockTop / (windowHeight + blockHeight);
      progress = Math.max(0, Math.min(1, progress));
      setScrollProgress(progress);
    };

    // Инициализация при монтировании
    handleResize();
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const initialOffsets = [200, -200, 100, -80];
  const targetOffsets = [20, 60, 22, 62];

  const currentOffsets = initialOffsets.map(
    (start, i) => start * (1 - scrollProgress) + targetOffsets[i] * scrollProgress
  );

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Почему предприниматели выбирают REDCAT?</h2>

        <div className={styles.grid}>
          {advantages.map((item, index) => (
            <div
              key={item.id}
              className={`${styles.card} ${styles[item.variant]}`}
              style={
                !isTabletOrMobile
                  ? { transform: `translateY(${currentOffsets[index]}px)` }
                  : undefined
              }
            >
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <div className={styles.cardContent}>
                <p className={styles.cardMainText}>
                  {item.mainText}{" "}
                  <span className={styles.cardSecondaryText}>{item.secondaryText}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
