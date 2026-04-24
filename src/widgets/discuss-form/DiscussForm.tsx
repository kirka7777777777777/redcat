"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { discussFormSchema, type DiscussFormData } from "./schema";
import { submitDiscussForm } from "@/features/discuss-form";
import { useToast } from "@/shared/ui/Toast/useToast";
import styles from "./DiscussForm.module.scss";

const DEFAULT_HEADING = (
  <>
    Готовы создать продукт,
    <br />
    который останется?
  </>
);

const DEFAULT_SUBHEADING = (
  <>
    Расскажите о вашей задаче — даже если она кажется
    <br />
    нетипичной. Мы ответим в течение 24 часов.
  </>
);

const DEFAULT_SUBMIT_TEXT = "Отправить запрос";

const BUDGET_OPTIONS = [
  { id: "budget-1", value: "до 5 млн", label: "До 5 млн" },
  { id: "budget-2", value: "5-10 млн", label: "5-10 млн" },
  { id: "budget-3", value: "10-25 млн", label: "10-25 млн" },
  { id: "budget-4", value: "более 25 млн", label: "Более 25 млн" },
] as const;

interface DiscussFormProps {
  heading?: string;
  subheading?: string;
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

  const onSubmit = async ( DiscussFormData) => {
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
            <FormGroup error={errors.name}>
              <Input
                id="name"
                type="text"
                placeholder="Ваше имя"
                {...register("name")}
              />
            </FormGroup>

            <FormGroup error={errors.contact}>
              <Input
                id="contact"
                type="text"
                placeholder="Email / Telegram"
                {...register("contact")}
              />
            </FormGroup>

            <FormGroup error={errors.description}>
              <Textarea
                id="description"
                placeholder="Краткое описание задачи"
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
              {isSubmitting ? "Отправка..." : submitButtonText || DEFAULT_SUBMIT_TEXT}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

type FormGroupProps = {
  error?: { message?: string };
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
  register: ReturnType<typeof useForm>["register"];
  error?: { message?: string };
  options: typeof BUDGET_OPTIONS;
};

const BudgetField = ({ register, error, options }: BudgetFieldProps) => (
  <div className={styles.budgetSection}>
    <span className={styles.budgetLabel}>Бюджет</span>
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
  register: ReturnType<typeof useForm>["register"];
  error?: { message?: string };
};

const ConsentField = ({ register, error }: ConsentFieldProps) => (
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
    {error && <span className={styles.errorMessage}>{error.message}</span>}
  </div>
);