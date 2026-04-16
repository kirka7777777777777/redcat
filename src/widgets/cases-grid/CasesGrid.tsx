"use client";

import { useEffect, useState } from "react";
import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";
import styles from "./CasesGrid.module.scss";

import { getCases } from "@/entities/cases";
import { getCasePreviewImage, getCaseServicesLabel } from "@/entities/cases";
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

interface CasesGridProps {
  className?: string;
  limit?: number;
  filters?: {
    tags?: number[];
    businessStatus?: number;
    sortBy?: "new" | null;
  };
}

export function CasesGrid({ className, filters, limit }: CasesGridProps) {
  const [items, setItems] = useState<CaseCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const cases = await getCases({
          status: "published",
          tags: filters?.tags,
          businessStatus: filters?.businessStatus,
        });

        // Сортировка: новые кейсы (по умолчанию последние)
        let sortedCases = [...cases];
        if (filters?.sortBy === "new") {
          // Сортируем по дате создания (новые сверху)
          sortedCases.sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        }

        // Берём только первые N кейсов (limit по умолчанию 10)
        const maxCases = limit ?? 10;
        const limitedCases = sortedCases.slice(0, maxCases);

        const transformed: CaseCard[] = limitedCases.map((caseItem, index) => {
          // Паттерн: 2 больших, 3 маленьких, 2 больших, 3 маленьких...
          // Индексы 0,1 - большие, 2,3,4 - маленькие, 5,6 - большие, 7,8,9 - маленькие
          const positionInPattern = index % 5;
          const size: CaseCardSize = positionInPattern < 2 ? "large" : "small";

          return {
            id: String(caseItem.id),
            slug: caseItem.slug,
            badge: caseItem.businessStatus?.name || "Кейс",
            badgeIcon: getBusinessStatusIcon(caseItem.businessStatus?.id),
            services: getCaseServicesLabel(caseItem),
            title: caseItem.name,
            size,
            imageSrc: getCasePreviewImage(caseItem),
          };
        });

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
  }, [filters]);

  if (loading) {
    return <div className={styles.statusMessage}>Загрузка кейсов...</div>;
  }

  if (error) {
    return <div className={styles.statusMessage}>{error}</div>;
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
