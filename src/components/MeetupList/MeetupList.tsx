import { MeetupCard } from "@/components/MeetupCard/MeetupCard";
import type { Meetup } from "@/types/meetup";
import styles from "./MeetupList.module.css";

type MeetupListProps = {
  meetups: Meetup[];
  savedIds: string[];
  joinedIds: string[];
  onToggleSave: (id: string) => void;
  onOpen: (id: string) => void;
};

export function MeetupList({
  meetups,
  savedIds,
  joinedIds,
  onToggleSave,
  onOpen,
}: MeetupListProps) {
  return (
    <ul className={styles.list}>
      {meetups.map((meetup) => (
        <MeetupCard
          key={meetup.id}
          meetup={meetup}
          isSaved={savedIds.includes(meetup.id)}
          isJoined={joinedIds.includes(meetup.id)}
          onToggleSave={onToggleSave}
          onOpen={onOpen}
        />
      ))}
    </ul>
  );
}
