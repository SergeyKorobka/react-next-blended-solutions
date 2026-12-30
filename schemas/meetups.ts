import { z } from "zod";

export const meetupSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, { error: "Назва — від 5 до 100 символів" })
    .max(100, { error: "Назва — від 5 до 100 символів" }),
  description: z
    .string()
    .trim()
    .min(20, { error: "Опис — від 20 до 1000 символів" })
    .max(1000, { error: "Опис — від 20 до 1000 символів" }),
  category: z.enum(["frontend", "backend", "ai", "devops", "design"], {
    error: "Оберіть категорію",
  }),
  city: z
    .string()
    .trim()
    .min(2, { error: "Місто — від 2 до 50 символів" })
    .max(50, { error: "Місто — від 2 до 50 символів" }),
  date: z
    .string()
    .min(1, { error: "Оберіть дату" })
    .refine((date) => date >= new Date().toLocaleDateString("en-CA"), {
      error: "Дата не може бути в минулому",
    }),
});

export type MeetupFormValues = z.infer<typeof meetupSchema>;
