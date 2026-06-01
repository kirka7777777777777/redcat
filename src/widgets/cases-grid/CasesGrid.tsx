"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";
import styles from "./CasesGrid.module.scss";

import {
  getCases,
  getCasePreviewImage,
  getCaseCardLineItems,
  getBusinessStatusIcon,
  hasMediaLink,
  type Case,
  type CaseServiceLineItem,
} from "@/entities/cases";
import { CameraIcon, MicrophoneIcon, useToast } from "@/shared/ui";
import { CaseLineMarquee } from "@/widgets/case-line-marquee";

type CaseCardSize = "small" | "large";

interface CaseCard {
  id: string;
  slug: string;
  badge: string;
  badgeIcon: string | null;
  serviceLineItems: CaseServiceLineItem[];
  title: string;
  size: CaseCardSize;
  shorterPreview: boolean;
  imageSrc: string;
  hasVideo: boolean;
  hasPodcast: boolean;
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
  index % PATTERN_LENGTH < SMALL_CARD_COUNT ? "small" : "large";

const isShorterPreview = (index: number): boolean => {
  const p = index % PATTERN_LENGTH;
  return p === 1 || p === 4;
};

const transformCaseToCard = (caseItem: Case, index: number): CaseCard => ({
  id: String(caseItem.id),
  slug: caseItem.slug,
  badge: caseItem.businessStatus?.name || "Кейс",
  badgeIcon: getBusinessStatusIcon(caseItem.businessStatus?.id),
  serviceLineItems: getCaseCardLineItems(caseItem),
  title: caseItem.name,
  size: getCardSize(index),
  shorterPreview: isShorterPreview(index),
  imageSrc: getCasePreviewImage(caseItem),
  hasVideo: hasMediaLink(caseItem.videoUrl),
  hasPodcast: hasMediaLink(caseItem.podcastUrl),
});

const sortCases = (cases: Case[], sortBy?: "new" | null) => {
  if (sortBy === "new") {
    return [...cases].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
  return cases;
};

const EMPTY_FILTER_TOAST = "Кейсов с такими тегами или статусами нет";

export function CasesGrid({ className, filters, limit = DEFAULT_LIMIT }: CasesGridProps) {
  const [items, setItems] = useState<CaseCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const toast = useToast();
  const prevFiltersKey = useRef<string | null>(null);
  const hasShownToastForCurrentFilters = useRef(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Сбрасываем флаг toast при новом запросе
      hasShownToastForCurrentFilters.current = false;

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

  const hasActiveFilters = Boolean(
    filters?.tags?.length || filters?.businessStatus !== undefined || filters?.sortBy
  );

  // Показываем toast только один раз для текущих фильтров
  useEffect(() => {
    // Не показываем во время загрузки или при ошибке
    if (loading || error) return;

    // Не показываем если нет активных фильтров
    if (!hasActiveFilters) return;

    // Получаем ключ текущих фильтров
    const currentFiltersKey = JSON.stringify(filters ?? {});

    // Если фильтры изменились, сбрасываем флаг
    if (prevFiltersKey.current !== currentFiltersKey) {
      hasShownToastForCurrentFilters.current = false;
      prevFiltersKey.current = currentFiltersKey;
    }

    // Показываем toast только если нет результатов и ещё не показывали
    if (items.length === 0 && !hasShownToastForCurrentFilters.current) {
      hasShownToastForCurrentFilters.current = true;
      toast.info(EMPTY_FILTER_TOAST);
    }
  }, [loading, error, items.length, hasActiveFilters, filters, toast]);

  if (loading) {
    return (
      <div className={styles.statusMessage}>
        <div className={styles.loader}>Загрузка кейсов...</div>
      </div>
    );
  }

  if (error) {
    return <div className={styles.statusMessage}>{error}</div>;
  }

  if (items.length === 0) {
    if (hasActiveFilters) {
      return (
        <div className={styles.statusMessage}>
          <p>Кейсов с выбранными параметрами не найдено</p>
          <p className={styles.resetHint}>Попробуйте изменить фильтры</p>
        </div>
      );
    }
    return (
      <div className={styles.statusMessage}>
        <p>Кейсы пока не добавлены</p>
      </div>
    );
  }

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
    <CaseLineMarquee items={item.serviceLineItems} />
    <div className={classNames(styles.title, "text-body")}>{item.title}</div>
  </Link>
);

const CaseCardPreview = ({ item }: { item: CaseCard }) => (
  <div
    className={classNames(
      styles.preview,
      item.size === "small" ? styles.previewSmall : styles.previewLarge,
      item.shorterPreview &&
      (item.size === "small" ? styles.previewSmallShorter : styles.previewLargeShorter)
    )}
  >
    <Image src={item.imageSrc} alt={item.title} fill className={styles.previewImage} unoptimized />
    <div className={styles.badgeRow}>
      <CaseCardBadge icon={item.badgeIcon} text={item.badge} />
      {item.hasPodcast && (
        <MediaBadge label="Есть подкаст" ariaLabel="У кейса есть подкаст">
          <MicrophoneIcon className={styles.iconMicrophone} />
        </MediaBadge>
      )}
      {item.hasVideo && (
        <MediaBadge label="Есть видео" ariaLabel="У кейса есть видео">
          <CameraIcon className={styles.iconCamera} />
        </MediaBadge>
      )}
    </div>
  </div>
);

const CaseCardBadge = ({ icon, text }: { icon: string | null; text: string }) => (
  <div className={styles.badge}>
    {icon && <img src={icon} alt="" className={styles.badgeIcon} />}
    <span className={styles.badgeText}>{text}</span>
  </div>
);

interface MediaBadgeProps {
  label: string;
  ariaLabel: string;
  children: React.ReactNode;
}

const MediaBadge = ({ label, ariaLabel, children }: MediaBadgeProps) => (
  <div className={styles.mediaBadge} aria-label={ariaLabel} tabIndex={0}>
    <span className={styles.mediaIconBox} aria-hidden="true">
      {children}
    </span>
    <span className={styles.mediaLabel}>{label}</span>
  </div>
);