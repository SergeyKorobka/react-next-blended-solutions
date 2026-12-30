import { useState } from "react";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { CategoryFilter } from "@/components/CategoryFilter/CategoryFilter";
import { FilterInfo } from "@/components/FilterInfo/FilterInfo";
import { MeetupList } from "@/components/MeetupList/MeetupList";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { categories, meetups } from "@/data/meetups";
import type { CategoryFilterValue } from "@/types/meetup";
import styles from "./App.module.css";

export function App() {
  const [category, setCategory] = useState<CategoryFilterValue>("all");

  const filteredMeetups =
    category === "all"
      ? meetups
      : meetups.filter((meetup) => meetup.category === category);

  const resetFilter = () => {
    setCategory("all");
  };

  return (
    <div className={styles.app}>
      <Header />
      <main className={styles.main}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Афіша IT-мітапів</h1>
          <p className={styles.subtitle}>
            Зустрічі для розробників, дизайнерів і всіх, хто росте в IT.
          </p>
        </div>
        <CategoryFilter
          categories={categories}
          value={category}
          onChange={setCategory}
        />
        <FilterInfo
          count={filteredMeetups.length}
          canReset={category !== "all"}
          onReset={resetFilter}
        />
        {filteredMeetups.length > 0 ? (
          <MeetupList meetups={filteredMeetups} />
        ) : (
          <EmptyState />
        )}
      </main>
      <Footer />
    </div>
  );
}
