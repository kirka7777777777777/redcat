"use client";

import { useEffect, useRef, useState } from "react";
import { useDiscussModalStore } from "@/shared/lib";
import type { WorkStagesViewItem } from "@/entities/stages-of-work";
import styles from "./WorkStages.module.scss";

export type WorkStagesProps = {
  stages: WorkStagesViewItem[];
};

type StageCardProps = {
  stage: WorkStagesViewItem;
  index: number;
  total: number;
  isActive: boolean;
};

const StageCard = ({ stage, index, total, isActive }: StageCardProps) => (
  <div
    className={`${styles.stageBlock} ${isActive ? styles.stageBlockVisible : ""}`}
  >
    <div className={styles.stageHeader}>
      <div className={styles.stageNumber}>
        <span className={styles.stageNumberCurrent}>{index + 1}</span>
        <span className={styles.stageNumberTotal}> / {total}</span>
      </div>
      <h3 className={styles.stageTitle}>{stage.title}</h3>
    </div>
    <p className={styles.stageDescription}>{stage.description}</p>
  </div>
);

export const WorkStages = ({ stages }: WorkStagesProps) => {
  const openDiscussModal = useDiscussModalStore((s) => s.open);
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = stages.length;

  const handleCtaClick = () => openDiscussModal();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || count === 0) return undefined;

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const rect = section.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;

      if (rect.top > viewportCenter) {
        setActiveIndex(0);
        return;
      }
      if (rect.bottom < viewportCenter) {
        setActiveIndex(count - 1);
        return;
      }

      const progress = (viewportCenter - rect.top) / rect.height;
      const idx = Math.min(
        count - 1,
        Math.max(0, Math.floor(progress * count))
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
  }, [count]);

  if (count === 0) return null;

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
          {stages.map((stage, index) => (
            <StageCard
              key={stage.id}
              stage={stage}
              index={index}
              total={count}
              isActive={activeIndex === index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
