import type {
  Category,
  Meetup,
  MeetupsQuery,
  MeetupsResponse,
  NewMeetup,
  NewRegistration,
  RegistrationResponse,
} from "@/types/meetup";

const apiUrl = import.meta.env.VITE_API_URL;
const apiToken = import.meta.env.VITE_API_TOKEN;

type ErrorResponse = {
  message?: string;
};

// Дістає текст помилки з відповіді сервера. Якщо тексту немає, повертає запасний.
async function getErrorMessage(res: Response, fallback: string) {
  const data: ErrorResponse = await res.json();
  return data.message ?? fallback;
}

// Зразок для решти функцій.
export async function fetchCategories(): Promise<Category[]> {
  const res = await fetch(`${apiUrl}/categories`, {
    headers: { Authorization: `Bearer ${apiToken}` },
  });

  if (!res.ok) {
    throw new Error(
      await getErrorMessage(res, "Не вдалося завантажити категорії"),
    );
  }

  const categories: Category[] = await res.json();
  return categories;
}

export async function fetchMeetups(query: MeetupsQuery): Promise<Meetup[]> {
  const params = new URLSearchParams({ perPage: "24", sort: query.sort });

  if (query.search) {
    params.set("search", query.search);
  }

  if (query.category !== "all") {
    params.set("category", query.category);
  }

  const res = await fetch(`${apiUrl}/meetups?${params}`, {
    headers: { Authorization: `Bearer ${apiToken}` },
  });

  if (!res.ok) {
    throw new Error(
      await getErrorMessage(res, "Не вдалося завантажити мітапи"),
    );
  }

  const data: MeetupsResponse = await res.json();
  return data.meetups;
}

export async function fetchMeetupById(id: string): Promise<Meetup> {
  const res = await fetch(`${apiUrl}/meetups/${id}`, {
    headers: { Authorization: `Bearer ${apiToken}` },
  });

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Не вдалося завантажити мітап"));
  }

  const meetup: Meetup = await res.json();
  return meetup;
}

export async function createMeetup(meetup: NewMeetup): Promise<Meetup> {
  const res = await fetch(`${apiUrl}/meetups`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiToken}`,
    },
    body: JSON.stringify(meetup),
  });

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Не вдалося створити мітап"));
  }

  const created: Meetup = await res.json();
  return created;
}

export async function createRegistration(
  meetupId: string,
  registration: NewRegistration,
): Promise<RegistrationResponse> {
  const res = await fetch(`${apiUrl}/meetups/${meetupId}/registrations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiToken}`,
    },
    body: JSON.stringify(registration),
  });

  if (!res.ok) {
    throw new Error(await getErrorMessage(res, "Не вдалося зареєструватися"));
  }

  const data: RegistrationResponse = await res.json();
  return data;
}
