"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { discussFormSchema, type DiscussFormData } from "./schema";
import { submitDiscussForm } from "@/features/discuss-form/api";
import { useToast } from "@/shared/ui/Toast/useToast";
import styles from "./DiscussForm.module.scss";

interface DiscussFormProps {
  heading?: string;
  subheading?: string;
  submitButtonText?: string;
}

export const DiscussForm = ({ heading, subheading, submitButtonText }: DiscussFormProps) => {
  const toast = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DiscussFormData>({
    resolver: zodResolver(discussFormSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: DiscussFormData) => {
    try {
      await submitDiscussForm({
        name: data.name,
        contact: data.contact,
        description: data.description,
        budget: data.budget,
        consent: data.consent,
      });

      // Успешная отправка
      reset();
      toast.success("Ваша заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.");
    } catch (error) {
      console.error("Ошибка при отправке заявки:", error);
      toast.error("Произошла ошибка при отправке заявки. Пожалуйста, попробуйте позже.");
    }
  };

  return (
    <section className={styles.discussForm}>
      <div className={styles.content}>
        {}
        <div className={styles.leftSection}>
          <h2 className={styles.heading}>
            {heading || (
              <>
                Готовы создать продукт,
                <br />
                который останется?
              </>
            )}
          </h2>
          <p className={styles.subheading}>
            {subheading || (
              <>
                Расскажите о вашей задаче — даже если она кажется
                <br />
                нетипичной. Мы ответим в течение 24 часов.
              </>
            )}
          </p>
        </div>

        {}
        <div className={styles.rightSection}>
          <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.inputGroup}>
              <input
                id="name"
                type="text"
                className={styles.input}
                placeholder="Ваше имя"
                {...register("name")}
              />
              {errors.name && <span className={styles.errorMessage}>{errors.name.message}</span>}
            </div>

            <div className={styles.inputGroup}>
              <input
                id="contact"
                type="text"
                className={styles.input}
                placeholder="Email / Telegram"
                {...register("contact")}
              />
              {errors.contact && (
                <span className={styles.errorMessage}>{errors.contact.message}</span>
              )}
            </div>

            <div className={styles.inputGroup}>
              <textarea
                id="description"
                className={styles.textarea}
                placeholder="Краткое описание задачи"
                {...register("description")}
              />
              {errors.description && (
                <span className={styles.errorMessage}>{errors.description.message}</span>
              )}
            </div>

            <div className={styles.budgetSection}>
              <span className={styles.budgetLabel}>Бюджет</span>
              <div className={styles.budgetOptions}>
                <div className={styles.budgetOption}>
                  <input type="radio" id="budget-1" value="до 5 млн" {...register("budget")} />
                  <label htmlFor="budget-1">До 5 млн</label>
                </div>
                <div className={styles.budgetOption}>
                  <input type="radio" id="budget-2" value="5-10 млн" {...register("budget")} />
                  <label htmlFor="budget-2">5-10 млн</label>
                </div>
                <div className={styles.budgetOption}>
                  <input type="radio" id="budget-3" value="10-25 млн" {...register("budget")} />
                  <label htmlFor="budget-3">10-25 млн</label>
                </div>
                <div className={styles.budgetOption}>
                  <input type="radio" id="budget-4" value="более 25 млн" {...register("budget")} />
                  <label htmlFor="budget-4">Более 25 млн</label>
                </div>
              </div>
              {errors.budget && (
                <span className={styles.errorMessage}>{errors.budget.message}</span>
              )}
            </div>

            <div className={styles.consentWrapper}>
              <div className={styles.consentCheckbox}>
                <input type="checkbox" id="consent" {...register("consent")} />
                <label htmlFor="consent">
                  Нажимая на кнопку "отправить", даю{" "}
                  <Link href="/offer" target="_blank" rel="noopener noreferrer">
                    согласие на обработку
                  </Link>{" "}
                  персональных
                  <br />
                  данных на условиях{" "}
                  <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                    политики конфиденциальности
                  </Link>
                </label>
              </div>
              {errors.consent && (
                <span className={styles.errorMessage}>{errors.consent.message}</span>
              )}
            </div>

            <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
              {isSubmitting ? "Отправка..." : submitButtonText || "Отправить запрос"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
