import type { Metadata } from "next";
import { ContactFooterText } from "@/features";
import { getApproachPage } from "@/entities/approach";
import { getFAQs } from "@/entities/faq";
import {
  getStagesOfWork,
  mapStagesOfWorkForView,
} from "@/entities/stages-of-work";
import {
  Header,
  Footer,
  ApproachHeritageSection,
  WorkStages,
  WorkflowBlock,
  DiscussForm,
  ApproachText,
  FAQBlock,
  mapApproachPrinciplesToHeritageCards,
} from "@/widgets";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Подход - REDCAT",
  description: "Подход REDCAT к запуску и развитию цифровых продуктов.",
};

export default async function ApproachPage() {
  const [approach, stagesRaw, faqItems] = await Promise.all([
    getApproachPage(),
    getStagesOfWork(),
    getFAQs(),
  ]);
  const workStages = mapStagesOfWorkForView(stagesRaw);

  const heritageCards =
    approach?.principles && approach.principles.length > 0
      ? mapApproachPrinciplesToHeritageCards(approach.principles)
      : null;

  const quote = approach?.quote_block;

  return (
    <>
      <Header />
      <main className="page-container">
        <ApproachText heroHtml={approach?.hero_block ?? null} />
        <ApproachHeritageSection serverCards={heritageCards} />
        <ContactFooterText
          showButton={false}
          quoteImageUrl={quote?.image_url ?? null}
          quoteCaption={quote?.picture_text ?? null}
          quoteHtml={quote?.content ?? null}
        />
        <WorkStages stages={workStages} />
        <WorkflowBlock />
        <FAQBlock items={faqItems} />
        <div id="discuss-form" className={styles.discussAnchor}>
          <DiscussForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
