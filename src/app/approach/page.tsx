import type { Metadata } from "next";
import { Header } from "@/widgets/header/Header";
import { Footer } from "@/widgets/footer";
import { HeritageGrid } from "@/widgets/heritage-grid/HeritageGrid";
import { WorkStages } from "@/widgets/work-stages/WorkStages";
import { WorkflowBlock } from "@/widgets/workflow-block/WorkflowBlock";
import { DiscussForm } from "@/widgets/discuss-form/DiscussForm";
import { ApproachText } from "@/widgets/approach-text/ApproachText";
import { FAQBlock } from "@/widgets/faq/FAQBlock";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Подход - REDCAT",
  description: "Подход REDCAT к запуску и развитию цифровых продуктов.",
};

export default function ApproachPage() {
  return (
    <>
      <Header />
      <main className="page-container">
        <ApproachText />
        <HeritageGrid />
        <WorkStages />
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
