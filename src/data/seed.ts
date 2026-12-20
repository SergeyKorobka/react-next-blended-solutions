import seed from "../../server/db.seed.json";
import type { Category, Meetup } from "@/types/meetup";

export const categories = seed.categories as Category[];

export const initialMeetups = seed.meetups as Meetup[];
