import { cookies } from "next/headers";
import { parseSetCookie } from "set-cookie-parser";
import type { AuthFormValues } from "@/schemas/auth";
import type { Session } from "@/types/session";

type ErrorResponse = {
  message?: string;
};

function getSession(res: Response): Session {
  const cookie = parseSetCookie(res, { map: true }).session;

  if (!cookie) {
    throw new Error("Не вдалося почати сесію. Спробуйте ще раз.");
  }

  return { value: cookie.value, maxAge: cookie.maxAge };
}

export async function registerUser(values: AuthFormValues): Promise<Session> {
  const res = await fetch(`${process.env.API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    const errorData: ErrorResponse = await res.json();
    throw new Error(
      errorData.message ?? "Не вдалося зареєструватися. Спробуйте ще раз.",
    );
  }

  return getSession(res);
}

export async function loginUser(values: AuthFormValues): Promise<Session> {
  const res = await fetch(`${process.env.API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    const errorData: ErrorResponse = await res.json();
    throw new Error(
      errorData.message ?? "Не вдалося увійти. Спробуйте ще раз.",
    );
  }

  return getSession(res);
}

export async function logoutUser() {
  const cookieStore = await cookies();
  const res = await fetch(`${process.env.API_URL}/auth/logout`, {
    method: "POST",
    headers: { Cookie: cookieStore.toString() },
  });

  if (!res.ok) {
    throw new Error("Не вдалося вийти. Спробуйте ще раз.");
  }
}
