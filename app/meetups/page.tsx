import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchBox } from "@/components/SearchBox/SearchBox";
import { CategoryFilter } from "@/components/CategoryFilter/CategoryFilter";
import { MeetupList } from "@/components/MeetupList/MeetupList";
import { Pagination } from "@/components/Pagination/Pagination";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { getMeetups } from "@/services/meetups";
import { getCategories } from "@/services/categories";
import { getSearchParam } from "@/utils/getSearchParam";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Афіша",
};

export default function MeetupsPage({ searchParams }: PageProps<"/meetups">) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Афіша IT-мітапів</h1>
      <Suspense
        fallback={<MessagePanel text="Завантажуємо мітапи…" role="status" />}
      >
        <MeetupsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

type MeetupsContentProps = Pick<PageProps<"/meetups">, "searchParams">;

async function MeetupsContent({ searchParams }: MeetupsContentProps) {
  const query = await searchParams;
  const search = getSearchParam(query.search);
  const category = getSearchParam(query.category);
  const requestedPage = getSearchParam(query.page);

  const [{ meetups, page, totalPages, totalItems }, categories] =
    await Promise.all([
      getMeetups({ search, category, page: requestedPage }),
      getCategories(),
    ]);

  return (
    <>
      <SearchBox />
      <CategoryFilter categories={categories} />
      <p className={styles.total}>Знайдено мітапів: {totalItems}</p>
      {meetups.length > 0 ? (
        <MeetupList meetups={meetups} />
      ) : (
        <MessagePanel
          title="Нічого не знайдено"
          text="Спробуйте інший запит або категорію."
          role="status"
        />
      )}
      {totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          search={search}
          category={category}
        />
      )}
    </>
  );
}
