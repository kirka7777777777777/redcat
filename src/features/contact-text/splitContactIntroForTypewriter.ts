function decodeHtmlEntities(html: string): string {
  const named: Record<string, string> = {
    "&nbsp;": " ",
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&mdash;": "—",
    "&ndash;": "–",
    "&laquo;": "«",
    "&raquo;": "»",
  };

  let s = html;
  for (const [entity, char] of Object.entries(named)) {
    s = s.split(entity).join(char);
  }

  s = s.replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
  s = s.replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
    String.fromCharCode(parseInt(hex, 16))
  );

  return s;
}

/** Убирает теги и схлопывает пробелы — для разбиения intro из CMS. */
export function splitContactIntroForTypewriter(html: string): { first: string; rest: string } {
  const withoutTags = html.replace(/<[^>]+>/g, " ");
  const plain = decodeHtmlEntities(withoutTags).replace(/\s+/g, " ").trim();

  const dotIdx = plain.indexOf(".");
  if (dotIdx === -1) {
    return { first: plain, rest: "" };
  }

  return {
    first: plain.slice(0, dotIdx + 1).trim(),
    rest: plain.slice(dotIdx + 1).trim(),
  };
}
