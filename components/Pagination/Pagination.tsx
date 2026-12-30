import Link from "next/link";
import styles from "./Pagination.module.css";

type PaginationProps = {
  page: number;
  totalPages: number;
  search?: string;
  category?: string;
};

export function Pagination({
  page,
  totalPages,
  search,
  category,
}: PaginationProps) {
  const getPageUrl = (pageNumber: number) => {
    const params = new URLSearchParams();

    if (search) {
      params.set("search", search);
    }

    if (category) {
      params.set("category", category);
    }

    params.set("page", String(pageNumber));

    return `/meetups?${params}`;
  };

  return (
    <nav className={styles.pagination} aria-label="Сторінки">
      {page > 1 ? (
        <Link className="button" href={getPageUrl(page - 1)}>
          Назад
        </Link>
      ) : (
        <button type="button" className="button" disabled>
          Назад
        </button>
      )}
      <p className={styles.info}>
        <strong>{page}</strong> / {totalPages}
      </p>
      {page < totalPages ? (
        <Link className="button" href={getPageUrl(page + 1)}>
          Далі
        </Link>
      ) : (
        <button type="button" className="button" disabled>
          Далі
        </button>
      )}
    </nav>
  );
}
