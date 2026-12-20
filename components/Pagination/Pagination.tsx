import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { MeetupsQuery } from "@/types/meetup";
import styles from "./Pagination.module.css";

type PaginationProps = {
  page: number;
  totalPages: number;
  filters: Omit<MeetupsQuery, "page">;
};

export function Pagination({ page, totalPages, filters }: PaginationProps) {
  const getPageUrl = (pageNumber: number) => {
    const params = new URLSearchParams();

    for (const [key, value] of Object.entries(filters)) {
      if (value) {
        params.set(key, value);
      }
    }

    if (pageNumber > 1) {
      params.set("page", String(pageNumber));
    }

    const queryString = params.toString();

    return queryString ? `/meetups?${queryString}` : "/meetups";
  };

  return (
    <nav className={styles.pagination} aria-label="Сторінки">
      {page > 1 ? (
        <Link className="button" href={getPageUrl(page - 1)}>
          <ChevronLeft size={18} aria-hidden />
          Назад
        </Link>
      ) : (
        <a className="button" role="link" aria-disabled="true">
          <ChevronLeft size={18} aria-hidden />
          Назад
        </a>
      )}
      <p className={styles.info}>
        <strong>{page}</strong> / {totalPages}
      </p>
      {page < totalPages ? (
        <Link className="button" href={getPageUrl(page + 1)}>
          Далі
          <ChevronRight size={18} aria-hidden />
        </Link>
      ) : (
        <a className="button" role="link" aria-disabled="true">
          Далі
          <ChevronRight size={18} aria-hidden />
        </a>
      )}
    </nav>
  );
}
