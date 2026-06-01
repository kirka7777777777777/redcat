"use client";

import { useState } from "react";
import { Header, Footer, CasesGrid, DiscussForm } from "@/widgets";
import { CasesText } from "@/features/cases-text";
import { CasesFilter } from "@/features/cases-filter";
import styles from "./page.module.scss";

export default function CasesPage() {
  const [filters, setFilters] = useState<{
    tags?: number[];
    businessStatus?: number;
    sortBy?: "new" | null;
  }>({});

  return (
    <>
      <Header />
      <main className={styles.casesMain}>
        <CasesText />
        <CasesFilter onFilterChange={setFilters} />
        <CasesGrid filters={filters} /> {/* ← Убедитесь, что filters передается */}
        <div id="discuss-form" className={styles.discussAnchor}>
          <DiscussForm />
        </div>
      </main>
      <Footer className={styles.footerNoPadding} />
    </>
  );
}