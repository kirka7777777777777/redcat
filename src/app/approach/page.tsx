"use client";
import { Header } from "@/widgets/header/Header";
import { Footer } from "@/widgets/footer";
import { HeritageGrid } from "@/widgets/heritage-grid/HeritageGrid";
import { WorkStages } from "@/widgets/work-stages/WorkStages";
import { WorkflowBlock } from "@/widgets/workflow-block/WorkflowBlock";
import { DiscussForm } from "@/widgets/discuss-form/DiscussForm";
import { ApproachText } from "@/widgets/approach-text/ApproachText";
import { FAQBlock } from "@/widgets/faq/FAQBlock";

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
        <div id="discuss-form" style={{ scrollMarginTop: "120px" }}>
          <DiscussForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
