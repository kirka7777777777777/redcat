"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import classNames from "classnames";
import styles from "./CasesFilter.module.scss";
import { getCasesFilters } from "@/entities/cases";
import { useToast } from "@/shared/ui";
import { useCachedQuery } from "@/shared/lib/useCachedQuery";

interface CasesFilterProps {
  onFilterChange?: (filters: {
    tags?: number[];
    businessStatus?: number;
    sortBy?: "new" | null;
  }) => void;
}

export function CasesFilter({ onFilterChange }: CasesFilterProps) {
  const [selectedTag, setSelectedTag] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<"new" | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const isInitialMount = useRef(true);
  const toast = useToast();
  const hasShownError = useRef(false);

  // Используем кешированный запрос
  const { data: filtersData, loading, error } = useCachedQuery(
    "cases-filters",
    getCasesFilters,
    { ttl: 10 * 60 * 1000 } // 10 минут кеш
  );

  // Показываем ошибку только один раз
  useEffect(() => {
    if (error && !hasShownError.current) {
      hasShownError.current = true;
      toast.error("Не удалось загрузить фильтры");
    }
  }, [error, toast]);

  // Объединяем все фильтры в один объект
  const updateFilters = useCallback(() => {
    const filters: {
      tags?: number[];
      businessStatus?: number;
      sortBy?: "new" | null;
    } = {};

    if (selectedTag !== null) {
      filters.tags = [selectedTag];
    }
    if (selectedStatus !== null) {
      filters.businessStatus = selectedStatus;
    }
    if (sortBy !== null) {
      filters.sortBy = sortBy;
    }

    onFilterChange?.(filters);
  }, [selectedTag, selectedStatus, sortBy, onFilterChange]);

  // Отправляем фильтры при изменении любого параметра (кроме первого монтирования)
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    updateFilters();
  }, [selectedTag, selectedStatus, sortBy, updateFilters]);

  const selectSort = (value: "new" | null) => {
    setSortBy(prev => prev === value ? null : value);
    setIsOpen(false);
  };

  const selectStatus = (statusId: number) => {
    setSelectedStatus(prev => prev === statusId ? null : statusId);
    setIsOpen(false);
  };

  const selectTag = (tagId: number) => {
    setSelectedTag(prev => prev === tagId ? null : tagId);
    setIsOpen(false);
  };

  const clearFilters = () => {
    setSelectedTag(null);
    setSelectedStatus(null);
    setSortBy(null);
    setIsOpen(false);
    onFilterChange?.({});
  };

  if (loading) {
    return <div className={styles.loading}>Загрузка фильтров...</div>;
  }

  const tags = filtersData?.tags || [];
  const statuses = filtersData?.business_statuses || [];
  const hasActiveFilters = selectedTag !== null || selectedStatus !== null || sortBy !== null;

  const getCurrentFilterText = () => {
    if (sortBy === "new") return "Новые";
    if (selectedStatus !== null) {
      const status = statuses.find((s) => s.id === selectedStatus);
      if (status) return status.name;
    }
    if (selectedTag !== null) {
      const tag = tags.find((t) => t.id === selectedTag);
      if (tag) return tag.name;
    }
    return "Все кейсы";
  };

  return (
    <section className={styles.casesFilter}>
      <div className={styles.container}>
        <div className={styles.filterWrapper}>
          <span className={styles.filterLabel}>Фильтр:</span>

          <div className={styles.dropdown}>
            <button
              type="button"
              className={styles.dropdownButton}
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
            >
              {getCurrentFilterText()}
              <svg
                className={classNames(styles.dropdownIcon, { [styles.open]: isOpen })}
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M6 9L12 15L18 9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {isOpen && (
              <div className={styles.dropdownMenu}>
                <div className={styles.dropdownSection}>
                  <div className={styles.dropdownSectionTitle}>Сортировка</div>
                  <button
                    type="button"
                    className={classNames(styles.dropdownOption, {
                      [styles.active]: sortBy === null,
                    })}
                    onClick={() => selectSort(null)}
                  >
                    Все кейсы
                  </button>
                  <button
                    type="button"
                    className={classNames(styles.dropdownOption, {
                      [styles.active]: sortBy === "new",
                    })}
                    onClick={() => selectSort("new")}
                  >
                    Новые
                  </button>
                </div>

                {statuses.length > 0 && (
                  <div className={styles.dropdownSection}>
                    <div className={styles.dropdownSectionTitle}>Статус</div>
                    {statuses.map((status) => (
                      <button
                        key={status.id}
                        type="button"
                        className={classNames(styles.dropdownOption, {
                          [styles.active]: selectedStatus === status.id,
                        })}
                        onClick={() => selectStatus(status.id)}
                      >
                        {status.name}
                      </button>
                    ))}
                  </div>
                )}

                {tags.length > 0 && (
                  <div className={styles.dropdownSection}>
                    <div className={styles.dropdownSectionTitle}>Теги</div>
                    {tags.map((tag) => (
                      <button
                        key={tag.id}
                        type="button"
                        className={classNames(styles.dropdownOption, {
                          [styles.active]: selectedTag === tag.id,
                        })}
                        onClick={() => selectTag(tag.id)}
                      >
                        {tag.name}
                      </button>
                    ))}
                  </div>
                )}

                {hasActiveFilters && (
                  <>
                    <div className={styles.dropdownDivider} />
                    <button
                      type="button"
                      className={styles.clearFiltersButton}
                      onClick={clearFilters}
                    >
                      Сбросить фильтры
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}