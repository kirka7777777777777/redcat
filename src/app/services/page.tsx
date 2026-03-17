"use client";

import { Header, Footer, Advantages } from "@/widgets";
import { DiscussForm } from "@/widgets/discuss-form";
import { ServiceText } from "@/features";
import styles from "./page.module.scss";

export default function ServicesPage() {
  return (
    <>
      <Header isServicesPage={true} />
      <main className={styles.servicesMain}>
        <ServiceText />
        <Advantages />
        <DiscussForm
          heading="Напишите нам. Даже если не знаете, с чего начать."
          submitButtonText="Обсудить ваш проект"
        />
      </main>
      <Footer className={styles.footerNoPadding} />
    </>
  );
}
