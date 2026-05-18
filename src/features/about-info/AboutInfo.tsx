import styles from "./AboutInfo.module.scss";

const WHO_TITLE = "Кто мы?";
const WHY_TITLE = "Почему именно так?";

export type AboutInfoProps = {
  whoWeAreParagraphs: string[];
  whyExactlyHtml: string;
};

export const AboutInfo = ({
  whoWeAreParagraphs,
  whyExactlyHtml,
}: AboutInfoProps) => {
  return (
    <section className={styles.aboutInfo}>
      <div className={styles.container}>
        <InfoSection
          title={WHO_TITLE}
          content={
            <div className={styles.whoWeAreBody}>
              {whoWeAreParagraphs.map((paragraph, index) => (
                <p key={index} className={styles.text}>
                  {paragraph}
                </p>
              ))}
            </div>
          }
        />
        <InfoSection
          title={WHY_TITLE}
          content={
            <div
              className={styles.whyHtml}
              dangerouslySetInnerHTML={{ __html: whyExactlyHtml }}
            />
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
