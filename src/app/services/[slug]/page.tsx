import { Header, Footer, DiscussForm, ServiceSidebar, ServiceLogo } from "@/widgets";
import { getServiceBySlug, getServices } from "@/shared/api";
import type { Service } from "@/shared/types/service";
import Link from "next/link";
import styles from "./page.module.scss";

export async function generateStaticParams() {
  try {
    const response = await getServices();
    return response.services.map((service) => ({ slug: service.slug }));
  } catch (error) {
    console.error("Failed to fetch services for static generation:", error);
    return [];
  }
}

async function getServiceData(slug: string): Promise<Service | null> {
  try {
    return await getServiceBySlug(slug);
  } catch (error) {
    console.error(`Failed to fetch service with slug ${slug}:`, error);
    return null;
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getServiceData(slug);

  if (!service) {
    return <ServiceNotFound />;
  }

  return (
    <>
      <Header />
      <main className={styles.servicePage}>
        <div className={styles.container}>
          <div className={styles.contentWrapper}>
            <ServiceSidebar />
            <MainContent service={service} />
          </div>

          <section className={styles.formSection}>
            <DiscussForm
              heading="Напишите нам. Даже если не знаете, с чего начать."
              submitButtonText="Обсудить ваш проект"
            />
          </section>

          <section className={styles.otherServices}>
            <h2 className={styles.sectionTitleCenter}>Другие услуги</h2>
            <div className={styles.servicesGrid} />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

const ServiceNotFound = () => (
  <>
    <Header />
    <main className={styles.servicePage}>
      <div className={styles.container}>
        <h1>Услуга не найдена</h1>
        <Link href="/services">← Вернуться к списку</Link>
      </div>
    </main>
    <Footer />
  </>
);

type MainContentProps = {
  service: Service;
};

const MainContent = ({ service }: MainContentProps) => (
  <div className={styles.mainContent}>
    <ServiceHeader name={service.name} metaTitle={service.meta_title} />
    <Section id="description" content={service.short_description} />
    <Section id="content" content={service.content} isHtml />
  </div>
);

type ServiceHeaderProps = {
  name: string;
  metaTitle: string;
};

const ServiceHeader = ({ name, metaTitle }: ServiceHeaderProps) => (
  <section className={styles.serviceHeader}>
    <div className={styles.headerTop}>
      <div>
        <h1 className={styles.serviceTitle}>{name}</h1>
        <div className={styles.tabs}>
          <button className={`${styles.tab} ${styles.active}`}>{metaTitle}</button>
        </div>
      </div>
      <ServiceLogo />
    </div>
  </section>
);

type SectionProps = {
  id: string;
  content: string;
  isHtml?: boolean;
};

const Section = ({ id, content, isHtml = false }: SectionProps) => (
  <section id={id} className={styles.section}>
    {isHtml ? (
      <div className={styles.serviceContent} dangerouslySetInnerHTML={{ __html: content }} />
    ) : (
      <p className={styles.sectionText}>{content}</p>
    )}
  </section>
);