import { useEffect, useState } from "react";
import { Clock, Link as LinkIcon, MapPin, Ticket } from "lucide-react";
import { Loader } from "@/components/Loader/Loader";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { RegistrationForm } from "@/components/RegistrationForm/RegistrationForm";
import { fetchMeetupById } from "@/services/meetupsService";
import { formatDate, formatPrice } from "@/utils/format";
import type { Meetup } from "@/types/meetup";
import styles from "./MeetupDetails.module.css";

type MeetupDetailsProps = {
  meetupId: string;
  onRegistered: (meetupId: string, seatsLeft: number) => void;
};

export function MeetupDetails({ meetupId, onRegistered }: MeetupDetailsProps) {
  const [meetup, setMeetup] = useState<Meetup | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    const loadMeetup = async () => {
      setMeetup(null);
      setError(null);
      setIsLoading(true);

      try {
        const data = await fetchMeetupById(meetupId);
        if (!ignore) {
          setMeetup(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "Щось пішло не так");
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    loadMeetup();

    return () => {
      ignore = true;
    };
  }, [meetupId]);

  const handleRegistered = (seatsLeft: number) => {
    setMeetup((prev) => (prev ? { ...prev, seatsLeft } : prev));
    onRegistered(meetupId, seatsLeft);
  };

  if (isLoading) {
    return <Loader text="Завантажуємо мітап…" />;
  }

  if (error) {
    return (
      <div className={styles.content}>
        <ErrorMessage text={error} />
      </div>
    );
  }

  if (!meetup) {
    return null;
  }

  const isOnline = meetup.format === "online";

  return (
    <article>
      <img
        className={styles.cover}
        src={meetup.coverImage}
        alt={meetup.title}
      />
      <div className={styles.content}>
        <p className={styles.date}>{formatDate(meetup.date, meetup.time)}</p>
        <h2 className={styles.title}>{meetup.title}</h2>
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
            <img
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

        {meetup.seatsLeft > 0 ? (
          <RegistrationForm
            meetupId={meetup.id}
            seatsLeft={meetup.seatsLeft}
            onRegistered={handleRegistered}
          />
        ) : (
          <p className={styles.soldOut}>Місць немає</p>
        )}
      </div>
    </article>
  );
}
