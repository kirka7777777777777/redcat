import { Header } from "@/widgets/header/Header";
import { Footer } from "@/widgets/footer";
import { ArrowRightIcon } from "@/shared/ui/icons";
import { DiscussForm } from "@/widgets/discuss-form/DiscussForm";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.scss";

// Данные кейса — в реальном проекте можно получать из CMS или API
const caseData = {
  id: "lab-management",
  title: "Система управления лабораторным оборудованием",
  siteUrl: "https://gobab.ru",
  date: "2025",
  status: "ПЕРЕДАЧА В ИНХАУЗ",
  description:
    "Централизованная платформа управления парком лабораторного оборудования: реестр с паспортами и метрологическими данными, планирование калибровок / поверок / ТО, учёт наработок, контроль сроков годности расходников, электронные наряды и отчётность по простоям. Полная трассируемость и готовность к проверкам Росаккредитации / GMP.",
  shortQuote: {
    title: "Коротко о главном",
    subtitle: "Как создавалась платформа управления лабораторным оборудованием? Обсуждаем самое интересное",
    persons: [
      { name: "Иван Иванович", role: "ПРЕДСТАВИТЕЛЬ ЗАКАЗЧИКА", company: "SOLARWAY" },
      { name: "Ирина", role: "ВЕС КЛИМАТИЧНЫХ ДЕЙСТВИЙ", company: "" },
    ],
  },
  categories: [
    {
      title: "Компьютерные системы",
      items: [
        "Электронный микроскоп",
        "Электронный микроскоп для анализа крови",
        "Электронный микроскоп для анализа крови с анализом генома",
        "Электронный микроскоп для анализа крови с анализом генома и анализом микробных организмов",
      ],
    },
    {
      title: "Технологии",
      items: [
        "Устройства для анализа крови и микробных организмов",
        "Устройства для анализа крови и микробных организмов с анализом генома",
      ],
    },
    {
      title: "Программы",
      items: [
        "Программа для анализа крови и микробных организмов",
        "Программа для анализа крови и микробных организмов с анализом генома",
      ],
    },
    {
      title: "Подписи",
      items: ["Подписка к картинке", "Подписка к картинке"],
    },
  ],
  sections: [
    {
      title: "Введение",
      content:
        "В современных испытательных, производственных, медицинских и научно-исследовательских лабораториях оборудование — это ключевой актив, от которого напрямую зависит точность результатов, соблюдение нормативов (ГОСТ ISO/IEC 17025, GMP, принципы Росаккредитации) и непрерывность работы. Мы разработали и внедрили централизованную цифровую платформу, которая переводит управление жизненным циклом лабораторных приборов из разрозненных Excel-таблиц, бумажных журналов и разрозненных напоминаний в единую прозрачную и автоматизированную систему.",
    },
    {
      title: "Проблема",
      content:
        "Большинство лабораторий до сих пор сталкиваются с типичными болевыми точками:\n- пропуск сроков поверки, калибровки и технического обслуживания;\n- риск приостановления деятельности из-за неисправного оборудования;\n- неструктурированный учёт и потеря данных;\n- неэффективное использование ресурсов;\n- сложность подготовки к проверкам (Росаккредитация, GMP).",
    },
    {
      title: "Решение",
      content:
        "Созданная платформа автоматизирует все процессы: от ведения реестра оборудования с полными метрологическими данными до планирования поверок и формирования отчётности. Система интегрируется с учётными системами клиента, обеспечивает прозрачность и помогает проходить проверки без штрафов.",
    },
  ],
};

export default function CasePage({ params }: { params: { slug: string } }) {
  // В реальном проекте здесь будет запрос к API или CMS на основе slug
  const data = caseData; // используем статические данные

  return (
    <>
      <Header />
      <main className={styles.main}>
        <article className={styles.container}>
          {/* Заголовок и мета-информация */}
          <h1 className={styles.title}>{data.title}</h1>
          <div className={styles.meta}>
            <Link href={data.siteUrl} className={styles.siteLink} target="_blank" rel="noopener noreferrer">
              {data.siteUrl} <ArrowRightIcon size={16} />
            </Link>
            <span className={styles.date}>ДАТА: {data.date}</span>
            <span className={styles.status}>СТАТУС: {data.status}</span>
          </div>
          <p className={styles.description}>{data.description}</p>

          {/* Блок "Коротко о главном" */}
          <section className={styles.shortQuote}>
            <h2 className={styles.sectionTitle}>{data.shortQuote.title}</h2>
            <p className={styles.quoteSubtitle}>{data.shortQuote.subtitle}</p>
            <div className={styles.persons}>
              {data.shortQuote.persons.map((person, idx) => (
                <div key={idx} className={styles.personCard}>
                  <p className={styles.personName}>{person.name}</p>
                  <p className={styles.personRole}>{person.role}</p>
                  {person.company && <p className={styles.personCompany}>{person.company}</p>}
                </div>
              ))}
            </div>
          </section>

          {/* Списки предметов */}
          <section className={styles.categories}>
            {data.categories.map((category, idx) => (
              <div key={idx} className={styles.category}>
                <h3 className={styles.categoryTitle}>{category.title}</h3>
                <ul className={styles.categoryList}>
                  {category.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Блок призыва к действию */}
          <div className={styles.callToAction}>
            <p className={styles.ctaText}>
              Нужно решить похожую задачу или создать что-то новое?
            </p>
            <p className={styles.ctaSubtext}>
              Рассмотрим все возможные варианты решения проблемы.
              Мы предлагаем вам рассмотреть несколько вариантов решения этой проблемы.
            </p>
          </div>

          {/* Разделы (Введение, Проблема, Решение) */}
          {data.sections.map((section, idx) => (
            <section key={idx} className={styles.section}>
              <h2 className={styles.sectionTitle}>{section.title}</h2>
              <div className={styles.sectionContent}>
                {section.content.split("\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>
          ))}

          {/* Форма обсуждения */}
          <div id="discuss-form" className={styles.discussWrapper}>
            <DiscussForm />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

// Добавьте в конец файла, после экспорта компонента

export async function generateStaticParams() {
  // Возвращаем массив объектов с параметрами, которые нужно сгенерировать
  // В будущем здесь можно будет запрашивать список доступных кейсов из CMS
  return [
    { slug: 'lab-management' },
    // при появлении новых кейсов добавляйте их сюда
  ];
}