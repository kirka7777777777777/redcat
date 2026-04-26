"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./WorkStages.module.scss";

const STAGES = [
  {
    title: "Стратегический анализ и валидация",
    description:
      "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент. Лорем Ипсум на русском языке происходит от латинского текста римского философа Цицерона и используется с 1960-х годов.",
  },
  {
    title: "Проработка концепции и архитектуры",
    description:
      "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент. Лорем Ипсум на русском языке происходит от латинского текста римского философа Цицерона и используется с 1960-х годов.",
  },
  {
    title: "Дизайн и прототипирование",
    description:
      "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент. Лорем Ипсум на русском языке происходит от латинского текста римского философа Цицерона и используется с 1960-х годов.",
  },
  {
    title: "R&D-разработка (с фокусом на чистоту кода)",
    description:
      "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент. Лорем Ипсум на русском языке происходит от латинского текста римского философа Цицерона и используется с 1960-х годов.",
  },
  {
    title: "Техническая документация (Living Docs)",
    description:
      "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент. Лорем Ипсум на русском языке происходит от латинского текста римского философа Цицерона и используется с 1960-х годов.",
  },
  {
    title: "Ввод в эксплуатацию и обучение",
    description:
      "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент. Лорем Ипсум на русском языке происходит от латинского текста римского философа Цицерона и используется с 1960-х годов.",
  },
  {
    title: "Регистрация в Минцифры / Роспатенте",
    description:
      "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент. Лорем Ипсум на русском языке происходит от латинского текста римского философа Цицерона и используется с 1960-х годов.",
  },
  {
    title: "Передача в инхауз-команду",
    description:
      "Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и издательском деле для заполнения пространства на странице и создания впечатления о том, как будет выглядеть конечный контент. Лорем Ипсум на русском языке происходит от латинского текста римского философа Цицерона и используется с 1960-х годов.",
  },
] as const;

type Stage = (typeof STAGES)[number];

type StageCardProps = {
  stage: Stage;
  index: number;
  isActive: boolean;
};

const StageCard = ({ stage, index, isActive }: StageCardProps) => (
  <div
    className={`${styles.stageBlock} ${isActive ? styles.stageBlockVisible : ""}`}
  >
    <div className={styles.stageHeader}>
      <div className={styles.stageNumber}>
        <span className={styles.stageNumberCurrent}>{index + 1}</span>
        <span className={styles.stageNumberTotal}> / {STAGES.length}</span>
      </div>
      <h3 className={styles.stageTitle}>{stage.title}</h3>
    </div>
    <p className={styles.stageDescription}>{stage.description}</p>
  </div>
);

export const WorkStages = () => {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleCtaClick = () => router.push("/discuss");

  // Активная карточка определяется ТОЛЬКО по scroll-позиции центра вьюпорта
  // относительно секции. Никаких IntersectionObserver и измерений по конкретным
  // карточкам — это ключевое решение против "дёрганых" переключений:
  // высота секции стабильна (карточки имеют фиксированную min-height и
  // переключаются opacity, а не высотой), поэтому прогресс не пляшет.
  // rAF-throttle гарантирует один пересчёт за кадр, scroll listener — passive.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const rect = section.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;

      // Секция ещё ниже центра вьюпорта → активна первая карточка.
      if (rect.top > viewportCenter) {
        setActiveIndex(0);
        return;
      }
      // Секция уже выше центра вьюпорта → активна последняя.
      if (rect.bottom < viewportCenter) {
        setActiveIndex(STAGES.length - 1);
        return;
      }

      const progress = (viewportCenter - rect.top) / rect.height;
      const idx = Math.min(
        STAGES.length - 1,
        Math.max(0, Math.floor(progress * STAGES.length))
      );
      setActiveIndex(idx);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className={styles.workStages} ref={sectionRef}>
      <div className={styles.content}>
        <div className={styles.leftBlockWrapper}>
          <div className={styles.leftBlock}>
            <div className={styles.decorationLeft} aria-hidden />
            <div className={styles.decorationRight} aria-hidden />
            <div className={styles.leftBlockInner}>
              <div className={styles.textBlock}>
                <h2 className={styles.heading}>Этапы работы</h2>
                <p className={styles.subheading}>
                  Как мы работаем — от идеи до передачи
                </p>
              </div>
              <button
                type="button"
                className={styles.ctaButton}
                onClick={handleCtaClick}
              >
                <span className={styles.buttonText}>обсудить проект</span>
                <span className={styles.buttonArrow}>→</span>
              </button>
            </div>
          </div>
        </div>

        <div className={styles.stagesList}>
          {STAGES.map((stage, index) => (
            <StageCard
              key={index}
              stage={stage}
              index={index}
              isActive={activeIndex === index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
