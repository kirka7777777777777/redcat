import { Header, Footer } from "@/widgets";
import type { Metadata } from "next";
import { DiscussForm } from "@/widgets/discuss-form";
import { ServiceText } from "@/features";
import { ServicesGrid } from "@/widgets/services-grid/ServicesGrid";
import { getServices } from "@/shared/api";
import type { Service } from "@/shared/types/service";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Услуги - REDCAT",
  description: "Услуги REDCAT по разработке, дизайну и запуску цифровых продуктов.",
};

export default async function ServicesPage() {
  let services: Service[] = [];

  try {
    const response = await getServices();
    services = response.services;
  } catch (error) {
    console.error("Failed to fetch services:", error);
  }

  return (
    <>
      <Header />
      <main className={styles.servicesMain}>
        <ServiceText />
        <ServicesGrid services={services} />

        <DiscussForm
          heading="Напишите нам. Даже если не знаете, с чего начать."
          submitButtonText="Обсудить ваш проект"
        />
      </main>
      <Footer className={styles.footerNoPadding} />
    </>
  );
}
