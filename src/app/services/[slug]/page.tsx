// src/app/services/[slug]/page.tsx
import { Header, Footer } from "@/widgets";
import { DiscussForm } from "@/widgets/discuss-form";
import { ServiceSidebar } from "@/widgets/service-sidebar/ServiceSidebar";
import { ServiceLogo } from "@/widgets/service-logo/ServiceLogo";
import { ArrowRightIcon } from "@/shared/ui";
import Link from "next/link";
import styles from "./page.module.scss";

interface ServiceData {
  id: string;
  slug: string;
  title: string;
  tabs: string[];
  principles: { title: string; text: string };
  approach: { title: string; introText: string; points: string[]; conclusion: string };
  process: { title: string; introText: string; features: string[] };
  images?: { principles?: string[]; process?: string };
}

const MOCK_SERVICES: Record<string, ServiceData> = {
  razrabotka: {
    id: "1",
    slug: "razrabotka",
    title: "Разработка",
    tabs: ["РАЗРАБОТКА", "СЛОЖНЫЕ СИСТЕМЫ"],
    principles: {
      title: "Принципы",
      text: "В современных испытательных, производственных, медицинских и научно-исследовательских лабораториях парк оборудования — это ключевой актив, от которого напрямую зависит точность результатов, соблюдение нормативов (ГОСТ ISO/IEC 17025, GMP, принципы Росаккредитации) и непрерывность работы. Мы разработали и внедрили централизованную цифровую платформу, которая переводит управление жизненным циклом лабораторных приборов из разрозненных Excel-таблиц, бумажных журналов и разрозненных напоминаний в единую прозрачную и автоматизированную систему.",
    },
    approach: {
      title: "Подход",
      introText: "Большинство лабораторий до сих пор сталкиваются с типичными болевыми точками:",
      points: [
        "пропуски сроков поверок, калибровок и технического обслуживания → риск приостановки аккредитации и недействительности результатов;",
        "отсутствие актуальной истории эксплуатации, наработки моточасов и ремонтов → невозможность быстрого анализа причин простоев и отказов;",
        "ручной учёт заявок на ремонт и ТО → задержки, потеря заявок, конфликт приоритетов между подразделениями;",
        "разрозненные данные в разных файлах, журналах и головах сотрудников → огромные затраты времени на подготовку к инспекциям и внутренним аудитам;",
        "низкая прозрачность доступа и ответственности → риски несанкционированного использования приборов и несоответствия требованиям traceability;",
        "внеплановые простои оборудования достигают 20–40% рабочего времени, а затраты на срочный ремонт и повторные поверки растут экспоненциально.",
      ],
      conclusion:
        "В итоге лаборатория теряет время, деньги, доверие заказчиков и находится в постоянном стрессе перед проверками.",
    },
    process: {
      title: "Процесс работы",
      introText:
        "Мы создали современную веб-платформу (доступна с ПК и планшетов/телефонов в лаборатории), которая закрывает все выявленные боли:",
      features: [
        "Единый цифровой реестр оборудования — каждый прибор имеет электронный паспорт с метрологическими характеристиками, фото, сканами сертификатов, историей поверок/калибровок/ ремонтов и наработкой;",
        "Автоматическое планирование и напоминания — система сама строит годовой график ТО / поверок / калибровок, отправляет уведомления ответственным и руководителю за 30 / 14 / 7 / 3 / 1 день;",
        "Электронные заявки на ремонт и обслуживание — с фото дефекта, приоритетом, назначением исполнителя и статус-трекингом в реальном времени;",
        "Контроль доступа и ролевая модель — кто, когда и на каком приборе может работать; фиксация факта допуска;",
        "Отчётность и аналитика — дашборды по простоям, причинам отказов, выполнению графика ТО, стоимости обслуживания, прогноз риска выхода из строя;",
        "Полная traceability и экспорт для проверок — одним кликом формируется комплект документов по любому прибору за любой период, готовый к печати или передаче в Росаккредитацию;",
        "Интеграция — с 1С/ERP (номенклатура, заявки на закупку), системами мониторинга условий (температура, влажность) и учётными системами образцов.",
      ],
    },
    images: {
      principles: [
        "https://placehold.co/600x400/f5f5f5/666?text=iPhone+Mockup+1",
        "https://placehold.co/600x400/f5f5f5/666?text=iPhone+Mockup+2",
      ],
      process: "https://placehold.co/1200x600/f5f5f5/666?text=iPhone+Mockup+Large",
    },
  },
  design: {
    id: "2",
    slug: "design",
    title: "Дизайн",
    tabs: ["UX/UI", "ПОДДЕРЖКА"],
    principles: {
      title: "Принципы",
      text: "Мы не делаем «просто красиво». Дизайн в REDCAT — это инструмент достижения бизнес-целей.",
    },
    approach: {
      title: "Подход",
      introText: "Работаем по принципу «от пользователя к интерфейсу»:",
      points: [
        "Исследуем целевую аудиторию и сценарии использования;",
        "Проектируем информационную архитектуру и пользовательские пути;",
        "Создаём прототипы и тестируем гипотезы.",
      ],
      conclusion: "Результат — интерфейс, который решает задачи пользователя и бизнеса.",
    },
    process: {
      title: "Процесс работы",
      introText: "Этапы создания дизайна:",
      features: [
        "Брифинг и погружение в предметную область;",
        "Анализ конкурентов и аудит текущего решения;",
        "User Flow и CJM — карта пути пользователя.",
      ],
    },
    images: {
      principles: ["https://placehold.co/600x400/e92d0a/fff?text=Design+Example"],
      process: "",
    },
  },
};

