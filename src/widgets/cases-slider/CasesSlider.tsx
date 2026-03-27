"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";
import styles from "./CasesSlider.module.scss";

import { getCases } from "@/entities/cases";
import type { Case } from "@/entities/cases";
import { getBusinessStatusIcon } from "@/shared/lib/getBusinessStatusIcon";

interface Slide {
  id: string;
  slug: string;
  imageSrc: string;
  title: string;
  services: string;
  businessStatus: string;
  businessStatusId: number;
  icon: string | null;
}

/**
 * Получить изображение кейса
 */
function getCaseImage(caseItem: Case): string {
  const API_HOST = process.env.NEXT_PUBLIC_API_URL || "https://api-redcat-cms.dev.redcat.one";

  if (caseItem.videoPreview) {
    const cleanPath = caseItem.videoPreview.startsWith("/")
      ? caseItem.videoPreview
      : `/${caseItem.videoPreview}`;
    return `${API_HOST}/storage${cleanPath}`;
  }

  return "/cases/placeholder.png";
}

/**
 * Получить услуги кейса в виде строки
 */
function getCaseServices(caseItem: Case): string {
  if (!caseItem.services || caseItem.services.length === 0) {
    return "РАЗРАБОТКА";
  }
  return caseItem.services.map((s) => s.name.toUpperCase()).join(" • ");
}

type CasesSliderProps = {
  className?: string;
  /** Максимальное количество кейсов для отображения */
  limit?: number;
};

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
          imageSrc: getCaseImage(caseItem),
          title: caseItem.name,
          services: getCaseServices(caseItem),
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

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      setCursorPos({ x: event.clientX - rect.left, y: event.clientY - rect.top });

      if (!isDragging || !dragStateRef.current) return;
      const { startX, scrollLeft } = dragStateRef.current;
      const x = event.clientX - rect.left;
      const walk = (x - startX) * 1.2;
      trackRef.current.scrollLeft = scrollLeft - walk;
    },
    [isDragging]
  );

  const stopDragging = useCallback(() => {
    setIsDragging(false);
    dragStateRef.current = null;
  }, []);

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
          {slides.map((slide) => (
            <div key={slide.id} className={styles.slide}>
              <div className={styles.preview}>
                <Image
                  src={slide.imageSrc}
                  alt={slide.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 640px"
                  className={styles.image}
                  priority={false}
                  unoptimized
                />
                <div className={styles.badge}>
                  {slide.icon && <img src={slide.icon} alt="" className={styles.badgeIcon} />}
                  <span className={styles.badgeText}>{slide.businessStatus}</span>
                </div>
              </div>
              <div className={styles.meta}>{slide.services}</div>
              <Link href={`/cases/${slide.slug}`} className={styles.caption}>
                {slide.title}
              </Link>
            </div>
          ))}
        </div>

        {cursorPos && (
          <div
            className={classNames(styles.dragCursor, {
              [styles.dragCursorActive]: isDragging,
            })}
            style={{ transform: `translate(${cursorPos.x}px, ${cursorPos.y}px)` }}
          >
            <span>DRAG →</span>
          </div>
        )}
      </div>
    </section>
  );
}
