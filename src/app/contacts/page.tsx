
import { Header, Footer, DiscussForm } from "@/widgets";
import type { Metadata } from "next";
import { ContactText, ContactInfo, ContactQuestions, ContactFooterText } from "@/features";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Контакты - REDCAT",
  description: "Свяжитесь с командой REDCAT и обсудите ваш проект.",
};

export default function ContactsPage() {
  return (
    <>
      <Header />
      <main className={styles.contactsMain}>
        <ContactText />
        <ContactInfo />
        <ContactQuestions />
        <DiscussForm
          heading="Первый шаг — за вами"
          subheading="Второй — за нами. Ответим в течение 24 часов."
        />
        <ContactFooterText />
      </main>
      <Footer className={styles.footerNoPadding} />
    </>
  );
}