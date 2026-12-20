import { Suspense } from "react";
import Link from "next/link";
import { MeetupList } from "@/components/MeetupList/MeetupList";
import { SearchBox } from "@/components/SearchBox/SearchBox";
import { CategoryFilter } from "@/components/CategoryFilter/CategoryFilter";
import { Pagination } from "@/components/Pagination/Pagination";
import { MessagePanel } from "@/components/MessagePanel/MessagePanel";
import { getMeetups } from "@/services/meetups";
import { getCategories } from "@/services/categories";
import { getSearchParam } from "@/utils/getSearchParam";
import type { Metadata } from "next";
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
  const filters = { search, category };

  const [{ meetups, page, totalPages, totalItems }, categories] =
    await Promise.all([
      getMeetups({ ...filters, page: requestedPage }),
      getCategories(),
    ]);

  return (
    <>
      <div className={styles.filters}>
        <SearchBox />
        <CategoryFilter categories={categories} />
      </div>
      <p className={styles.total}>Знайдено мітапів: {totalItems}</p>
      {meetups.length > 0 ? (
        <MeetupList meetups={meetups} />
      ) : (
        <MessagePanel
          title="Нічого не знайдено"
          text="Спробуйте інший запит чи категорію або створіть свій мітап."
          role="status"
        >
          <Link className="button buttonPrimary" href="/meetups/new">
            Створити мітап
          </Link>
        </MessagePanel>
      )}
      {meetups.length > 0 && totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} filters={filters} />
      )}
    </>
  );
}
