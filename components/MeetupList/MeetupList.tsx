import { MeetupCard } from "@/components/MeetupCard/MeetupCard";
import type { Meetup } from "@/types/meetup";
import styles from "./MeetupList.module.css";

type MeetupListProps = {
  meetups: Meetup[];
};

export function MeetupList({ meetups }: MeetupListProps) {
  return (
    <ul className={styles.list}>
      {meetups.map((meetup, index) => (
        <MeetupCard key={meetup.id} meetup={meetup} preload={index === 0} />
      ))}
    </ul>
  );
}
