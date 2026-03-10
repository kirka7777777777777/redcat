"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import classNames from "classnames";
import { ModalPortal } from "../ModalPortal";
import { CloseIcon } from "../icons";
import { discussFormSchema, type DiscussFormData } from "./schema";
import styles from "./DiscussModal.module.scss";

interface DiscussModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DiscussModal({ isOpen, onClose }: DiscussModalProps) {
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
    // TODO: Здесь будет отправка данных на сервер
    console.log("Form submitted:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <ModalPortal>
      <div className={styles.overlay} onClick={onClose}>
        <div className={styles.content} onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Закрыть"
          >
            <CloseIcon size={24} />
          </button>

          {/* Левая часть с текстом */}
          <div className={styles.leftSection}>
            <h2 className={classNames(styles.heading, "heading-1")}>
              Готовы создать продукт, который останется?
            </h2>
            <p className={styles.subheading}>
              Расскажите о вашей задаче — даже если она кажется нетипичной.
              Мы ответим в течение 24 часов.
            </p>
          </div>

          {/* Правая часть с формой */}
          <div className={styles.rightSection}>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
              {/* Поле имени */}
              <div className={styles.inputGroup}>
                <input
                  id="name"
                  type="text"
                  className={classNames(styles.input, { [styles.error]: errors.name })}
                  placeholder="Ваше имя"
                  {...register("name")}
                />
                {errors.name && (
                  <span className={styles.errorMessage}>{errors.name.message}</span>
                )}
              </div>

              {/* Поле контакта */}
              <div className={styles.inputGroup}>
                <input
                  id="contact"
                  type="text"
                  className={classNames(styles.input, { [styles.error]: errors.contact })}
                  placeholder="Email/Telegram"
                  {...register("contact")}
                />
                {errors.contact && (
                  <span className={styles.errorMessage}>{errors.contact.message}</span>
                )}
              </div>

              {/* Описание задачи */}
              <div className={styles.inputGroup}>
                <textarea
                  id="description"
                  className={classNames(styles.textarea, { [styles.error]: errors.description })}
                  placeholder="Краткое описание задачи"
                  {...register("description")}
                />
                {errors.description && (
                  <span className={styles.errorMessage}>{errors.description.message}</span>
                )}
              </div>

              {/* Бюджет */}
              <div className={styles.budgetSection}>
                <span className={styles.budgetLabel}>Бюджет</span>
                <div className={styles.budgetOptions}>
                  <div className={styles.budgetOption}>
                    <input
                      type="radio"
                      id="budget-1"
                      value="до 5 млн"
                      {...register("budget")}
                    />
                    <label htmlFor="budget-1">До 5 млн</label>
                  </div>
                  <div className={styles.budgetOption}>
                    <input
                      type="radio"
                      id="budget-2"
                      value="5-10 млн"
                      {...register("budget")}
                    />
                    <label htmlFor="budget-2">5-10 млн</label>
                  </div>
                  <div className={styles.budgetOption}>
                    <input
                      type="radio"
                      id="budget-3"
                      value="10-25 млн"
                      {...register("budget")}
                    />
                    <label htmlFor="budget-3">10-25 млн</label>
                  </div>
                </div>
                {errors.budget && (
                  <span className={styles.errorMessage}>{errors.budget.message}</span>
                )}
              </div>

              {/* Чекбокс согласия */}
              <div className={styles.consentWrapper}>
                <div className={styles.consentCheckbox}>
                  <input
                    type="checkbox"
                    id="consent"
                    {...register("consent")}
                  />
                  <label htmlFor="consent">
                    Нажимая на кнопку "отправить", даю{" "}
                    <a href="/offer" target="_blank" rel="noopener noreferrer">
                      согласие на обработку
                    </a>{" "}
                    персональных
                    <br />
                    данных на условиях{" "}
                    <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                      политики конфиденциальности
                    </a>
                  </label>
                </div>
                {errors.consent && (
                  <span className={styles.errorMessage}>{errors.consent.message}</span>
                )}
              </div>

              {/* Кнопка отправки */}
              <button
                type="submit"
                className={styles.submitButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Отправка..." : "Отправить запрос"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
