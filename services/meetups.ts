import type {
  Meetup,
  MeetupPayload,
  MeetupsQuery,
  MeetupsResponse,
} from "@/types/meetup";

type ErrorResponse = {
  message?: string;
};

export async function getMeetups(
  query: MeetupsQuery,
): Promise<MeetupsResponse> {
  const searchParams = new URLSearchParams();

  if (query.search) {
    searchParams.set("search", query.search);
  }

  if (query.category) {
    searchParams.set("category", query.category);
  }

  if (query.page) {
    searchParams.set("page", query.page);
  }

  const res = await fetch(`${process.env.API_URL}/meetups?${searchParams}`, {
    headers: { Authorization: `Bearer ${process.env.API_TOKEN}` },
  });

  if (!res.ok) {
    throw new Error("Failed to load meetups");
  }

  const data: MeetupsResponse = await res.json();
  return data;
}

export async function getMeetupById(id: string): Promise<Meetup | null> {
  const res = await fetch(`${process.env.API_URL}/meetups/${id}`, {
    headers: { Authorization: `Bearer ${process.env.API_TOKEN}` },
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

export async function createMeetup(payload: MeetupPayload): Promise<Meetup> {
  const res = await fetch(`${process.env.API_URL}/meetups`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.API_TOKEN}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData: ErrorResponse = await res.json();
    throw new Error(
      errorData.message ?? "Не вдалося створити мітап. Спробуйте ще раз.",
    );
  }

  const meetup: Meetup = await res.json();
  return meetup;
}

export async function deleteMeetup(id: string) {
  const res = await fetch(`${process.env.API_URL}/meetups/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${process.env.API_TOKEN}` },
  });

  if (!res.ok) {
    throw new Error("Failed to delete the meetup");
  }
}
