import { z } from "zod";

export const discussFormSchema = z.object({
  name: z
    .string()
    .min(2, "Имя должно содержать не менее 2 символов")
    .max(50, "Имя не должно превышать 50 символов")
    .regex(/^[a-zA-Zа-яА-ЯёЁ\s-]+$/, "Имя должно содержать только буквы"),
  contact: z
    .string()
    .min(5, "Укажите корректный email или Telegram")
    .refine(
      (val) => {
        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Telegram (@username или t.me/username) - от 1 до 32 символов
        const telegramRegex = /^(@[a-zA-Z0-9_]{1,32}|t\.me\/[a-zA-Z0-9_]{1,32})$/;
        return emailRegex.test(val) || telegramRegex.test(val);
      },
      { message: "Введите корректный email или Telegram" }
    ),
  description: z
    .string()
    .min(10, "Опишите задачу подробнее (минимум 10 символов)")
    .max(500, "Описание не должно превышать 500 символов"),
  budget: z.enum(["до 5 млн", "5-10 млн", "10-25 млн", "более 25 млн"], {
    errorMap: () => ({ message: "Выберите вариант бюджета" }),
  }),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Необходимо согласие на обработку данных" }),
  }),
});

export type DiscussFormData = z.infer<typeof discussFormSchema>;
