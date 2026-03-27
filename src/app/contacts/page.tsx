"use client";

import { Header, Footer, DiscussForm } from "@/widgets";
import { ContactText, ContactInfo, ContactQuestions, ContactFooterText } from "@/features";
import styles from "./page.module.scss";

export default function ContactsPage() {
  return (
    <>
      <Header isServicesPage={true} />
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
