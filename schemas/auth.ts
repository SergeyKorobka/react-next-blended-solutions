import { z } from "zod";

export const authFormSchema = z.object({
  email: z.email({ error: "Вкажіть коректний email" }),
  password: z
    .string()
    .min(8, { error: "Пароль — від 8 до 64 символів" })
    .max(64, { error: "Пароль — від 8 до 64 символів" }),
});

export type AuthFormValues = z.infer<typeof authFormSchema>;
