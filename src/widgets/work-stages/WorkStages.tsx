"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useCallback } from "react";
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

const BREAKPOINT = 1200;
const DEBOUNCE_DELAY = 300;
const VISIBLE_RATIO = 0.5;
const TOP_OFFSET = 80;

const isViewportCenter = (rect: DOMRect, viewportCenter: number): boolean => {
  const cardCenter = rect.top + rect.height / 2;
  return Math.abs(cardCenter - viewportCenter) < viewportCenter * VISIBLE_RATIO;
};

const calculateStickyTransform = (
  sectionRect: DOMRect,
  wrapperHeight: number,
  viewportHeight: number
): { transform: string; opacity: string } => {
  const sectionBottom = sectionRect.bottom;
  const sectionTop = sectionRect.top;
  const shouldStick = sectionTop < TOP_OFFSET;
  const sectionStillVisible = sectionBottom > 0;

  if (!shouldStick || !sectionStillVisible) {
    return { transform: "translateY(0)", opacity: "1" };
  }

  const translateY = Math.min(
    TOP_OFFSET - sectionRect.top,
    sectionBottom - wrapperHeight - TOP_OFFSET
  );

  if (sectionBottom < wrapperHeight + TOP_OFFSET) {
    return {
      transform: `translateY(${sectionBottom - wrapperHeight - 20}px)`,
      opacity: "0",
    };
  }

  return {
    transform: `translateY(${Math.max(0, translateY)}px)`,
    opacity: "1",
  };
};

type StageCardProps = {
  stage: typeof STAGES[0];
  index: number;
  isVisible: boolean;
  setRef: (index: number) => (el: HTMLDivElement | null) => void;
};

const StageCard = ({ stage, index, isVisible, setRef }: StageCardProps) => (
  <div
    ref={setRef(index)}
    className={`${styles.stageBlock} ${isVisible ? styles.stageBlockVisible : ""}`}
  >
    <div className={styles.stageHeader}>
      <div className={styles.stageNumber}>
        <span className={styles.stageNumberCurrent}>{index + 1}</span>
        <span className={styles.stageNumberTotal}> / {STAGES.length}</span>
      </div>
      <h3 className={styles.stageTitle}>{stage.title}</h3>
    </div>
    <div className={styles.stageDescriptionWrapper}>
      <p className={styles.stageDescription}>{stage.description}</p>
    </div>
  </div>
);

export const WorkStages = () => {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leftBlockRef = useRef<HTMLDivElement>(null);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCtaClick = () => router.push("/discuss");

  useEffect(() => {
    const handleScroll = () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

      debounceTimerRef.current = setTimeout(() => {
        const viewportCenter = window.innerHeight / 2;
        const newVisible = new Set<number>();

        cardRefs.current.forEach((ref) => {
          if (!ref) return;
          const rect = ref.getBoundingClientRect();
          if (isViewportCenter(rect, viewportCenter)) {
            newVisible.add(cardRefs.current.indexOf(ref));
          }
        });

        setVisibleCards(newVisible);
      }, DEBOUNCE_DELAY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const wrapper = leftBlockRef.current;
    const section = sectionRef.current;
    if (!wrapper || !section) return;

    const checkStaticMode = () => window.innerWidth <= BREAKPOINT;

    const handleScroll = () => {
      if (checkStaticMode()) return;

      const sectionRect = section.getBoundingClientRect();
      const { transform, opacity } = calculateStickyTransform(
        sectionRect,
        wrapper.offsetHeight,
        window.innerHeight
      );
      wrapper.style.transform = transform;
      wrapper.style.opacity = opacity;
    };

    const handleResize = () => {
      if (checkStaticMode()) {
        wrapper.style.transform = "none";
        wrapper.style.opacity = "1";
      } else {
        handleScroll();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const setCardRef = useCallback((index: number) => {
    return (el: HTMLDivElement | null) => {
      cardRefs.current[index] = el;
    };
  }, []);

  return (
    <section className={styles.workStages} ref={sectionRef}>
      <div className={styles.content}>
        <div className={styles.leftBlockWrapper} ref={leftBlockRef}>
          <div className={styles.leftBlock}>
            <div className={styles.decorationLeft} aria-hidden />
            <div className={styles.decorationRight} aria-hidden />
            <div className={styles.leftBlockInner}>
              <div className={styles.textBlock}>
                <h2 className={styles.heading}>Этапы работы</h2>
                <p className={styles.subheading}>Как мы работаем — от идеи до передачи</p>
              </div>
              <button type="button" className={styles.ctaButton} onClick={handleCtaClick}>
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
              isVisible={visibleCards.has(index)}
              setRef={setCardRef}
            />
          ))}
        </div>
      </div>
    </section>
  );
};