"use client";

import { useEffect, useState, useCallback } from "react";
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

const DEFAULT_LIMIT = 10;
const LARGE_CARD_COUNT = 2;
const SMALL_CARD_COUNT = 3;
const PATTERN_LENGTH = LARGE_CARD_COUNT + SMALL_CARD_COUNT;

const getCardSize = (index: number): CaseCardSize =>
  index % PATTERN_LENGTH < LARGE_CARD_COUNT ? "large" : "small";

const transformCaseToCard = (caseItem: any, index: number): CaseCard => ({
  id: String(caseItem.id),
  slug: caseItem.slug,
  badge: caseItem.businessStatus?.name || "Кейс",
  badgeIcon: getBusinessStatusIcon(caseItem.businessStatus?.id),
  services: getCaseServicesLabel(caseItem),
  title: caseItem.name,
  size: getCardSize(index),
  imageSrc: getCasePreviewImage(caseItem),
});

const sortCases = (cases: any[], sortBy?: "new" | null) => {
  if (sortBy === "new") {
    return [...cases].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
  return cases;
};

export function CasesGrid({ className, filters, limit = DEFAULT_LIMIT }: CasesGridProps) {
  const [items, setItems] = useState<CaseCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const cases = await getCases({
        status: "published",
        tags: filters?.tags,
        businessStatus: filters?.businessStatus,
      });

      const sorted = sortCases(cases, filters?.sortBy);
      const transformed = sorted.slice(0, limit).map(transformCaseToCard);

      setItems(transformed);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Ошибка при загрузке кейсов";
      setError(message);
      console.error(message, err);
    } finally {
      setLoading(false);
    }
  }, [filters, limit]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) return <div className={styles.statusMessage}>Загрузка кейсов...</div>;
  if (error) return <div className={styles.statusMessage}>{error}</div>;

  return (
    <section className={classNames(styles.root, className)}>
      <div className={styles.grid}>
        {items.map((item) => (
          <CaseCardLink key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

const CaseCardLink = ({ item }: { item: CaseCard }) => (
  <Link
    href={`/cases/${item.slug}`}
    className={classNames(styles.card, item.size === "small" ? styles.small : styles.large)}
  >
    <CaseCardPreview item={item} />
    <div className={classNames(styles.title, "text-body")}>{item.title}</div>
  </Link>
);

const CaseCardPreview = ({ item }: { item: CaseCard }) => (
  <div className={classNames(styles.preview, item.size === "small" ? styles.previewSmall : styles.previewLarge)}>
    <Image src={item.imageSrc} alt={item.title} fill className={styles.previewImage} unoptimized />
    <CaseCardBadge icon={item.badgeIcon} text={item.badge} />
    <div className={styles.meta} aria-hidden="true">{item.services}</div>
  </div>
);

const CaseCardBadge = ({ icon, text }: { icon: string | null; text: string }) => (
  <div className={styles.badge}>
    {icon && <img src={icon} alt="" className={styles.badgeIcon} />}
    <span className={styles.badgeText}>{text}</span>
  </div>
);