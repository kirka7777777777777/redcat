"use client";

import { useEffect, useState } from "react";
import { env } from "@/shared/config/env";
import { parseApproachesApiJson } from "@/entities/approach";
import { HeritageGrid } from "./HeritageGrid";
import { mapApproachPrinciplesToHeritageCards } from "./mapApproachPrinciples";
import type { HeritageCardData } from "./types";

function approachFetchUrls(): string[] {
  const host = env.apiUrl.replace(/\/$/, "");
  const urls: string[] = ["/api/approaches"];
  if (host) {
    urls.push(`${host}/api/approaches`);
  }
  return urls;
}

async function loadHeritageCardsFromApi(): Promise<HeritageCardData[] | null> {
  for (const url of approachFetchUrls()) {
    try {
      const res = await fetch(url, { headers: { accept: "application/json" } });
      if (!res.ok) continue;
      const json: unknown = await res.json();
      const doc = parseApproachesApiJson(json);
      const principles = doc?.principles;
      if (principles?.length) {
        return mapApproachPrinciplesToHeritageCards(principles);
      }
    } catch {
      /* пробуем следующий URL */
    }
  }
  return null;
}

export interface ApproachHeritageSectionProps {
  /** Уже смаппированные карточки с сервера (если удалось загрузить в RSC). */
  serverCards: HeritageCardData[] | null;
}

/**
 * Сетка принципов: данные с сервера, иначе повторный запрос в браузере (обходит пустой RSC / static export без API при сборке).
 */
export function ApproachHeritageSection({ serverCards }: ApproachHeritageSectionProps) {
  const [cards, setCards] = useState<HeritageCardData[] | null>(() =>
    serverCards?.length ? serverCards : null
  );

  useEffect(() => {
    if (serverCards?.length) {
      setCards(serverCards);
    }
  }, [serverCards]);

  useEffect(() => {
    if (cards?.length) return undefined;

    let cancelled = false;
    loadHeritageCardsFromApi().then((next) => {
      if (!cancelled && next?.length) {
        setCards(next);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [cards]);

  return <HeritageGrid cards={cards} />;
}
