"use client";

import { useEffect, useState } from "react";
import { getFAQs } from "@/shared/api/faq";
import { Accordion } from "@/shared/ui/Accordion/Accordion";
import type { FAQItem } from "@/shared/types/faq";
import styles from "./FAQBlock.module.scss";

export const FAQBlock: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const data = await getFAQs();
        setFaqs(data.sort((a, b) => a.sort_order - b.sort_order));
      } catch (error) {
        console.error("Failed to fetch FAQs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFAQs();
  }, []);

  if (loading || faqs.length === 0) return null;

  return (
    <section className={styles.faqSection}>
      <div className={styles.faqContainer}>
        <div className={styles.faqLayout}>
          <h2 className={styles.faqTitle}>Частые вопросы</h2>

          <div className={styles.faqList}>
            {faqs.map((faq) => (
              <Accordion
                key={faq.id}
                title={faq.question}
                // Передаем класс для кастомизации внутренних отступов аккордеона
                className={styles.accordionItem}
              >
                <div className={styles.faqAnswer}>{faq.answer}</div>
              </Accordion>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
