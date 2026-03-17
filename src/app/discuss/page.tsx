"use client";

import { Header } from "@/widgets/header/Header";
import { Footer } from "@/widgets/footer";
import { DiscussForm } from "@/widgets/discuss-form";
import styles from "./page.module.scss";

export default function DiscussPage() {
  return (
    <>
      <Header isDiscussPage={true} />
      <main className={styles.discussMain}>
        <DiscussForm />
      </main>
      <Footer className={styles.footerNoPadding} />
    </>
  );
}
