import { Header, Footer, DiscussForm, ServiceSidebar, ServiceLogo } from "@/widgets";
import { getServiceBySlug, getServices, type Service } from "@/entities/service";
import { OtherServices } from "@/widgets/other-services/OtherServices";
import Link from "next/link";
import styles from "./page.module.scss";
import { BottomNav } from "./BottomNav";
import { getSectionAnchorId, normalizeContentSections } from "@/shared/lib";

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

  let allServices: Service[] = [];
  try {
    const response = await getServices();
    allServices = response.services;
  } catch (error) {
    console.error("Failed to fetch services:", error);
  }

  if (!service) {
    return <ServiceNotFound />;
  }

  const sections = normalizeContentSections(service.sections);

  return (
    <>
      <Header />
      <main className={styles.servicePage}>
        <div className={styles.container}>
          <div className={styles.contentWrapper}>
            <ServiceSidebar sections={sections} />
            <MainContent service={service} sections={sections} />
          </div>

          <section className={styles.formSection}>
            <div className={styles.servicePageForm}>
              <DiscussForm
                heading="Напишите нам. Даже если не знаете, с чего начать."
                submitButtonText="Обсудить ваш проект"
              />
            </div>
          </section>

          <OtherServices services={allServices} currentSlug={slug} />

          <BottomNav sections={sections} />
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
  sections: ReturnType<typeof normalizeContentSections>;
};

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const extractSectionFromContent = (
  content: string,
  sectionName: string,
  nextSectionNames: string[]
): string => {
  const patterns = [
    new RegExp(`(?:^|<p>|<br>)\\s*${escapeRegExp(sectionName)}\\s*(?:<br>|</p>|\\n)`, "i"),
    new RegExp(`<h[23][^>]*>${escapeRegExp(sectionName)}[^<]*</h[23]>`, "i"),
  ];

  let matchStart = -1;
  for (const pattern of patterns) {
    const match = content.match(pattern);
    if (match) {
      matchStart = match.index! + match[0].length;
      break;
    }
  }

  if (matchStart === -1) return "";

  const remaining = content.slice(matchStart);
  if (nextSectionNames.length === 0) {
    return remaining.trim();
  }

  const nextSectionPattern = new RegExp(
    nextSectionNames.map((name) => escapeRegExp(name)).join("|"),
    "i"
  );
  const nextMatch = remaining.match(nextSectionPattern);
  const sectionContent = nextMatch ? remaining.slice(0, nextMatch.index) : remaining;

  return sectionContent.trim();
};

const SafeHTML = ({ html, className }: { html: string; className?: string }) => {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};

const MainContent = ({ service, sections }: MainContentProps) => {
  const hasSections = sections.length > 0;

  return (
    <div className={styles.mainContent}>
      <ServiceHeader name={service.name} metaTitle={service.meta_title} />

      {service.short_description && (
        <section id="description" className={styles.section}>
          <p className={styles.sectionText}>{service.short_description}</p>
        </section>
      )}

      {hasSections ? (
        sections.map((section, index) => {
          const nextSectionNames = sections.slice(index + 1).map((item) => item.name);
          const sectionContent = extractSectionFromContent(
            service.content,
            section.name,
            nextSectionNames
          );

          return (
            <section
              key={section.id}
              id={getSectionAnchorId(section.id)}
              className={styles.section}
            >
              <h2 className={styles.sectionTitle}>{section.name}</h2>
              {sectionContent ? (
                <SafeHTML html={sectionContent} className={styles.serviceContent} />
              ) : (
                <p className={styles.sectionText}>Контент не найден</p>
              )}
            </section>
          );
        })
      ) : (
        service.content && (
          <section className={styles.section}>
            <SafeHTML html={service.content} className={styles.serviceContent} />
          </section>
        )
      )}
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
