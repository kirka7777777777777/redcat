// src/app/services/[slug]/page.tsx
import { Header, Footer } from "@/widgets";
import { DiscussForm } from "@/widgets/discuss-form";
import { ServiceSidebar } from "@/widgets/service-sidebar/ServiceSidebar";
import { ServiceLogo } from "@/widgets/service-logo/ServiceLogo";
import { getServiceBySlug, getServices } from "@/shared/api";
import type { Service } from "@/shared/types/service";
import Link from "next/link";
import styles from "./page.module.scss";

// Функция для генерации статических параметров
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
    const service = await getServiceBySlug(slug);
    return service;
  } catch (error) {
    console.error(`Failed to fetch service with slug ${slug}:`, error);
    return null;
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getServiceData(slug);

  if (!service) {
    return (
      <>
        <Header isServicesPage={true} />
        <main className={styles.servicePage}>
          <div className={styles.container}>
            <h1>Услуга не найдена</h1>
            <Link href="/services">← Вернуться к списку</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // Парсим HTML контент для отображения
  const renderContent = () => {
    return { __html: service.content };
  };

  return (
    <>
      <Header isServicesPage={true} />
      <main className={styles.servicePage}>
        <div className={styles.container}>
          {/* Левая панель + Основной контент */}
          <div className={styles.contentWrapper}>
            {/* Левая боковая панель */}
            <ServiceSidebar />

            {/* Основной контент */}
            <div className={styles.mainContent}>
              {/* Заголовок с логотипом */}
              <section className={styles.serviceHeader}>
                <div className={styles.headerTop}>
                  <div>
                    <h1 className={styles.serviceTitle}>{service.name}</h1>
                    <div className={styles.tabs}>
                      <button className={`${styles.tab} ${styles.active}`}>
                        {service.meta_title}
                      </button>
                    </div>
                  </div>
                  <ServiceLogo />
                </div>
              </section>

              {/* Краткое описание */}
              <section id="description" className={styles.section}>
                <p className={styles.sectionText}>{service.short_description}</p>
              </section>

              {/* Основной контент из бэкенда */}
              <section id="content" className={styles.section}>
                <div className={styles.serviceContent} dangerouslySetInnerHTML={renderContent()} />
              </section>
            </div>
          </div>

          {/* Форма */}
          <section className={styles.formSection}>
            <DiscussForm
              heading="Напишите нам. Даже если не знаете, с чего начать."
              submitButtonText="Обсудить ваш проект"
            />
          </section>

          {/* Другие услуги */}
          <section className={styles.otherServices}>
            <h2 className={styles.sectionTitleCenter}>Другие услуги</h2>
            <div className={styles.servicesGrid}>
              {/* Здесь можно добавить загрузку других услуг */}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
