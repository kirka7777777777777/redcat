export interface ContentSection {
  id: number;
  name: string;
  readingTime: number;
  /** When set, used as DOM id for anchors (e.g. CMS content block slug). */
  anchorId?: string;
}

export interface ApiContentSection {
  id: number;
  name: string;
  reading_time: number;
}

export function normalizeContentSections(
  sections: ApiContentSection[] | undefined | null
): ContentSection[] {
  if (!sections?.length) return [];

  return sections.map((section) => ({
    id: section.id,
    name: section.name,
    readingTime: Math.max(1, Number(section.reading_time) || 1),
  }));
}

export function formatReadingTime(minutes: number): string {
  return `Читать: ${minutes} мин.`;
}

export function getSectionAnchorId(sectionId: number, anchorId?: string): string {
  return anchorId ?? `section-${sectionId}`;
}

const WORDS_PER_MINUTE = 200;

export function estimateReadingTimeMinutes(html: string): number {
  const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const words = text ? text.split(" ").length : 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export interface SectionNavItem {
  id: string;
  label: string;
  time: string;
}

export function toSectionNavItems(sections: ContentSection[]): SectionNavItem[] {
  return sections.map((section) => ({
    id: getSectionAnchorId(section.id, section.anchorId),
    label: section.name.toUpperCase(),
    time: formatReadingTime(section.readingTime),
  }));
}
