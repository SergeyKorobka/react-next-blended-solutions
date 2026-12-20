import { MeetupCard } from "@/components/MeetupCard/MeetupCard";
import type { Meetup } from "@/types/meetup";
import styles from "./MeetupList.module.css";

type MeetupListProps = {
  meetups: Meetup[];
  savedIds: string[];
  joinedIds: string[];
  onToggleSave: (id: string) => void;
  onJoin: (id: string) => void;
};

export function MeetupList({
  meetups,
  savedIds,
  joinedIds,
  onToggleSave,
  onJoin,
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
          onJoin={onJoin}
        />
      ))}
    </ul>
  );
}
