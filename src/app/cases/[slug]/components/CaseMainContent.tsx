import { getVideoEmbedUrl } from "@/entities/cases";
import type { Case } from "@/entities/cases";
import { CaseContentSections } from "./CaseContentSections";
import { PodcastPlayer, type PodcastSpeaker } from "./PodcastPlayer";
import styles from "../CaseDetail.module.scss";

type CaseMainContentProps = {
  data: Case;
  showVideo: boolean;
  showPodcast: boolean;
  podcastUrl: string | null;
  podcastSpeakers: PodcastSpeaker[];
};

export function CaseMainContent({
  data,
  showVideo,
  showPodcast,
  podcastUrl,
  podcastSpeakers,
}: CaseMainContentProps) {
  return (
    <div className={styles.mainContent}>
      {showPodcast && podcastUrl && (
        <section className={styles.podcastSection}>
          <h2 className={styles.sectionTitle}>Коротко о главном</h2>
          <PodcastPlayer url={podcastUrl} speakers={podcastSpeakers} />
        </section>
      )}

      {showVideo && data.videoUrl && (
        <section className={styles.videoSection}>
          <h2 className={styles.sectionTitle}>
            Как платформа решает проблемы в реальных условиях? Демонстрация работы
          </h2>
          <div className={styles.videoContainer}>
            <iframe
              src={getVideoEmbedUrl(data.videoUrl)}
              title="Видео кейса"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className={styles.videoFrame}
            />
          </div>
        </section>
      )}

      <div className={styles.caseContent}>
        <CaseContentSections
          sections={data.sections}
          content={data.content}
          contentBlocks={data.contentBlocks}
        />
      </div>
    </div>
  );
}
