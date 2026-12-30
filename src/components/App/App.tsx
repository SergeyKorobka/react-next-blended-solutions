import { useState } from "react";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { CategoryFilter } from "@/components/CategoryFilter/CategoryFilter";
import { Toolbar } from "@/components/Toolbar/Toolbar";
import { MeetupList } from "@/components/MeetupList/MeetupList";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { categories, initialMeetups } from "@/data/seed";
import { countBy } from "@/utils/countBy";
import { sortMeetups } from "@/utils/sortMeetups";
import type { CategoryFilterValue, Meetup, SortOption } from "@/types/meetup";
import styles from "./App.module.css";

export function App() {
  const [meetups, setMeetups] = useState<Meetup[]>(initialMeetups);
  const [category, setCategory] = useState<CategoryFilterValue>("all");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSaved, setShowSaved] = useState(false);
  const [joinedIds, setJoinedIds] = useState<string[]>([]);
  const [sort, setSort] = useState<SortOption>("date");

  const meetupsToCount = showSaved
    ? meetups.filter((meetup) => savedIds.includes(meetup.id))
    : meetups;

  const counts = countBy(meetupsToCount, (meetup) => meetup.category);

  const filteredMeetups = meetups.filter((meetup) => {
    const matchesCategory = category === "all" || meetup.category === category;
    const matchesSaved = !showSaved || savedIds.includes(meetup.id);

    return matchesCategory && matchesSaved;
  });

  const sortedMeetups = sortMeetups(filteredMeetups, sort);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id)
        ? prev.filter((savedId) => savedId !== id)
        : [...prev, id],
    );
  };

  const joinMeetup = (id: string) => {
    setMeetups((prev) =>
      prev.map((meetup) =>
        meetup.id === id && meetup.seatsLeft > 0
          ? { ...meetup, seatsLeft: meetup.seatsLeft - 1 }
          : meetup,
      ),
    );
    setJoinedIds((prev) => [...prev, id]);
  };

  return (
    <div className={styles.app}>
      <Header savedCount={savedIds.length} joinedCount={joinedIds.length} />
      <main className={styles.main}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Афіша IT-мітапів</h1>
          <p className={styles.subtitle}>
            Онлайн і офлайн-зустрічі для розробників, дизайнерів і всіх, хто
            росте в IT.
          </p>
        </div>
        <CategoryFilter
          categories={categories}
          counts={counts}
          total={meetupsToCount.length}
          value={category}
          onChange={setCategory}
        />
        <Toolbar
          showSaved={showSaved}
          onShowSavedChange={setShowSaved}
          sort={sort}
          onSortChange={setSort}
        />
        {filteredMeetups.length > 0 ? (
          <MeetupList
            meetups={sortedMeetups}
            savedIds={savedIds}
            joinedIds={joinedIds}
            onToggleSave={toggleSave}
            onJoin={joinMeetup}
          />
        ) : (
          <EmptyState
            title="Нічого не знайдено"
            text="Спробуйте іншу категорію або вимкніть фільтр «Лише збережені»."
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
