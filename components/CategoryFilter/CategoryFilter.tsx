"use client";

import clsx from "clsx";
import { parseAsString, useQueryState } from "nuqs";
import type { Category } from "@/types/meetup";
import styles from "./CategoryFilter.module.css";

type CategoryFilterProps = {
  categories: Category[];
};

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const [category, setCategory] = useQueryState(
    "category",
    parseAsString
      .withDefault("")
      .withOptions({ shallow: false, history: "push" }),
  );
  const [, setPage] = useQueryState(
    "page",
    parseAsString.withOptions({ shallow: false }),
  );

  const selectCategory = (value: string) => {
    setCategory(value || null);
    setPage(null);
  };

  const options = [{ id: "", name: "Усі" }, ...categories];

  return (
    <div className={styles.filter} role="group" aria-label="Категорії">
      {options.map((option) => (
        <button
          key={option.id || "all"}
          type="button"
          className={clsx(styles.chip, category === option.id && styles.active)}
          aria-pressed={category === option.id}
          onClick={() => selectCategory(option.id)}
        >
          {option.name}
        </button>
      ))}
    </div>
  );
}
