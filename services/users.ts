import { cookies } from "next/headers";
import type { User } from "@/types/user";
import type { MeetupsResponse } from "@/types/meetup";

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const res = await fetch(`${process.env.API_URL}/users/me`, {
    headers: { Cookie: cookieStore.toString() },
  });

  if (res.status === 401) {
    return null;
  }

  if (!res.ok) {
    throw new Error("Failed to load the user");
  }

  const user: User = await res.json();
  return user;
}

export async function getMyMeetups(page?: string): Promise<MeetupsResponse> {
  const searchParams = new URLSearchParams();

  if (page) {
    searchParams.set("page", page);
  }

  const cookieStore = await cookies();
  const res = await fetch(
    `${process.env.API_URL}/users/me/meetups?${searchParams}`,
    { headers: { Cookie: cookieStore.toString() } },
  );

  if (!res.ok) {
    throw new Error("Failed to load your meetups");
  }

  const data: MeetupsResponse = await res.json();
  return data;
}
