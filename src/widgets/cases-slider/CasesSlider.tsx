"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";
import styles from "./CasesSlider.module.scss";

import {
  getCases,
  getCasePreviewImage,
  getCaseCardLineItems,
  getBusinessStatusIcon,
  type CaseServiceLineItem,
} from "@/entities/cases";
import { CaseLineMarquee } from "@/widgets/case-line-marquee";

const DRAG_SENSITIVITY = 1.2;
/** Повтор каждые 3: полный → компакт снизу → компакт сверху. */
const SLIDE_LAYOUT_CYCLE = 3;

interface Slide {
  id: string;
  slug: string;
  imageSrc: string;
  title: string;
  lineItems: CaseServiceLineItem[];
  businessStatus: string;
  businessStatusId: number;
  icon: string | null;
}

type CasesSliderProps = {
  className?: string;
  /** Максимальное количество кейсов для отображения */
  limit?: number;
};

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(target.closest("a, button, input, textarea, select, [role='button']"));
}

export function CasesSlider({ className, limit = 6 }: CasesSliderProps) {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const cases = await getCases({ status: "published" });
        const limitedCases = cases.slice(0, limit);

        const transformed: Slide[] = limitedCases.map((caseItem) => ({
          id: String(caseItem.id),
          slug: caseItem.slug,
          imageSrc: getCasePreviewImage(caseItem),
          title: caseItem.name,
          lineItems: getCaseCardLineItems(caseItem),
          businessStatus: caseItem.businessStatus?.name || "Кейс",
          businessStatusId: caseItem.businessStatus?.id || 0,
          icon: getBusinessStatusIcon(caseItem.businessStatus?.id),
        }));

        setSlides(transformed);
      } catch (error) {
        console.error("Ошибка при загрузке кейсов для слайдера:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCases();
  }, [limit]);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);
  const dragStateRef = useRef<{ startClientX: number; scrollLeft: number } | null>(
    null
  );
  const isDraggingRef = useRef(false);

  const stopDocumentDrag = useCallback(() => {
    isDraggingRef.current = false;
    dragStateRef.current = null;
    setIsDragging(false);
    setCursorPos(null);
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
  }, []);

  const handleMouseDown = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (event.button !== 0 || !trackRef.current) return;
      if (isInteractiveTarget(event.target)) return;

      dragStateRef.current = {
        startClientX: event.clientX,
        scrollLeft: trackRef.current.scrollLeft,
      };
      isDraggingRef.current = true;
      setIsDragging(true);
      setCursorPos({ x: event.clientX, y: event.clientY });
      document.body.style.cursor = "grabbing";
      document.body.style.userSelect = "none";

      const onMove = (ev: MouseEvent) => {
        if (!trackRef.current || !dragStateRef.current) return;
        setCursorPos({ x: ev.clientX, y: ev.clientY });
        const { startClientX, scrollLeft } = dragStateRef.current;
        const walk = (ev.clientX - startClientX) * DRAG_SENSITIVITY;
        trackRef.current.scrollLeft = scrollLeft - walk;
      };

      const onUp = () => {
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
        stopDocumentDrag();
      };

      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    },
    [stopDocumentDrag]
  );

  if (loading) {
    return (
      <section className={classNames(styles.section, className)}>
        <h2 className={styles.title}>Загрузка...</h2>
      </section>
    );
  }

  if (slides.length === 0) {
    return null;
  }

  const showDragCursor = isDragging && cursorPos !== null;

  return (
    <section className={classNames(styles.section, className)}>
      <h2 className={styles.title}>Проекты, которые работают</h2>
      <div
        ref={trackRef}
        className={styles.track}
        onMouseDown={handleMouseDown}
      >
        <div className={styles.inner}>
          {slides.map((slide, slideIndex) => {
            const cyclePos = slideIndex % SLIDE_LAYOUT_CYCLE;
            const isHeroSlide = cyclePos === 0;
            const isCompactBottom = cyclePos === 1;
            const isCompactTop = cyclePos === 2;

            return (
            <div
              key={slide.id}
              className={classNames(
                styles.slide,
                isHeroSlide ? styles.slideHero : styles.slideCompact,
                isCompactBottom && styles.slideCompactBottom,
                isCompactTop && styles.slideCompactTop
              )}
            >
              <div className={styles.preview}>
                <Image
                  src={slide.imageSrc}
                  alt={slide.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 640px"
                  className={styles.image}
                  priority={slideIndex === 0}
                  unoptimized
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                />
                <div className={styles.badge}>
                  {slide.icon && (
                    <img
                      src={slide.icon}
                      alt=""
                      className={styles.badgeIcon}
                      draggable={false}
                      onDragStart={(e) => e.preventDefault()}
                    />
                  )}
                  <span className={styles.badgeText}>{slide.businessStatus}</span>
                </div>
              </div>
              <CaseLineMarquee items={slide.lineItems} className={styles.metaLine} />
              <Link href={`/cases/${slide.slug}`} className={styles.caption}>
                {slide.title}
              </Link>
            </div>
            );
          })}
        </div>
      </div>

      {showDragCursor && cursorPos && (
        <div
          className={classNames(styles.dragCursor, {
            [styles.dragCursorActive]: isDragging,
          })}
          style={{
            left: cursorPos.x,
            top: cursorPos.y,
          }}
        >
          <span>DRAG →</span>
        </div>
      )}
    </section>
  );
}
