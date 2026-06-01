"use client";

import Link from "next/link";
import { useForm, type UseFormRegister, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { discussFormSchema, type DiscussFormData } from "./schema";
import { submitDiscussForm } from "@/features/discuss-form";
import { useToast } from "@/shared/ui";
import styles from "./DiscussForm.module.scss";

const DEFAULT_HEADING = "Готовы создать продукт, который останется?";

const DEFAULT_SUBHEADING = (
  <>
    Расскажите о вашей задаче — даже если она кажется нетипичной.
    <br />
    Мы ответим в течение 24 часов.
  </>
);

const DEFAULT_SUBMIT_TEXT = "ОТПРАВИТЬ ЗАПРОС";

const BUDGET_OPTIONS = [
  { id: "budget-1", value: "до 5 млн", label: "ДО 5 МЛН" },
  { id: "budget-2", value: "5-10 млн", label: "5–10 МЛН" },
  { id: "budget-3", value: "10-25 млн", label: "10–25 МЛН" },
] as const;

interface DiscussFormProps {
  heading?: string | React.ReactNode;
  subheading?: string | React.ReactNode;
  submitButtonText?: string;
}

export const DiscussForm = ({
                              heading,
                              subheading,
                              submitButtonText,
                            }: DiscussFormProps) => {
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
      await submitDiscussForm(data);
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
        <div className={styles.leftSection}>
          <h2 className={styles.heading}>{heading || DEFAULT_HEADING}</h2>
          <p className={styles.subheading}>{subheading || DEFAULT_SUBHEADING}</p>
        </div>

        <div className={styles.rightSection}>
          <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            {/* Поле ВАШЕ ИМЯ */}
            <FormGroup error={errors.name}>
              <Input
                id="name"
                type="text"
                placeholder="ВАШЕ ИМЯ"
                {...register("name")}
              />
            </FormGroup>

            {/* Поле EMAIL / TELEGRAM */}
            <FormGroup error={errors.contact}>
              <Input
                id="contact"
                type="text"
                placeholder="EMAIL / TELEGRAM"
                {...register("contact")}
              />
            </FormGroup>

            {/* Поле КРАТКОЕ ОПИСАНИЕ ЗАДАЧИ */}
            <FormGroup error={errors.description}>
              <Textarea
                id="description"
                placeholder="КРАТКОЕ ОПИСАНИЕ ЗАДАЧИ"
                rows={3}
                {...register("description")}
              />
            </FormGroup>

            <BudgetField
              register={register}
              error={errors.budget}
              options={BUDGET_OPTIONS}
            />

            <ConsentField register={register} error={errors.consent} />

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting}
            >
              {isSubmitting ? "ОТПРАВКА..." : submitButtonText || DEFAULT_SUBMIT_TEXT}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

type FormGroupProps = {
  error?: FieldError;
  children: React.ReactNode;
};

const FormGroup = ({ error, children }: FormGroupProps) => (
  <div className={styles.inputGroup}>
    {children}
    {error && <span className={styles.errorMessage}>{error.message}</span>}
  </div>
);

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = (props: InputProps) => (
  <input className={styles.input} {...props} />
);

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = (props: TextareaProps) => (
  <textarea className={styles.textarea} {...props} />
);

type BudgetFieldProps = {
  register: UseFormRegister<DiscussFormData>;
  error?: FieldError;
  options: typeof BUDGET_OPTIONS;
};

const BudgetField = ({ register, error, options }: BudgetFieldProps) => (
  <div className={styles.budgetSection}>
    <span className={styles.budgetLabel}>БЮДЖЕТ</span>
    <div className={styles.budgetOptions}>
      {options.map((option) => (
        <div key={option.id} className={styles.budgetOption}>
          <input type="radio" id={option.id} value={option.value} {...register("budget")} />
          <label htmlFor={option.id}>{option.label}</label>
        </div>
      ))}
    </div>
    {error && <span className={styles.errorMessage}>{error.message}</span>}
  </div>
);

type ConsentFieldProps = {
  register: UseFormRegister<DiscussFormData>;
  error?: FieldError;
};

const ConsentField = ({ register, error }: ConsentFieldProps) => (
  <div className={styles.consentWrapper}>
    <div className={styles.consentCheckbox}>
      <input type="checkbox" id="consent" {...register("consent")} />
      <label htmlFor="consent" className={styles.consentLabel}>
        Нажимая на кнопку "отправить", даю{" "}
        <span className={styles.underlined}>согласие на обработку</span> персональных
        <br />
        данных на условиях{" "}
        <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer" className={styles.consentLink}>
          политики конфиденциальности
        </Link>
      </label>
    </div>
    {error && <span className={styles.errorMessage}>{error.message}</span>}
  </div>
);