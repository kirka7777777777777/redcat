"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  getCasePodcastSpeakers,
  getCasePodcastUrl,
  hasMediaLink,
} from "@/entities/cases";
import { toSectionNavItems, useSectionScrollSpy } from "@/shared/lib";
import { DiscussForm, Footer, Header } from "@/widgets";
import { BottomNav } from "./BottomNav";
import { CaseHeader } from "./components/CaseHeader";
import { CaseMainContent } from "./components/CaseMainContent";
import { CaseSidebar } from "./components/CaseSidebar";
import { useCaseData } from "./hooks/useCaseData";
import styles from "./CaseDetail.module.scss";

export default function CaseClient() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params.slug === "string" ? params.slug : params.slug?.[0];
  const { data, loading, error } = useCaseData(slug);

  const sectionNavItems = useMemo(
    () => (data ? toSectionNavItems(data.sections) : []),
    [data]
  );
  const sectionIds = useMemo(() => sectionNavItems.map((item) => item.id), [sectionNavItems]);
  const activeSectionId = useSectionScrollSpy(sectionIds);

  if (loading) {
    return (
      <>
        <Header />
        <main className={styles.container}>
          <Link href="/cases" className={styles.back}>
            ← НАЗАД
          </Link>
          <div className={styles.loader}>Загрузка...</div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !data) {
    return (
      <>
        <Header />
        <main className={styles.container}>
          <Link href="/cases" className={styles.back}>
            ← НАЗАД
          </Link>
          <div className={styles.error}>{error || "Кейс не найден"}</div>
        </main>
        <Footer />
      </>
    );
  }

  const podcastUrl = getCasePodcastUrl(data);
  const showPodcast = hasMediaLink(podcastUrl);
  const showVideo = hasMediaLink(data.videoUrl);
  const podcastSpeakers = getCasePodcastSpeakers(data);

  return (
    <>
      <Header />

      <main className={styles.casePage}>
        <CaseHeader data={data} />

        <div className={styles.contentWrapper}>
          <div className={styles.contentInner}>
            <CaseSidebar sectionNavItems={sectionNavItems} activeSectionId={activeSectionId} />
            <CaseMainContent
              data={data}
              showVideo={showVideo}
              showPodcast={showPodcast}
              podcastUrl={podcastUrl}
              podcastSpeakers={podcastSpeakers}
            />
          </div>
        </div>

        <DiscussForm />
        <BottomNav sections={data.sections} />
        <div className={styles.bottomNavSpacer} />
      </main>

      <Footer />
    </>
  );
}
