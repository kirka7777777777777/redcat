import styles from "./ContactQuestions.module.scss";

const QUESTIONS = [
  {
    id: 1,
    text: "Есть ли у вас готовое ТЗ или прототип?",
    decorations: { left: "flipped", right: "flipped" },
  },
  {
    id: 2,
    text: "Какую бизнес-проблему вы решаете?",
    decorations: { left: null, right: null },
  },
  {
    id: 3,
    text: "Какой бюджет вы рассматриваете?",
    decorations: { left: "reverse", right: "reverse" },
  },
] as const;

const HEADING = "Что писать?";
const DESCRIPTION = "Чтобы мы могли дать полезный ответ, расскажите:";

type Question = (typeof QUESTIONS)[number];

const QuestionCard = ({ question }: { question: Question }) => {
  const leftClass = question.decorations.left
    ? `${styles.cardDecorationLeft} ${styles[`cardDecorationLeft${capitalize(question.decorations.left)}`]}`
    : styles.cardDecorationLeft;

  const rightClass = question.decorations.right
    ? `${styles.cardDecorationRight} ${styles[`cardDecorationRight${capitalize(question.decorations.right)}`]}`
    : styles.cardDecorationRight;

  return (
    <div className={styles.card}>
      <div className={leftClass} />
      <div className={rightClass} />
      <p className={styles.cardText}>{question.text}</p>
    </div>
  );
};

const capitalize = (str: string | null) => str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

export const ContactQuestions = () => {
  return (
    <section className={styles.contactQuestions}>
      <div className={styles.container}>
        <h2 className={styles.heading}>{HEADING}</h2>
        <p className={styles.description}>{DESCRIPTION}</p>
        <div className={styles.cards}>
          {QUESTIONS.map((question) => (
            <QuestionCard key={question.id} question={question} />
          ))}
        </div>
      </div>
    </section>
  );
};