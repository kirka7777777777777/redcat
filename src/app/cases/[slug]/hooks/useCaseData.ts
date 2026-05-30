"use client";

import { useEffect, useState } from "react";
import { getCaseBySlug } from "@/entities/cases";
import type { Case } from "@/entities/cases";

export function useCaseData(slug: string | undefined) {
  const [data, setData] = useState<Case | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setError("Некорректный slug");
      return;
    }

    let cancelled = false;

    const fetchCase = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await getCaseBySlug(slug);
        if (cancelled) return;

        if (!result) {
          setError("Кейс не найден");
          setData(null);
          return;
        }

        setData(result);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Ошибка загрузки");
        setData(null);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchCase();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  return { data, loading, error };
}
