import { extractSectionFromHtml, getSectionAnchorId } from "@/shared/lib";
import { SafeHtml } from "@/shared/ui";
import type { Case } from "@/entities/cases";
import type { CaseSection } from "@/entities/cases/types";
import styles from "../CaseDetail.module.scss";

type CaseContentSectionsProps = {
  sections: CaseSection[];
  content: string | null;
  contentBlocks: Case["contentBlocks"];
};

export function CaseContentSections({
  sections,
  content,
  contentBlocks,
}: CaseContentSectionsProps) {
  if (contentBlocks.length > 0) {
    return (
      <>
        {contentBlocks.map((block, index) => {
          const section = sections[index];
          const sectionId = getSectionAnchorId(
            section?.id ?? index + 1,
            section?.anchorId ?? block.slug
          );

          return (
            <section key={block.slug} id={sectionId} className={styles.contentSection}>
              {block.title && <h2 className={styles.contentSectionTitle}>{block.title}</h2>}
              {block.rawContent && (
                <SafeHtml html={block.rawContent} className={styles.richContent} />
              )}
            </section>
          );
        })}
      </>
    );
  }

  if (sections.length > 0 && content) {
    return (
      <>
        {sections.map((section, index) => {
          const nextSections = sections.slice(index + 1);
          const sectionHtml = extractSectionFromHtml(content, section, nextSections);
          const sectionId = getSectionAnchorId(section.id, section.anchorId);

          return (
            <section key={section.id} id={sectionId} className={styles.contentSection}>
              <h2 className={styles.contentSectionTitle}>{section.name}</h2>
              {sectionHtml ? (
                <SafeHtml html={sectionHtml} className={styles.richContent} />
              ) : (
                <p className={styles.contentSectionEmpty}>Контент не найден</p>
              )}
            </section>
          );
        })}
      </>
    );
  }

  if (content) {
    return <SafeHtml html={content} className={styles.richContent} />;
  }

  return null;
}
