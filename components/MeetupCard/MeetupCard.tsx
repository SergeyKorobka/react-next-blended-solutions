import Link from "next/link";
import { MapPin, Wifi } from "lucide-react";
import type { Meetup } from "@/types/meetup";
import { formatDate, formatPrice } from "@/utils/format";
import styles from "./MeetupCard.module.css";

type MeetupCardProps = {
  meetup: Meetup;
};

export function MeetupCard({ meetup }: MeetupCardProps) {
  const isSoldOut = meetup.seatsLeft === 0;
  const isOnline = meetup.format === "online";

  return (
    <li className={styles.card}>
      <div className={styles.cover}>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image підключимо на занятті 04 */}
        <img
          className={styles.image}
          src={meetup.coverImage}
          alt={meetup.title}
          loading="lazy"
        />
        {isSoldOut && <span className={styles.badge}>Sold out</span>}
        {meetup.isOwn && (
          <span className={`${styles.badge} ${styles.ownBadge}`}>
            Ваш мітап
          </span>
        )}
      </div>

      <div className={styles.body}>
        <p className={styles.date}>{formatDate(meetup.date, meetup.time)}</p>
        <h3 className={styles.title}>
          <Link className={styles.link} href={`/meetups/${meetup.id}`}>
            {meetup.title}
          </Link>
        </h3>
        <p className={styles.place}>
          {isOnline ? (
            <Wifi size={16} aria-hidden />
          ) : (
            <MapPin size={16} aria-hidden />
          )}
          {isOnline ? "Онлайн" : meetup.city}
        </p>

        <div className={styles.footer}>
          <p className={styles.speaker}>{meetup.speaker.name}</p>
          <p className={styles.price}>{formatPrice(meetup.price)}</p>
        </div>
      </div>
    </li>
  );
}
