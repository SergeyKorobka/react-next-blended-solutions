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
  isOwn: boolean; // мітап створили ви
};

export type NewMeetup = Omit<Meetup, "id" | "coverImage" | "isOwn">;

export type MeetupsQuery = {
  search?: string;
  category?: string;
  page?: string;
};

export type MeetupsResponse = {
  meetups: Meetup[];
  page: number;
  totalPages: number;
  totalItems: number;
};
