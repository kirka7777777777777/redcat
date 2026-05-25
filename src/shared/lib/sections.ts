export interface ContentSection {
  id: number;
  name: string;
  readingTime: number;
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
    readingTime: section.reading_time,
  }));
}

export function formatReadingTime(minutes: number): string {
  return `Читать: ${minutes} мин.`;
}

export function getSectionAnchorId(sectionId: number): string {
  return `section-${sectionId}`;
}

export interface SectionNavItem {
  id: string;
  label: string;
  time: string;
}

export function toSectionNavItems(sections: ContentSection[]): SectionNavItem[] {
  return sections.map((section) => ({
    id: getSectionAnchorId(section.id),
    label: section.name.toUpperCase(),
    time: formatReadingTime(section.readingTime),
  }));
}
