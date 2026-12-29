import Image from "next/image";
import Link from "next/link";
import { MapPin, Wifi } from "lucide-react";
import type { Meetup } from "@/types/meetup";
import { formatDate, formatPrice } from "@/utils/format";
import styles from "./MeetupCard.module.css";

type MeetupCardProps = {
  meetup: Meetup;
  preload?: boolean;
};

export function MeetupCard({ meetup, preload = false }: MeetupCardProps) {
  const isSoldOut = meetup.seatsLeft === 0;
  const isOnline = meetup.format === "online";

  return (
    <li className={styles.card}>
      <div className={styles.cover}>
        <Image
          className={styles.image}
          src={meetup.coverImage}
          alt={meetup.title}
          width={1200}
          height={630}
          sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 380px"
          preload={preload}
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
