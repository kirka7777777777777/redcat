import type { Metadata } from "next";
import { ContactFooterText } from "@/features";
import {
  getStagesOfWork,
  mapStagesOfWorkForView,
} from "@/entities/stages-of-work";
import {
  Header,
  Footer,
  HeritageGrid,
  WorkStages,
  WorkflowBlock,
  DiscussForm,
  ApproachText,
  FAQBlock,
} from "@/widgets";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Подход - REDCAT",
  description: "Подход REDCAT к запуску и развитию цифровых продуктов.",
};

export default async function ApproachPage() {
  const workStages = mapStagesOfWorkForView(await getStagesOfWork());

  return (
    <>
      <Header />
      <main className="page-container">
        <ApproachText />
        <HeritageGrid />
        <ContactFooterText showButton={false} />
        <WorkStages stages={workStages} />
        <WorkflowBlock />
        <FAQBlock />
        <div id="discuss-form" className={styles.discussAnchor}>
          <DiscussForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
