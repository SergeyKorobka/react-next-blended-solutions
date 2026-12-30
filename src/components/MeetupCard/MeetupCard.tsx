import { MapPin } from "lucide-react";
import type { Meetup } from "@/types/meetup";
import { formatDate } from "@/utils/formatDate";
import styles from "./MeetupCard.module.css";

type MeetupCardProps = {
  meetup: Meetup;
};

export function MeetupCard({ meetup }: MeetupCardProps) {
  return (
    <li className={styles.card}>
      <img
        className={styles.image}
        src={meetup.coverImage}
        alt={meetup.title}
      />
      <div className={styles.body}>
        <p className={styles.date}>{formatDate(meetup.date)}</p>
        <h2 className={styles.title}>{meetup.title}</h2>
        <p className={styles.description}>{meetup.description}</p>
        <p className={styles.city}>
          <MapPin size={16} aria-hidden />
          {meetup.city}
        </p>
      </div>
    </li>
  );
}
