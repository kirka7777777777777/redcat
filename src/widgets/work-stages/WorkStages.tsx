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
];

export const WorkStages = () => {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leftBlockRef = useRef<HTMLDivElement>(null);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleCtaClick = () => {
    router.push("/discuss");
  };

  // Карточки раскрываются с задержкой после остановки скролла
  useEffect(() => {
    const handleScroll = () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      debounceTimerRef.current = setTimeout(() => {
        // Определяем, какие карточки в зоне видимости (центр экрана)
        const viewportCenter = window.innerHeight / 2;
        const newVisible = new Set<number>();

        cardRefs.current.forEach((ref, index) => {
          if (!ref) return;
          const rect = ref.getBoundingClientRect();
          const cardCenter = rect.top + rect.height / 2;
          if (Math.abs(cardCenter - viewportCenter) < viewportCenter * 0.5) {
            newVisible.add(index);
          }
        });

        setVisibleCards(newVisible);
      }, 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, []);

  // Sticky-логика через JS-трансформ (отключена на планшете 640-1200px)
  useEffect(() => {
    const checkTablet = () => window.innerWidth >= 640 && window.innerWidth <= 1200;

    const wrapper = leftBlockRef.current;
    const section = sectionRef.current;
    if (!wrapper || !section) return;

    // Если планшет — сбрасываем стили и выходим
    if (checkTablet()) {
      wrapper.style.transform = "none";
      wrapper.style.opacity = "1";
      return;
    }

    const handleScroll = () => {
      if (checkTablet()) return;

      const sectionRect = section.getBoundingClientRect();
      const sectionBottom = sectionRect.bottom;
      const leftBlockHeight = wrapper.offsetHeight;
      const topOffset = 80;

      const sectionTop = sectionRect.top;
      const shouldStick = sectionTop < topOffset;
      const sectionStillVisible = sectionBottom > 0;

      if (shouldStick && sectionStillVisible) {
        const translateY = Math.min(
          topOffset - sectionRect.top,
          sectionBottom - leftBlockHeight - topOffset
        );
        wrapper.style.transform = `translateY(${Math.max(0, translateY)}px)`;
        wrapper.style.opacity = "1";
      }

      // Когда секция уходит — скрываем
      if (sectionBottom < leftBlockHeight + topOffset) {
        wrapper.style.opacity = "0";
        wrapper.style.transform = `translateY(${sectionBottom - leftBlockHeight - 20}px)`;
      }

      // Когда секция ещё не дошла до sticky-зоны
      if (!shouldStick) {
        wrapper.style.transform = "translateY(0)";
        wrapper.style.opacity = "1";
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Слушаем ресайз для переключения режима
    const handleResize = () => {
      if (checkTablet()) {
        wrapper.style.transform = "none";
        wrapper.style.opacity = "1";
      } else {
        handleScroll();
      }
    };
    window.addEventListener("resize", handleResize);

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
            <div
              key={index}
              ref={setCardRef(index)}
              data-index={index}
              className={`${styles.stageBlock} ${visibleCards.has(index) ? styles.stageBlockVisible : ""}`}
            >
              <div className={styles.stageHeader}>
                <div className={styles.stageNumber}>
                  <span className={styles.stageNumberCurrent}>{index + 1}</span>
                  <span className={styles.stageNumberTotal}> / 8</span>
                </div>
                <h3 className={styles.stageTitle}>{stage.title}</h3>
              </div>
              <div className={styles.stageDescriptionWrapper}>
                <p className={styles.stageDescription}>{stage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
