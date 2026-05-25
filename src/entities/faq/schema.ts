import { z } from "zod";

export const faqItemSchema = z.object({
  id: z.number(),
  question: z.string(),
  answer: z.string(),
  sort_order: z.number(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

export const faqListResponseSchema = z.object({
  data: z.array(faqItemSchema),
});
