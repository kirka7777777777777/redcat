import { Header } from "@/widgets/header/Header";
import type { Metadata } from "next";
import { Footer } from "@/widgets/footer";
import { DiscussForm } from "@/widgets/discuss-form";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Обсудить проект - REDCAT",
  description: "Оставьте заявку и обсудите ваш проект с командой REDCAT.",
};

export default function DiscussPage() {
  return (
    <>
      <Header />
      <main className={styles.discussMain}>
        <DiscussForm />
      </main>
      <Footer className={styles.footerNoPadding} />
    </>
  );
}
