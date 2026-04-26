"use client";

import { useEffect, useState } from "react";
import classNames from "classnames";
import styles from "./CasesFilter.module.scss";
import { getCasesFilters, type FilterTag, type FilterBusinessStatus } from "@/entities/cases";

interface CasesFilterProps {
  onFilterChange?: (filters: {
    tags?: number[];
    businessStatus?: number;
    sortBy?: "new" | null;
  }) => void;
}

export function CasesFilter({ onFilterChange }: CasesFilterProps) {
  const [filtersData, setFiltersData] = useState<{
    tags: FilterTag[];
    businessStatuses: FilterBusinessStatus[];
  } | null>(null);
  const [selectedTag, setSelectedTag] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<"new" | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const data = await getCasesFilters();
        setFiltersData({
          tags: data.tags,
          businessStatuses: data.business_statuses,
        });
      } catch (error) {
        console.error("Ошибка при загрузке фильтров:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFilters();
  }, []);

  const selectSort = (value: "new" | null) => {
    setSortBy(value);
    setIsOpen(false);
    onFilterChange?.({
      sortBy: value || undefined,
      tags: selectedTag ? [selectedTag] : undefined,
      businessStatus: selectedStatus || undefined,
    });
  };

  const selectStatus = (statusId: number | null) => {
    const newStatus = selectedStatus === statusId ? null : statusId;
    setSelectedStatus(newStatus);
    setIsOpen(false);
    onFilterChange?.({
      sortBy: sortBy || undefined,
      tags: selectedTag ? [selectedTag] : undefined,
      businessStatus: newStatus || undefined,
    });
  };

  const selectTag = (tagId: number | null) => {
    const newTag = selectedTag === tagId ? null : tagId;
    setSelectedTag(newTag);
    setIsOpen(false);
    onFilterChange?.({
      sortBy: sortBy || undefined,
      tags: newTag ? [newTag] : undefined,
      businessStatus: selectedStatus || undefined,
    });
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

  const hasActiveFilters = selectedTag !== null || selectedStatus !== null || sortBy !== null;

  // Формируем текст текущего фильтра
  const getCurrentFilterText = () => {
    if (sortBy === "new") return "Новые";
    if (selectedStatus) {
      const status = filtersData?.businessStatuses.find((s) => s.id === selectedStatus);
      if (status) return status.name;
    }
    if (selectedTag) {
      const tag = filtersData?.tags.find((t) => t.id === selectedTag);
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
                {/* Сортировка */}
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

                {/* Статусы */}
                {filtersData?.businessStatuses && filtersData.businessStatuses.length > 0 && (
                  <div className={styles.dropdownSection}>
                    <div className={styles.dropdownSectionTitle}>Статус</div>
                    {filtersData.businessStatuses.map((status) => (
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

                {/* Теги */}
                {filtersData?.tags && filtersData.tags.length > 0 && (
                  <div className={styles.dropdownSection}>
                    <div className={styles.dropdownSectionTitle}>Теги</div>
                    {filtersData.tags.map((tag) => (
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

                {/* Кнопка сброса */}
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
