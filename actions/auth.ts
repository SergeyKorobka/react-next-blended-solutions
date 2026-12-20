"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authFormSchema } from "@/schemas/auth";
import { loginUser, logoutUser, registerUser } from "@/services/auth";
import type { Session } from "@/types/session";

async function saveSession(session: Session) {
  const cookieStore = await cookies();

  cookieStore.set("session", session.value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: session.maxAge,
  });
}

export async function registerAction(values: unknown) {
  const result = authFormSchema.safeParse(values);

  if (!result.success) {
    return { error: "Перевірте email і пароль." };
  }

  try {
    const session = await registerUser(result.data);
    await saveSession(session);
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "Не вдалося зареєструватися. Спробуйте ще раз.",
    };
  }

  redirect("/my");
}

export async function loginAction(values: unknown) {
  const result = authFormSchema.safeParse(values);

  if (!result.success) {
    return { error: "Перевірте email і пароль." };
  }

  try {
    const session = await loginUser(result.data);
    await saveSession(session);
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "Не вдалося увійти. Спробуйте ще раз.",
    };
  }

  redirect("/my");
}

export async function logoutAction() {
  await logoutUser();

  const cookieStore = await cookies();
  cookieStore.delete("session");

  redirect("/login");
}
