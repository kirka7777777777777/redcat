"use client";

import { useEffect, useState, useMemo } from "react";
import { getFAQs } from "@/shared/api/faq";
import { Accordion } from "@/shared/ui/Accordion/Accordion";
import type { FAQItem } from "@/shared/types/faq";
import styles from "./FAQBlock.module.scss";

const DEFAULT_TITLE = "Частые вопросы";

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
    () => faqs.sort((a, b) => a.sort_order - b.sort_order),
    [faqs]
  );

  if (loading || sortedFAQs.length === 0) return null;

  return (
    <section className={styles.faqSection}>
      <div className={styles.faqContainer}>
        <div className={styles.faqLayout}>
          <h2 className={styles.faqTitle}>{DEFAULT_TITLE}</h2>
          <div className={styles.faqList}>
            {sortedFAQs.map((faq) => (
              <Accordion
                key={faq.id}
                title={faq.question}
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