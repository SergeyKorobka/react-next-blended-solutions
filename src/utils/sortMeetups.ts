import type { Meetup, SortOption } from "@/types/meetup";

export function sortMeetups(meetups: Meetup[], sort: SortOption): Meetup[] {
  return meetups.toSorted((a, b) => {
    if (sort === "price") return a.price - b.price;
    if (sort === "-price") return b.price - a.price;
    return `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);
  });
}
