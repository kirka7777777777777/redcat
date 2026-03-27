"use client";

import { useEffect, useState } from "react";
import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";
import styles from "./CasesGrid.module.scss";

import { getCases } from "@/entities/cases";
import type { Case } from "@/entities/cases";
import { getBusinessStatusIcon } from "@/shared/lib/getBusinessStatusIcon";

type CaseCardSize = "small" | "large";

interface CaseCard {
  id: string;
  slug: string;
  badge: string;
  badgeIcon: string | null;
  services: string;
  title: string;
  size: CaseCardSize;
  imageSrc: string;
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

export function CasesGrid({ className }: { className?: string }) {
  const [items, setItems] = useState<CaseCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const cases = await getCases({ status: "published" });

        // Берём только последние 5 кейсов
        const limitedCases = cases.slice(0, 5);

        const transformed: CaseCard[] = limitedCases.map((caseItem, index) => ({
          id: String(caseItem.id),
          slug: caseItem.slug,
          badge: caseItem.businessStatus?.name || "Кейс",
          badgeIcon: getBusinessStatusIcon(caseItem.businessStatus?.id),
          services: getCaseServices(caseItem),
          title: caseItem.name,
          size: index < 3 ? "small" : "large",
          imageSrc: getCaseImage(caseItem),
        }));

        setItems(transformed);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Ошибка при загрузке кейсов";
        setError(errorMessage);
        console.error(errorMessage, err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: "100px", textAlign: "center", color: "#fff" }}>Загрузка кейсов...</div>
    );
  }

  if (error) {
    return <div style={{ padding: "100px", textAlign: "center", color: "#fff" }}>{error}</div>;
  }

  return (
    <section className={classNames(styles.root, className)}>
      <div className={styles.grid}>
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/cases/${item.slug}`}
            className={classNames(styles.card, item.size === "small" ? styles.small : styles.large)}
          >
            <div
              className={classNames(
                styles.preview,
                item.size === "small" ? styles.previewSmall : styles.previewLarge
              )}
            >
              <Image
                src={item.imageSrc}
                alt={item.title}
                fill
                className={styles.previewImage}
                unoptimized
              />

              <div className={styles.badge}>
                {item.badgeIcon && <img src={item.badgeIcon} alt="" className={styles.badgeIcon} />}
                <span className={styles.badgeText}>{item.badge}</span>
              </div>

              <div className={styles.meta} aria-hidden="true">
                {item.services}
              </div>
            </div>

            <div className={classNames(styles.title, "text-body")}>{item.title}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
