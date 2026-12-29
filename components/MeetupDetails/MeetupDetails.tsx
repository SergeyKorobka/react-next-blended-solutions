import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  Pencil,
  Link as LinkIcon,
  MapPin,
  Ticket,
} from "lucide-react";
import { DeleteButton } from "@/components/DeleteButton/DeleteButton";
import { formatDate, formatPrice } from "@/utils/format";
import type { Meetup } from "@/types/meetup";
import styles from "./MeetupDetails.module.css";

type MeetupDetailsProps = {
  meetup: Meetup;
};

export function MeetupDetails({ meetup }: MeetupDetailsProps) {
  const isOnline = meetup.format === "online";

  return (
    <article className={styles.details}>
      <Link className={styles.back} href="/meetups">
        <ArrowLeft size={16} aria-hidden />
        Усі мітапи
      </Link>
      <Image
        className={styles.cover}
        src={meetup.coverImage}
        alt={meetup.title}
        width={1200}
        height={630}
        sizes="(max-width: 800px) 100vw, 760px"
        preload
      />
      <div className={styles.content}>
        <p className={styles.date}>{formatDate(meetup.date, meetup.time)}</p>
        <h1 className={styles.title}>{meetup.title}</h1>
        <p className={styles.description}>{meetup.description}</p>

        <ul className={styles.facts}>
          <li className={styles.fact}>
            <Clock size={16} aria-hidden />
            {meetup.durationMin} хв
          </li>
          <li className={styles.fact}>
            {isOnline ? (
              <LinkIcon size={16} aria-hidden />
            ) : (
              <MapPin size={16} aria-hidden />
            )}
            {isOnline
              ? "Онлайн-трансляція"
              : `${meetup.city}, ${meetup.address}`}
          </li>
          <li className={styles.fact}>
            <Ticket size={16} aria-hidden />
            {formatPrice(meetup.price)} · місць: {meetup.seatsLeft} з{" "}
            {meetup.capacity}
          </li>
        </ul>

        <div className={styles.speaker}>
          {meetup.speaker.avatar && (
            <Image
              className={styles.avatar}
              src={meetup.speaker.avatar}
              alt={meetup.speaker.name}
              width={56}
              height={56}
            />
          )}
          <div>
            <p className={styles.speakerName}>{meetup.speaker.name}</p>
            <p className={styles.speakerRole}>{meetup.speaker.role}</p>
          </div>
        </div>

        {meetup.tags.length > 0 && (
          <ul className={styles.tags}>
            {meetup.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                #{tag}
              </li>
            ))}
          </ul>
        )}

        {meetup.isOwn && (
          <div className={styles.actions}>
            <Link className="button" href={`/meetups/${meetup.id}/edit`}>
              <Pencil size={18} aria-hidden />
              Редагувати
            </Link>
            <DeleteButton meetupId={meetup.id} />
          </div>
        )}
      </div>
    </article>
  );
}
