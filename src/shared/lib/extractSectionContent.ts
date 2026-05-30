export interface SectionExtractionTarget {
  id: number;
  name: string;
}

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function extractByDivId(
  content: string,
  sectionId: number,
  nextSections: SectionExtractionTarget[]
): string {
  const idPrefix = String(sectionId);
  const openPattern = new RegExp(
    `<div[^>]*\\sid=["'](${escapeRegExp(idPrefix)}[^"']*)["'][^>]*>`,
    "i"
  );
  const openMatch = content.match(openPattern);
  if (!openMatch || openMatch.index === undefined) return "";

  const start = openMatch.index;
  const searchFrom = start + openMatch[0].length;
  let end = content.length;

  for (const next of nextSections) {
    const nextIdPattern = new RegExp(
      `<div[^>]*\\sid=["']${escapeRegExp(String(next.id))}[^"']*["']`,
      "i"
    );
    const nextMatch = content.slice(searchFrom).match(nextIdPattern);
    if (nextMatch?.index !== undefined) {
      end = Math.min(end, searchFrom + nextMatch.index);
    }

    const nextNamePattern = new RegExp(
      `<h[23][^>]*>\\s*${escapeRegExp(next.name)}[^<]*</h[23]>`,
      "i"
    );
    const nextNameMatch = content.slice(searchFrom).match(nextNamePattern);
    if (nextNameMatch?.index !== undefined) {
      end = Math.min(end, searchFrom + nextNameMatch.index);
    }
  }

  return content.slice(start, end).trim();
}

function extractBySectionName(
  content: string,
  sectionName: string,
  nextSectionNames: string[]
): string {
  const patterns = [
    new RegExp(`(?:^|<p>|<br>)\\s*${escapeRegExp(sectionName)}\\s*(?:<br>|</p>|\\n)`, "i"),
    new RegExp(`<h[23][^>]*>\\s*${escapeRegExp(sectionName)}[^<]*</h[23]>`, "i"),
  ];

  let matchStart = -1;
  for (const pattern of patterns) {
    const match = content.match(pattern);
    if (match?.index !== undefined) {
      matchStart = match.index + match[0].length;
      break;
    }
  }

  if (matchStart === -1) return "";

  const remaining = content.slice(matchStart);
  if (nextSectionNames.length === 0) {
    return remaining.trim();
  }

  const nextSectionPattern = new RegExp(
    nextSectionNames.map((name) => escapeRegExp(name)).join("|"),
    "i"
  );
  const nextMatch = remaining.match(nextSectionPattern);
  const sectionContent = nextMatch ? remaining.slice(0, nextMatch.index) : remaining;

  return sectionContent.trim();
}

/**
 * Extracts HTML fragment for a CMS section from full case/service content.
 */
export function extractSectionFromHtml(
  content: string,
  section: SectionExtractionTarget,
  nextSections: SectionExtractionTarget[]
): string {
  const byDivId = extractByDivId(content, section.id, nextSections);
  if (byDivId) return byDivId;

  const byName = extractBySectionName(
    content,
    section.name,
    nextSections.map((item) => item.name)
  );
  if (byName) return byName;

  if (nextSections.length === 0) {
    return content.trim();
  }

  return "";
}
