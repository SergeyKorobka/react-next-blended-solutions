export type CategoryId =
  "frontend" | "backend" | "ai" | "devops" | "design" | "career";

export type Category = {
  id: CategoryId;
  name: string;
};

export type MeetupFormat = "online" | "offline";

export type Speaker = {
  name: string;
  role: string;
  avatar: string | null;
};

export type Meetup = {
  readonly id: string;
  title: string;
  description: string;
  category: CategoryId;
  format: MeetupFormat;
  city: string | null;
  address: string | null;
  link: string | null;
  date: string;
  time: string;
  durationMin: number;
  price: number;
  capacity: number;
  seatsLeft: number;
  speaker: Speaker;
  coverImage: string;
  tags: string[];
  isOwn: boolean;
  createdAt: string;
};

export type MeetupsQuery = {
  search?: string;
  category?: string;
  page?: string;
};

export type MeetupsResponse = {
  meetups: Meetup[];
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
};

export type MeetupPayload = Omit<
  Meetup,
  "id" | "seatsLeft" | "coverImage" | "createdAt" | "isOwn" | "speaker"
> & {
  speaker: Omit<Speaker, "avatar">;
};
