import { cookies } from "next/headers";
import type {
  Meetup,
  MeetupsQuery,
  MeetupsResponse,
  NewMeetup,
} from "@/types/meetup";

export async function getMeetups(
  query: MeetupsQuery,
): Promise<MeetupsResponse> {
  const params = new URLSearchParams();

  if (query.search) {
    params.set("search", query.search);
  }

  if (query.category) {
    params.set("category", query.category);
  }

  if (query.page) {
    params.set("page", query.page);
  }

  const cookieStore = await cookies();

  const res = await fetch(`${process.env.API_URL}/meetups?${params}`, {
    headers: { Cookie: cookieStore.toString() },
  });

  if (!res.ok) {
    throw new Error("Failed to load meetups");
  }

  const data: MeetupsResponse = await res.json();
  return data;
}

export async function getMeetupById(id: string): Promise<Meetup | null> {
  const cookieStore = await cookies();

  const res = await fetch(`${process.env.API_URL}/meetups/${id}`, {
    headers: { Cookie: cookieStore.toString() },
  });

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error("Failed to load the meetup");
  }

  const meetup: Meetup = await res.json();
  return meetup;
}

export async function createMeetup(newMeetup: NewMeetup): Promise<Meetup> {
  const cookieStore = await cookies();

  const res = await fetch(`${process.env.API_URL}/meetups`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieStore.toString(),
    },
    body: JSON.stringify(newMeetup),
  });

  if (!res.ok) {
    const { message }: { message: string } = await res.json();
    throw new Error(message);
  }

  const meetup: Meetup = await res.json();
  return meetup;
}

export async function deleteMeetup(id: string) {
  const cookieStore = await cookies();

  const res = await fetch(`${process.env.API_URL}/meetups/${id}`, {
    method: "DELETE",
    headers: { Cookie: cookieStore.toString() },
  });

  if (!res.ok) {
    throw new Error("Failed to delete the meetup");
  }
}
