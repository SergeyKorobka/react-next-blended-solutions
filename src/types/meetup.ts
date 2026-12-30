export type CategoryId = "frontend" | "backend" | "ai" | "devops" | "design";

export type Category = {
  id: CategoryId;
  name: string;
};

export type Meetup = {
  id: string;
  title: string;
  description: string;
  category: CategoryId;
  date: string;
  city: string;
  coverImage: string;
};

export type CategoryFilterValue = CategoryId | "all";

// Дані нового мітапу: id і обкладинку додає сервер.
export type NewMeetup = Omit<Meetup, "id" | "coverImage">;
