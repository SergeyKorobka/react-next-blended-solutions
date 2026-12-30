import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import { DeleteButton } from "@/components/DeleteButton/DeleteButton";
import { formatDate } from "@/utils/formatDate";
import type { Meetup } from "@/types/meetup";
import styles from "./MeetupDetails.module.css";

type MeetupDetailsProps = {
  meetup: Meetup;
};

export function MeetupDetails({ meetup }: MeetupDetailsProps) {
  return (
    <article className={styles.details}>
      <Link className={styles.back} href="/meetups">
        <ArrowLeft size={16} aria-hidden />
        Усі мітапи
      </Link>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image підключимо на занятті 04 */}
      <img
        className={styles.cover}
        src={meetup.coverImage}
        alt={meetup.title}
      />
      <div className={styles.content}>
        <p className={styles.date}>{formatDate(meetup.date)}</p>
        <h1 className={styles.title}>{meetup.title}</h1>
        <p className={styles.city}>
          <MapPin size={16} aria-hidden />
          {meetup.city}
        </p>
        <p className={styles.description}>{meetup.description}</p>
        {meetup.isOwn && <DeleteButton meetupId={meetup.id} />}
      </div>
    </article>
  );
}
