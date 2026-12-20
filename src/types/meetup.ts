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
  createdAt: string;
};

export type CategoryFilterValue = CategoryId | "all";

export type SortOption = "date" | "price" | "-price";

export type MeetupsQuery = {
  search: string;
  category: CategoryFilterValue;
  sort: SortOption;
};

export type MeetupsResponse = {
  meetups: Meetup[];
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
};

export type NewMeetup = Omit<
  Meetup,
  "id" | "seatsLeft" | "coverImage" | "createdAt" | "speaker"
> & {
  speaker: Omit<Speaker, "avatar">;
};

export type Registration = {
  id: string;
  meetupId: string;
  name: string;
  email: string;
  tickets: number;
  createdAt: string;
};

export type NewRegistration = Pick<Registration, "name" | "email" | "tickets">;

export type RegistrationResponse = {
  registration: Registration;
  seatsLeft: number;
};
