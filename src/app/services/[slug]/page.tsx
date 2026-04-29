import { Header, Footer, DiscussForm, ServiceSidebar, ServiceLogo } from "@/widgets";
import { getServiceBySlug, getServices, type Service } from "@/entities/service";
import Link from "next/link";
import styles from "./page.module.scss";
import { BottomNav } from "./BottomNav";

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

          <BottomNav />
          <div className={styles.bottomNavSpacer} />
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

const extractSectionFromContent = (content: string, sectionName: string): string => {
  const patterns = [
    new RegExp(`(?:^|<p>|<br>)\\s*${sectionName}\\s*(?:<br>|</p>|\\n)`, 'i'),
    new RegExp(`<h[23][^>]*>${sectionName}[^<]*</h[23]>`, 'i'),
  ];
  
  let matchStart = -1;
  for (const pattern of patterns) {
    const match = content.match(pattern);
    if (match) {
      matchStart = match.index! + match[0].length;
      break;
    }
  }
  
  if (matchStart === -1) return '';
  
  const nextSectionPattern = /(?:Принципы|Подход|Процесс\s*работы)/i;
  const remaining = content.slice(matchStart);
  const nextMatch = remaining.match(nextSectionPattern);
  
  let sectionContent = nextMatch ? remaining.slice(0, nextMatch.index) : remaining;
  
  sectionContent = sectionContent.trim();
  
  return sectionContent;
};

const SafeHTML = ({ html, className }: { html: string; className?: string }) => {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};

const MainContent = ({ service }: MainContentProps) => {
  const principlesContent = extractSectionFromContent(service.content, 'Принципы');
  const approachContent = extractSectionFromContent(service.content, 'Подход');
  const processContent = extractSectionFromContent(service.content, 'Процесс работы');

  return (
    <div className={styles.mainContent}>
      <ServiceHeader name={service.name} metaTitle={service.meta_title} />
      
      <section id="description" className={styles.section}>
        <p className={styles.sectionText}>{service.short_description}</p>
      </section>
      
      <section id="principles" className={styles.section}>
        <h2 className={styles.sectionTitle}>ПРИНЦИПЫ</h2>
        {principlesContent ? (
          <div className={styles.serviceContent} dangerouslySetInnerHTML={{ __html: principlesContent }} />
        ) : (
          <p className={styles.sectionText}>Контент не найден</p>
        )}
      </section>
      
      <section id="approach" className={styles.section}>
        <h2 className={styles.sectionTitle}>ПОДХОД</h2>
        {approachContent ? (
          <div className={styles.serviceContent} dangerouslySetInnerHTML={{ __html: approachContent }} />
        ) : (
          <p className={styles.sectionText}>Контент не найден</p>
        )}
      </section>
      
      <section id="process" className={styles.section}>
        <h2 className={styles.sectionTitle}>ПРОЦЕСС РАБОТЫ</h2>
        {processContent ? (
          <div className={styles.serviceContent} dangerouslySetInnerHTML={{ __html: processContent }} />
        ) : (
          <p className={styles.sectionText}>Контент не найден</p>
        )}
      </section>
    </div>
  );
};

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