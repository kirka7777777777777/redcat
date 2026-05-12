import type { ApproachPageData, ApproachPrinciple, ApproachQuoteBlock } from "./types";

function normalizeQuoteBlock(raw: unknown): ApproachQuoteBlock | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const q = raw as Record<string, unknown>;
  return {
    image_url: String(q.image_url ?? ""),
    picture_text: String(q.picture_text ?? ""),
    content: String(q.content ?? ""),
  };
}

export function normalizePrinciples(raw: unknown): ApproachPrinciple[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((p): p is Record<string, unknown> => p != null && typeof p === "object")
    .map((p) => ({
      title: String(p.title ?? ""),
      content: String(p.content ?? ""),
    }));
}

/** Разворачивает Laravel JSON:API `attributes` в плоский объект. */
function flattenApproachRecord(raw: Record<string, unknown>): Record<string, unknown> {
  const attrs = raw.attributes;
  if (attrs && typeof attrs === "object" && !Array.isArray(attrs)) {
    return { ...raw, ...(attrs as Record<string, unknown>) };
  }
  return raw;
}

export function normalizeApproachRow(raw: Record<string, unknown>): ApproachPageData {
  const flat = flattenApproachRecord(raw);
  const id = typeof flat.id === "number" ? flat.id : Number(flat.id);

  const qb = normalizeQuoteBlock(flat.quote_block);

  return {
    id: Number.isFinite(id) ? id : 0,
    hero_block: typeof flat.hero_block === "string" ? flat.hero_block : "",
    principles: normalizePrinciples(flat.principles ?? flat.Principles),
    quote_block: qb ?? undefined,
  };
}

/** Разбор тела ответа `GET /api/approaches` (сервер или браузер). */
export function parseApproachesApiJson(json: unknown): ApproachPageData | null {
  if (!json || typeof json !== "object") return null;

  const payload = json as { data?: unknown };
  const inner = payload.data;
  const rowRaw = Array.isArray(inner) ? inner[0] : inner;

  if (!rowRaw || typeof rowRaw !== "object" || Array.isArray(rowRaw)) {
    return null;
  }

  return normalizeApproachRow(rowRaw as Record<string, unknown>);
}