export async function generateStaticParams() {
  return Object.keys(MOCK_SERVICES).map((slug) => ({ slug }));
}

async function getServiceData(slug: string): Promise<ServiceData | null> {
  return MOCK_SERVICES[slug] || null;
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
                    <h1 className={styles.serviceTitle}>{service.title}</h1>
                    <div className={styles.tabs}>
                      {service.tabs.map((tab, index) => (
                        <button
                          key={index}
                          className={`${styles.tab} ${index === 0 ? styles.active : ""}`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>
                  <ServiceLogo />
                </div>
              </section>

              {/* Принципы */}
              <section id="principles" className={styles.section}>
                <h2 className={styles.sectionTitle}>{service.principles.title}</h2>
                <p className={styles.sectionText}>{service.principles.text}</p>
                {service.images?.principles && service.images.principles.length > 0 && (
                  <div className={styles.imagesGrid}>
                    {service.images.principles.map((img, index) => (
                      <div key={index} className={styles.imageWrapper}>
                        <img src={img} alt="" className={styles.sectionImage} />
                        <span className={styles.imageCaption}>ПОДПИСЬ К КАРТИНКЕ</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Подход */}
              <section id="approach" className={styles.section}>
                <h2 className={styles.sectionTitle}>{service.approach.title}</h2>
                <p className={styles.sectionIntro}>{service.approach.introText}</p>
                <ul className={styles.bulletList}>
                  {service.approach.points.map((point, index) => (
                    <li key={index} className={styles.bulletItem}>
                      {point}
                    </li>
                  ))}
                </ul>
                <p className={styles.sectionConclusion}>{service.approach.conclusion}</p>
              </section>

              {/* Процесс */}
              <section id="process" className={styles.section}>
                <h2 className={styles.sectionTitle}>{service.process.title}</h2>
                <p className={styles.sectionIntro}>{service.process.introText}</p>
                <ul className={styles.featureList}>
                  {service.process.features.map((feature, index) => {
                    const [title, ...rest] = feature.split("—");
                    return (
                      <li key={index} className={styles.featureItem}>
                        <strong>{title}</strong>
                        {rest.length > 0 && <span> — {rest.join("—")}</span>}
                      </li>
                    );
                  })}
                </ul>
                {service.images?.process && (
                  <div className={styles.singleImage}>
                    <img src={service.images.process} alt="" className={styles.sectionImage} />
                    <span className={styles.imageCaption}>ПОДПИСЬ К КАРТИНКЕ</span>
                  </div>
                )}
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
              <div className={styles.serviceCard}>
                <div className={styles.serviceCardHeader}>
                  <div className={styles.serviceIcon}>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <rect width="14" height="14" fill="#E92D0A" />
                      <rect x="18" y="18" width="14" height="14" fill="#E92D0A" opacity="0.5" />
                    </svg>
                  </div>
                  <h3 className={styles.serviceCardTitle}>ДИЗАЙН</h3>
                </div>
                <div className={styles.serviceTags}>
                  <span className={styles.serviceTag}>UX/UI</span>
                  <span className={styles.serviceTag}>ПОДДЕРЖКА</span>
                  <span className={styles.serviceTag}>СТРАТЕГИЯ</span>
                </div>
                <p className={styles.serviceDescription}>
                  Лорем Ипсум — это тип текста-заполнителя, обычно используемый в дизайне и
                  издательском деле.
                </p>
                <Link href="/services/design" className={styles.serviceLink}>
                  подробнее <ArrowRightIcon size={16} />
                </Link>
              </div>

              <div className={styles.serviceCard}>
                <div className={styles.serviceCardHeader}>
                  <div className={styles.serviceIcon}>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                      <rect width="14" height="14" fill="#E92D0A" />
                      <rect x="18" y="18" width="14" height="14" fill="#E92D0A" opacity="0.5" />
                    </svg>
                  </div>
                  <h3 className={styles.serviceCardTitle}>ИССЛЕДОВАНИЕ</h3>
                </div>
                <div className={styles.serviceTags}>
                  <span className={styles.serviceTag}>АНАЛИЗ</span>
                  <span className={styles.serviceTag}>СТРАТЕГИЯ</span>
                </div>
                <p className={styles.serviceDescription}>
                  Текст бессмысленный и не несет никакого конкретного смысла, позволяя дизайнерам
                  сосредоточиться.
                </p>
                <Link href="/services/research" className={styles.serviceLink}>
                  подробнее <ArrowRightIcon size={16} />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
