"use client";

import { useRef, useState, useCallback } from "react";
import classNames from "classnames";
import Image from "next/image";
import styles from "./CasesSlider.module.scss";

type Slide = {
  id: string;
  imageSrc: string;
  title: string;
  meta: string;
};

const SLIDES: Slide[] = [
  {
    id: "phone-rock",
    imageSrc: "/projects/proj-1.png",
    title: "Система управления лабораторным оборудованием",
    meta: "ЛИЧНЫЙ КАБИНЕТ • ИНТЕГРАЦИЯ ПО API • ДИЗАЙН ИНТЕРФЕЙСА",
  },
  {
    id: "macbook-dark",
    imageSrc: "/projects/proj-2.png",
    title: "Модуль интеграции лаборатории с ERP/1C",
    meta: "ЛИЧНЫЙ КАБИНЕТ • ИНТЕГРАЦИЯ ПО API • ДИЗАЙН ИНТЕРФЕЙСА",
  },
  {
    id: "phone-hand",
    imageSrc: "/projects/proj-3.png",
    title: "Модуль интеграции лаборатории с ERP/1C",
    meta: "ИНТЕРФЕЙСЫ • МОБИЛЬНОЕ ПРИЛОЖЕНИЕ",
  },
  {
    id: "phone-rock-alt",
    imageSrc: "/projects/proj-4.png",
    title: "Система управления лабораторным оборудованием",
    meta: "ИНТЕГРАЦИЯ ПО API • ДИЗАЙН ИНТЕРФЕЙСА",
  },
];

type CasesSliderProps = {
  className?: string;
};

export function CasesSlider({ className }: CasesSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);
  const dragStateRef = useRef<{ startX: number; scrollLeft: number } | null>(null);

  const handleMouseDown = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    const rect = trackRef.current.getBoundingClientRect();
    dragStateRef.current = {
      startX: event.clientX - rect.left,
      scrollLeft: trackRef.current.scrollLeft,
    };
    setCursorPos({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  }, []);

  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    setCursorPos({ x: event.clientX - rect.left, y: event.clientY - rect.top });

    if (!isDragging || !dragStateRef.current) return;
    const { startX, scrollLeft } = dragStateRef.current;
    const x = event.clientX - rect.left;
    const walk = (x - startX) * 1.2;
    trackRef.current.scrollLeft = scrollLeft - walk;
  }, [isDragging]);

  const stopDragging = useCallback(() => {
    setIsDragging(false);
    dragStateRef.current = null;
  }, []);

  return (
    <section className={classNames(styles.section, className)}>
      <h2 className={styles.title}>Проекты, которые работают</h2>
      <div
        ref={trackRef}
        className={styles.track}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseLeave={stopDragging}
        onMouseUp={stopDragging}
      >
        <div className={styles.inner}>
          {SLIDES.map((slide) => (
            <article key={slide.id} className={styles.slide}>
              <div className={styles.preview}>
                <Image
                  src={slide.imageSrc}
                  alt={slide.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 640px"
                  className={styles.image}
                  priority={false}
                />
                <div className={styles.badge}>Передача в инхауз</div>
              </div>
              <div className={styles.meta}>{slide.meta}</div>
              <div className={styles.caption}>{slide.title}</div>
            </article>
          ))}
        </div>

        {cursorPos && (
          <div
            className={classNames(styles.dragCursor, { [styles.dragCursorActive]: isDragging })}
            style={{ transform: `translate(${cursorPos.x}px, ${cursorPos.y}px)` }}
          >
            <span>DRAG →</span>
          </div>
        )}
      </div>
    </section>
  );
}

