/**
 * Первое предложение (до первой точки с пробелом после неё) — статический текст.
 * Остаток строки — фраза для эффекта печати/удаления.
 */
export function splitHeroSubtitle(text: string): {
  staticPart: string;
  phrases: readonly string[];
} {
  const trimmed = text.trim();
  if (!trimmed) {
    return { staticPart: "", phrases: [] };
  }

  const match = trimmed.match(/^(.+?\.\s+)(.+)$/s);
  if (!match) {
    const endsWithDot = trimmed.endsWith(".");
    return {
      staticPart: endsWithDot ? `${trimmed} ` : `${trimmed}. `,
      phrases: [],
    };
  }

  const [, first, rest] = match;
  const phrase = rest.trim();
  return {
    staticPart: first,
    phrases: phrase ? ([phrase] as const) : [],
  };
}
