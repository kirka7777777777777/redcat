"use client";
import { Header } from "@/widgets/header/Header";
import { Footer } from "@/widgets/footer";
import { AutoWriteTextMain } from "@/widgets/auto-write-text-main/AutoWriteTextMain";
import { CasesSlider } from "@/widgets/cases-slider/CasesSlider";
import { CasesGrid } from "@/widgets/cases-grid/CasesGrid";
import { DiscussForm } from "@/widgets/discuss-form/DiscussForm";

export default function CasesPage() {
  return (
    <>
      <Header />
      <main className="page-container">
        {/* Можно добавить заголовок страницы, если нужно */}

        <AutoWriteTextMain />
        <CasesSlider />
        <CasesGrid />

        <div id="discuss-form" style={{ scrollMarginTop: "120px" }}>
          <DiscussForm />
        </div>
      </main>
      <Footer />
    </>
  );
}