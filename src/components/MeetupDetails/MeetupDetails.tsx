import { useEffect, useState } from "react";
import { Loader } from "@/components/Loader/Loader";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { MeetupInfo } from "@/components/MeetupInfo/MeetupInfo";
import { RegistrationForm } from "@/components/RegistrationForm/RegistrationForm";
import { fetchMeetupById } from "@/services/meetupsService";
import type { Meetup } from "@/types/meetup";
import styles from "./MeetupDetails.module.css";

type MeetupDetailsProps = {
  meetupId: string;
  onRegistered: (meetupId: string, seatsLeft: number) => void;
};

export function MeetupDetails({ meetupId, onRegistered }: MeetupDetailsProps) {
  const [meetup, setMeetup] = useState<Meetup | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    const loadMeetup = async () => {
      setMeetup(null);
      setError(null);

      try {
        const data = await fetchMeetupById(meetupId);
        if (!ignore) {
          setMeetup(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "Щось пішло не так");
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

  if (error) {
    return (
      <div className={styles.content}>
        <ErrorMessage text={error} />
      </div>
    );
  }

  if (!meetup) {
    return <Loader text="Завантажуємо мітап…" />;
  }

  return (
    <MeetupInfo meetup={meetup}>
      {meetup.seatsLeft > 0 && (
        <RegistrationForm
          meetupId={meetup.id}
          seatsLeft={meetup.seatsLeft}
          onRegistered={handleRegistered}
        />
      )}
    </MeetupInfo>
  );
}
