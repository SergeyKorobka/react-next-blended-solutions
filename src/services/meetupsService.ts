import type {
  Category,
  CategoryFilterValue,
  Meetup,
  NewMeetup,
} from "@/types/meetup";

const apiUrl = import.meta.env.VITE_API_URL;

type MeetupsResponse = {
  meetups: Meetup[];
};

export async function fetchCategories(): Promise<Category[]> {
  const res = await fetch(`${apiUrl}/categories`);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  const categories: Category[] = await res.json();
  return categories;
}

export async function fetchMeetups(
  category: CategoryFilterValue,
  search: string,
): Promise<Meetup[]> {
  const params = new URLSearchParams({ perPage: "24" });

  if (category !== "all") {
    params.set("category", category);
  }

  if (search) {
    params.set("search", search);
  }

  const res = await fetch(`${apiUrl}/meetups?${params}`, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  const data: MeetupsResponse = await res.json();
  return data.meetups;
}

export async function createMeetup(meetup: NewMeetup): Promise<Meetup> {
  const res = await fetch(`${apiUrl}/meetups`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
    },
    body: JSON.stringify(meetup),
  });

  if (!res.ok) {
    const { message }: { message: string } = await res.json();
    throw new Error(message);
  }

  const createdMeetup: Meetup = await res.json();
  return createdMeetup;
}
