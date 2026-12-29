import clsx from "clsx";
import { Check, Heart, MapPin, Wifi } from "lucide-react";
import type { Meetup } from "@/types/meetup";
import { formatDate, formatPrice } from "@/utils/format";
import styles from "./MeetupCard.module.css";

type MeetupCardProps = {
  meetup: Meetup;
  isSaved: boolean;
  isJoined: boolean;
  onToggleSave: (id: string) => void;
  onJoin: (id: string) => void;
};

export function MeetupCard({
  meetup,
  isSaved,
  isJoined,
  onToggleSave,
  onJoin,
}: MeetupCardProps) {
  const isSoldOut = meetup.seatsLeft === 0;
  const isOnline = meetup.format === "online";

  return (
    <li className={styles.card}>
      <div className={styles.cover}>
        <img
          className={styles.image}
          src={meetup.coverImage}
          alt={meetup.title}
          loading="lazy"
        />
        {isSoldOut && <span className={styles.badge}>Sold out</span>}
        <button
          type="button"
          className={clsx(styles.save, isSaved && styles.saved)}
          aria-pressed={isSaved}
          aria-label={isSaved ? "Прибрати зі збережених" : "Зберегти мітап"}
          onClick={() => onToggleSave(meetup.id)}
        >
          <Heart size={18} aria-hidden />
        </button>
      </div>

      <div className={styles.body}>
        <p className={styles.date}>{formatDate(meetup.date, meetup.time)}</p>
        <h3 className={styles.title}>{meetup.title}</h3>
        <p className={styles.place}>
          {isOnline ? (
            <Wifi size={16} aria-hidden />
          ) : (
            <MapPin size={16} aria-hidden />
          )}
          {isOnline ? "Онлайн" : meetup.city}
        </p>

        <div className={styles.speaker}>
          {meetup.speaker.avatar && (
            <img
              className={styles.avatar}
              src={meetup.speaker.avatar}
              alt={meetup.speaker.name}
              width={36}
              height={36}
              loading="lazy"
            />
          )}
          <div>
            <p className={styles.speakerName}>{meetup.speaker.name}</p>
            <p className={styles.speakerRole}>{meetup.speaker.role}</p>
          </div>
        </div>

        <div className={styles.footer}>
          <div>
            <p className={styles.price}>{formatPrice(meetup.price)}</p>
            <p className={styles.seats}>
              {isSoldOut
                ? "Місць немає"
                : `Залишилось місць: ${meetup.seatsLeft}`}
            </p>
          </div>
          <button
            type="button"
            className={clsx(styles.join, isJoined && styles.joined)}
            disabled={isSoldOut || isJoined}
            onClick={() => onJoin(meetup.id)}
          >
            {isJoined && <Check size={16} aria-hidden />}
            {isJoined ? "Ви записані" : "Приєднатися"}
          </button>
        </div>
      </div>
    </li>
  );
}
