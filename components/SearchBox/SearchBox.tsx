"use client";

import { Search } from "lucide-react";
import { debounce, parseAsString, useQueryState } from "nuqs";
import styles from "./SearchBox.module.css";

export function SearchBox() {
  const [search, setSearch] = useQueryState(
    "search",
    parseAsString.withDefault("").withOptions({ shallow: false }),
  );
  const [, setPage] = useQueryState(
    "page",
    parseAsString.withOptions({ shallow: false }),
  );

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value, { limitUrlUpdates: debounce(300) });
    setPage(null, { limitUrlUpdates: debounce(300) });
  };

  return (
    <div className={styles.box}>
      <Search className={styles.icon} size={18} aria-hidden />
      <input
        className={`input ${styles.input}`}
        type="search"
        placeholder="Пошук за назвою, наприклад React"
        aria-label="Пошук мітапів"
        value={search}
        onChange={handleChange}
      />
    </div>
  );
}
