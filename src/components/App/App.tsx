import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { CategoryFilter } from "@/components/CategoryFilter/CategoryFilter";
import { Toolbar } from "@/components/Toolbar/Toolbar";
import { MeetupList } from "@/components/MeetupList/MeetupList";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { Loader } from "@/components/Loader/Loader";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { Modal } from "@/components/Modal/Modal";
import { MeetupDetails } from "@/components/MeetupDetails/MeetupDetails";
import { CreateMeetupForm } from "@/components/CreateMeetupForm/CreateMeetupForm";
import { fetchCategories, fetchMeetups } from "@/services/meetupsService";
import type {
  Category,
  CategoryFilterValue,
  Meetup,
  SortOption,
} from "@/types/meetup";
import styles from "./App.module.css";

export function App() {
  const [meetups, setMeetups] = useState<Meetup[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilterValue>("all");
  const [sort, setSort] = useState<SortOption>("date");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSaved, setShowSaved] = useState(false);
  const [joinedIds, setJoinedIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Зразок ефекту із запитом: категорії завантажуються один раз.
  useEffect(() => {
    const loadCategories = async () => {
      try {
        setCategories(await fetchCategories());
      } catch {
        toast.error("Не вдалося завантажити категорії");
      }
    };

    loadCategories();
  }, []);

  useEffect(() => {
    const loadMeetups = async () => {
      setMeetups([]);
      setIsError(false);
      setIsLoading(true);

      try {
        const data = await fetchMeetups({ search: query, category, sort });
        setMeetups(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadMeetups();
  }, [query, category, sort]);

  const filteredMeetups = showSaved
    ? meetups.filter((meetup) => savedIds.includes(meetup.id))
    : meetups;

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id)
        ? prev.filter((savedId) => savedId !== id)
        : [...prev, id],
    );
  };

  const handleSearch = (value: string) => {
    setQuery(value);
    setCategory("all");
  };

  const resetSearch = () => {
    setQuery("");
  };

  // Викликає форма створення, коли сервер зберіг мітап.
  const handleCreated = (meetup: Meetup) => {
    setMeetups((prev) => [meetup, ...prev]);
    setIsCreateOpen(false);
    toast.success(`Мітап «${meetup.title}» створено`);
  };

  // Викликає вікно з деталями після реєстрації (додаткова задача).
  const handleRegistered = (meetupId: string, seatsLeft: number) => {
    setMeetups((prev) =>
      prev.map((meetup) =>
        meetup.id === meetupId ? { ...meetup, seatsLeft } : meetup,
      ),
    );
    setJoinedIds((prev) =>
      prev.includes(meetupId) ? prev : [...prev, meetupId],
    );
  };

  return (
    <div className={styles.app}>
      <Header
        savedCount={savedIds.length}
        joinedCount={joinedIds.length}
        onCreateClick={() => setIsCreateOpen(true)}
      />
      <main className={styles.main}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Афіша IT-мітапів</h1>
          <p className={styles.subtitle}>
            Онлайн і офлайн-зустрічі для розробників, дизайнерів і всіх, хто
            росте в IT.
          </p>
        </div>
        <SearchBar onSubmit={handleSearch} />
        {query && (
          <p className={styles.searchInfo}>
            Результати за запитом «{query}»{" "}
            <button
              type="button"
              className={styles.reset}
              onClick={resetSearch}
            >
              Скинути пошук
            </button>
          </p>
        )}
        <CategoryFilter
          categories={categories}
          value={category}
          onChange={setCategory}
        />
        <Toolbar
          showSaved={showSaved}
          onShowSavedChange={setShowSaved}
          sort={sort}
          onSortChange={setSort}
        />
        {isLoading && <Loader />}
        {isError && <ErrorMessage />}
        {!isLoading && !isError && filteredMeetups.length === 0 && (
          <EmptyState
            title="Нічого не знайдено"
            text="Спробуйте інший запит чи категорію або вимкніть фільтр «Лише збережені»."
          />
        )}
        {filteredMeetups.length > 0 && (
          <MeetupList
            meetups={filteredMeetups}
            savedIds={savedIds}
            joinedIds={joinedIds}
            onToggleSave={toggleSave}
            onOpen={setSelectedId}
          />
        )}
      </main>
      <Footer />

      {selectedId && (
        <Modal label="Деталі мітапу" onClose={() => setSelectedId(null)}>
          <MeetupDetails
            meetupId={selectedId}
            onRegistered={handleRegistered}
          />
        </Modal>
      )}

      {isCreateOpen && (
        <Modal label="Створення мітапу" onClose={() => setIsCreateOpen(false)}>
          <CreateMeetupForm categories={categories} onCreated={handleCreated} />
        </Modal>
      )}

      <Toaster theme="dark" position="top-center" />
    </div>
  );
}
