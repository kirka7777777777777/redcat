"use client";
import { useState } from "react";
import { Header } from "@/widgets/header/Header";
import { Footer } from "@/widgets/footer";
import { CasesText } from "@/features/cases-text";
import { CasesFilter } from "@/features/cases-filter";
import { CasesGrid } from "@/widgets/cases-grid/CasesGrid";
import { DiscussForm } from "@/widgets/discuss-form/DiscussForm";
import styles from "./page.module.scss";

export default function CasesPage() {
  const [filters, setFilters] = useState<{
    tags?: number[];
    businessStatus?: number;
    sortBy?: "new" | null;
  }>({});

  return (
    <>
      <Header isCasesPage={true} />
      <main className={styles.casesMain}>
        <CasesText />
        <CasesFilter onFilterChange={setFilters} />
        <CasesGrid filters={filters} />

        <div id="discuss-form" style={{ scrollMarginTop: "120px" }}>
          <DiscussForm />
        </div>
      </main>
      <Footer className={styles.footerNoPadding} />
    </>
  );
}
