import classNames from "classnames";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Header,
  Footer,
  DiscussForm,
  HeroImage,
  WorkStages,
  RunningLine,
  RunningLineCases,
  AutoWriteTextMain,
  CasesGrid,
  CasesSlider,
  StatsBlock,
  Advantages,
} from "@/widgets";
import { AboutCard } from "@/shared/ui";
import { ArrowRightIcon, LogoAnimation } from "@/shared/ui";
import {
  getStagesOfWork,
  mapStagesOfWorkForView,
} from "@/entities/stages-of-work";
import { getMainPage, splitHeroSubtitle } from "@/entities/main-page";
import { buildStorageUrl } from "@/shared/config";
import styles from "./page.module.scss";

const SITE_TITLE = "REDCAT - цифровые продукты";
const SITE_DESCRIPTION = "Создаем цифровые продукты, которые масштабируют и поддерживают бизнес.";

const DEFAULT_META: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
};

export async function generateMetadata(): Promise<Metadata> {
  const main = await getMainPage();
  if (!main) return DEFAULT_META;

  const title = main.meta_title?.trim();
  const description = main.meta_description?.trim();

  return {
    title: title || SITE_TITLE,
    description: description || SITE_DESCRIPTION,
  };
}

export default async function HomePage() {
  const [main, stagesRaw] = await Promise.all([
    getMainPage(),
    getStagesOfWork(),
  ]);
  const workStages = mapStagesOfWorkForView(stagesRaw);

  const hero =
    main?.hero_subtitle?.trim() ? splitHeroSubtitle(main.hero_subtitle) : null;

  const advantageItems =
    main?.advantages && main.advantages.length > 0
      ? main.advantages.map((a) => ({
          imageUrl: buildStorageUrl(a.image),
          title: a.title,
          content: a.content?.trim() ?? "",
        }))
      : undefined;

  const rawPhoto1 = main?.image_block_photo_1_url?.trim();
  const rawPhoto2 = main?.image_block_photo_2_url?.trim();
  const photo1 = rawPhoto1 ? buildStorageUrl(rawPhoto1) : undefined;
  const photo2 = rawPhoto2 ? buildStorageUrl(rawPhoto2) : undefined;

  return (
    <>
      <Header />
      <main className={classNames("page-container", styles.main)}>
        {}
        <section className={styles.heroLogo}>
          <div className={styles.heroLogoAnimation}>
            <LogoAnimation animate />
          </div>
        </section>

        <section className={styles.ctaBlock}>
          <h1 className={classNames(styles.ctaText, "heading-hero")}>
            Создаём цифровые продукты,
            <br />
            которые работают, когда мы уходим
          </h1>
          <Link href="/discuss" className={classNames(styles.ctaButton, "text-button")}>
            обсудить проект <ArrowRightIcon size={22} className={styles.ctaIcon} />
          </Link>
        </section>

        <section className={styles.runningSection}>
          <RunningLine />
          <AutoWriteTextMain
            staticText={hero?.staticPart ?? undefined}
            typewriterPhrases={
              hero === null ? undefined : hero.phrases.length > 0 ? hero.phrases : []
            }
          />
          <StatsBlock />
          <Advantages items={advantageItems} />
        </section>

        <CasesSlider />
        <CasesGrid limit={5} />

        {}
        <RunningLineCases />
        <WorkStages stages={workStages} />
        <HeroImage />

        <div id="discuss-form" className={styles.discussAnchor}>
          <DiscussForm />
        </div>

        <AboutCard
          photo1Url={photo1 || undefined}
          photo2Url={photo2 || undefined}
          caption={main?.image_block_caption}
        />
      </main>
      <Footer />
    </>
  );
}
