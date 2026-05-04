"use client";

import { useEffect, useMemo, useState } from "react";
import classNames from "classnames";
import { getFAQs, type FAQItem } from "@/entities/faq";
import styles from "./FAQBlock.module.scss";

const DEFAULT_TITLE = "Частые вопросы";

const ArrowOpenIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M5 15L15 5M15 5H7M15 5V13"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowClosedIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M5 5L15 15M15 15V7M15 15H7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface FAQCardProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

const getQuestionFontSize = (text: string): number => {
  const length = text.trim().length;
  if (length <= 28) return 22;
  if (length <= 50) return 20;
  if (length <= 80) return 18;
  if (length <= 120) return 16;
  return 15;
};

const FAQCard: React.FC<FAQCardProps> = ({
  question,
  answer,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const questionFontSize = useMemo(
    () => getQuestionFontSize(question),
    [question]
  );

  return (
    <div className={classNames(styles.card, isOpen && styles.cardOpen)}>
      <button
        type="button"
        className={styles.cardHeader}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span
          className={styles.cardQuestion}
          style={{ fontSize: `${questionFontSize}px` }}
        >
          {question}
        </span>
        <span
          className={classNames(
            styles.cardIcon,
            isOpen ? styles.cardIconOpen : styles.cardIconClosed
          )}
        >
          {isOpen ? <ArrowOpenIcon /> : <ArrowClosedIcon />}
        </span>
      </button>
      {isOpen && (
        <div className={styles.cardBody}>
          <div className={styles.cardAnswer}>{answer}</div>
        </div>
      )}
    </div>
  );
};

export const FAQBlock = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchFAQs = async () => {
      try {
        const data = await getFAQs();
        if (mounted) {
          setFaqs(data.sort((a, b) => a.sort_order - b.sort_order));
        }
      } catch (error) {
        console.error("Failed to fetch FAQs:", error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchFAQs();
    return () => {
      mounted = false;
    };
  }, []);

  const sortedFAQs = useMemo(
    () => [...faqs].sort((a, b) => a.sort_order - b.sort_order),
    [faqs]
  );

  if (loading || sortedFAQs.length === 0) return null;

  return (
    <section className={styles.faqSection}>
      <div className={styles.faqContainer}>
        <div className={styles.faqLayout}>
          <h2 className={styles.faqTitle}>{DEFAULT_TITLE}</h2>
          <div className={styles.faqList}>
            {sortedFAQs.map((faq, index) => (
              <FAQCard
                key={faq.id}
                question={faq.question}
                answer={faq.answer}
                defaultOpen={index === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
