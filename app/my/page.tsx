import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { MeetupList } from "@/components/MeetupList/MeetupList";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { getMyMeetups } from "@/services/users";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Мої мітапи",
};

export default function MyMeetupsPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Мої мітапи</h1>
      <Suspense fallback={<MessagePanel text="Завантажуємо…" role="status" />}>
        <MyMeetupsContent />
      </Suspense>
    </div>
  );
}

async function MyMeetupsContent() {
  const { meetups, totalItems } = await getMyMeetups();

  if (meetups.length === 0) {
    return (
      <MessagePanel
        title="Ви ще не створили жодного мітапу"
        text="Розкажіть про свою тему — колеги прийдуть послухати."
        role="status"
      >
        <Link className="button buttonPrimary" href="/meetups/new">
          Створити мітап
        </Link>
      </MessagePanel>
    );
  }

  return (
    <>
      <p className={styles.total}>Створено мітапів: {totalItems}</p>
      <MeetupList meetups={meetups} />
    </>
  );
}
