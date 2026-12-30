import { z } from "zod";
import type { NewMeetup } from "@/types/meetup";

const CATEGORY_IDS = [
  "frontend",
  "backend",
  "ai",
  "devops",
  "design",
  "career",
] as const;

export const meetupSchema = z
  .object({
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
    category: z.enum(CATEGORY_IDS, { error: "Оберіть категорію" }),
    format: z.enum(["online", "offline"]),
    city: z.string().trim(),
    address: z.string().trim(),
    link: z.string().trim(),
    date: z
      .string()
      .min(1, { error: "Оберіть дату" })
      .refine((date) => date >= new Date().toLocaleDateString("en-CA"), {
        error: "Дата не може бути в минулому",
      }),
    time: z.string().min(1, { error: "Оберіть час" }),
    durationMin: z.coerce
      .number()
      .int()
      .min(30, { error: "Тривалість — від 30 до 480 хвилин" })
      .max(480, { error: "Тривалість — від 30 до 480 хвилин" }),
    price: z.coerce
      .number()
      .int({ error: "Ціна — ціле число" })
      .min(0, { error: "Ціна — від 0 до 10000" })
      .max(10000, { error: "Ціна — від 0 до 10000" }),
    capacity: z.coerce
      .number()
      .int()
      .min(1, { error: "Кількість місць — від 1 до 1000" })
      .max(1000, { error: "Кількість місць — від 1 до 1000" }),
    speakerName: z.string().trim().min(2, { error: "Вкажіть імʼя спікера" }),
    speakerRole: z.string().trim().min(2, { error: "Вкажіть роль спікера" }),
  })
  .superRefine((values, ctx) => {
    if (values.format === "online") {
      if (!z.url({ protocol: /^https$/ }).safeParse(values.link).success) {
        ctx.addIssue({
          code: "custom",
          path: ["link"],
          message: "Вкажіть посилання на трансляцію",
        });
      }
      return;
    }

    if (values.city.length < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["city"],
        message: "Вкажіть місто",
      });
    }

    if (values.address.length < 5) {
      ctx.addIssue({
        code: "custom",
        path: ["address"],
        message: "Вкажіть адресу",
      });
    }
  });

export type MeetupFormValues = z.output<typeof meetupSchema>;

// Перетворює значення форми на тіло запиту POST /meetups.
export function toNewMeetup(values: MeetupFormValues): NewMeetup {
  const isOnline = values.format === "online";

  return {
    title: values.title,
    description: values.description,
    category: values.category,
    format: values.format,
    city: isOnline ? null : values.city,
    address: isOnline ? null : values.address,
    link: isOnline ? values.link : null,
    date: values.date,
    time: values.time,
    durationMin: values.durationMin,
    price: values.price,
    capacity: values.capacity,
    speaker: { name: values.speakerName, role: values.speakerRole },
    tags: [],
  };
}
