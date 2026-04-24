import styles from "./AboutInfo.module.scss";

const WHO_WE_ARE = {
  title: "Кто мы?",
  text: "Мы — небольшая, но глубоко экспертизная команда предпринимателей, инженеров и аналитиков. Мы не берёмся за «сайтики за 3 дня». Мы выбираем сложные, осмысленные проекты, где можно применить нашу дисциплину и оставить после себя настоящий цифровой актив. Наши клиенты — такие же предприниматели: с капиталом, опытом и нетерпением к хаосу.",
};

const WHY_THIS_WAY = {
  title: "Почему именно так?",
  intro: "Я прошла через:",
  points: [
    "проекты, которые «умирали» через год после запуска,",
    "команды, которые оставляли после себя «чёрные ящики»",
    "клиентов, которые боялись передавать продукт в инхауз.",
  ],
  conclusion: "Поэтому в REDCAT мы меняем правила игры.",
};

export const AboutInfo = () => {
  return (
    <section className={styles.aboutInfo}>
      <div className={styles.container}>
        <InfoSection title={WHO_WE_ARE.title} content={<p className={styles.text}>{WHO_WE_ARE.text}</p>} />
        <InfoSection
          title={WHY_THIS_WAY.title}
          content={
            <>
              <p className={styles.intro}>{WHY_THIS_WAY.intro}</p>
              <ul className={styles.list}>
                {WHY_THIS_WAY.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
              <p className={styles.conclusion}>{WHY_THIS_WAY.conclusion}</p>
            </>
          }
        />
      </div>
    </section>
  );
};

type InfoSectionProps = {
  title: string;
  content: React.ReactNode;
};

const InfoSection = ({ title, content }: InfoSectionProps) => (
  <div className={styles.section}>
    <h2 className={styles.title}>{title}</h2>
    <div className={styles.content}>{content}</div>
  </div>
);