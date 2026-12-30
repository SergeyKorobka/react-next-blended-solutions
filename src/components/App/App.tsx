import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { CategoryFilter } from "@/components/CategoryFilter/CategoryFilter";
import { FilterInfo } from "@/components/FilterInfo/FilterInfo";
import { MeetupList } from "@/components/MeetupList/MeetupList";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { Loader } from "@/components/Loader/Loader";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { Modal } from "@/components/Modal/Modal";
import { CreateMeetupForm } from "@/components/CreateMeetupForm/CreateMeetupForm";
import { fetchCategories, fetchMeetups } from "@/services/meetupsService";
import type { Category, CategoryFilterValue, Meetup } from "@/types/meetup";
import styles from "./App.module.css";

export function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState<CategoryFilterValue>("all");

  const [meetups, setMeetups] = useState<Meetup[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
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
        const data = await fetchMeetups(category, search);
        setMeetups(data);
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadMeetups();
  }, [category, search]);

  const resetFilters = () => {
    setCategory("all");
    setSearch("");
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const addMeetup = (meetup: Meetup) => {
    setMeetups((prev) => [meetup, ...prev]);
    closeModal();
    toast.success(`Мітап «${meetup.title}» створено`);
  };

  return (
    <div className={styles.app}>
      <Header onCreateClick={openModal} />
      <main className={styles.main}>
        <div className={styles.heading}>
          <h1 className={styles.title}>Афіша IT-мітапів</h1>
          <p className={styles.subtitle}>
            Зустрічі для розробників, дизайнерів і всіх, хто росте в IT.
          </p>
        </div>
        <SearchBar onSubmit={setSearch} />
        <CategoryFilter
          categories={categories}
          value={category}
          onChange={setCategory}
        />
        <FilterInfo
          count={meetups.length}
          search={search}
          canReset={category !== "all" || search !== ""}
          onReset={resetFilters}
        />
        {isLoading && <Loader />}
        {isError && <ErrorMessage />}
        {meetups.length > 0 && <MeetupList meetups={meetups} />}
        {!isLoading && !isError && meetups.length === 0 && <EmptyState />}
      </main>
      <Footer />
      {isModalOpen && (
        <Modal onClose={closeModal}>
          <CreateMeetupForm categories={categories} onCreated={addMeetup} />
        </Modal>
      )}
      <Toaster theme="dark" position="top-center" />
    </div>
  );
}
