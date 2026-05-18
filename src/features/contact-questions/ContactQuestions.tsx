import styles from "./ContactQuestions.module.scss";

const FALLBACK_QUESTIONS = [
  {
    id: 1,
    content:
      "<p>Есть ли у вас готовое ТЗ или прототип?</p>",
    decorations: { left: "flipped" as const, right: "flipped" as const },
  },
  {
    id: 2,
    content: "<p>Какую бизнес-проблему вы решаете?</p>",
    decorations: { left: null, right: null },
  },
  {
    id: 3,
    content: "<p>Какой бюджет вы рассматриваете?</p>",
    decorations: { left: "reverse" as const, right: "reverse" as const },
  },
] as const;

const HEADING = "Что писать?";
const DESCRIPTION = "Чтобы мы могли дать полезный ответ, расскажите:";

type DecorationKey = "flipped" | "reverse";

type QuestionItem = {
  id: number;
  content: string;
  decorations: {
    left: DecorationKey | null;
    right: DecorationKey | null;
  };
};

const DECORATION_CYCLE: QuestionItem["decorations"][] = [
  { left: "flipped", right: "flipped" },
  { left: null, right: null },
  { left: "reverse", right: "reverse" },
];

function buildQuestionsFromHints(hints: { content: string }[]): QuestionItem[] {
  return hints.map((hint, index) => ({
    id: index + 1,
    content: hint.content?.trim() || "",
    decorations: DECORATION_CYCLE[index % DECORATION_CYCLE.length]!,
  }));
}

function resolveQuestions(hints?: { content: string }[] | null): QuestionItem[] {
  const cms = hints?.filter((h) => h.content?.trim()) ?? [];
  if (cms.length > 0) {
    return buildQuestionsFromHints(cms);
  }
  return FALLBACK_QUESTIONS.map((q) => ({
    id: q.id,
    content: q.content,
    decorations: q.decorations,
  }));
}

const QuestionCard = ({ question }: { question: QuestionItem }) => {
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
      <div
        className={styles.cardText}
        dangerouslySetInnerHTML={{ __html: question.content }}
      />
    </div>
  );
};

const capitalize = (str: string | null) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : "";

export interface ContactQuestionsProps {
  /** Поле CMS `hint_content` */
  hints?: { content: string }[] | null;
}

export const ContactQuestions = ({ hints }: ContactQuestionsProps) => {
  const questions = resolveQuestions(hints);

  return (
    <section className={styles.contactQuestions}>
      <div className={styles.container}>
        <h2 className={styles.heading}>{HEADING}</h2>
        <p className={styles.description}>{DESCRIPTION}</p>
        <div className={styles.cards}>
          {questions.map((question) => (
            <QuestionCard key={question.id} question={question} />
          ))}
        </div>
      </div>
    </section>
  );
};
