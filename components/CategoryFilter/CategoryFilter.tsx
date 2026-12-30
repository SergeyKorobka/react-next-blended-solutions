"use client";

import clsx from "clsx";
import { parseAsString, useQueryState } from "nuqs";
import type { Category } from "@/types/meetup";
import styles from "./CategoryFilter.module.css";

type CategoryFilterProps = {
  categories: Category[];
};

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const [activeCategory, setActiveCategory] = useQueryState(
    "category",
    parseAsString.withDefault("").withOptions({ shallow: false }),
  );
  const [, setPage] = useQueryState(
    "page",
    parseAsString.withOptions({ shallow: false }),
  );

  const handleClick = (value: string | null) => {
    setActiveCategory(value);
    setPage(null);
  };

  return (
    <div className={styles.filter}>
      <button
        type="button"
        className={clsx(styles.chip, activeCategory === "" && styles.active)}
        onClick={() => handleClick(null)}
      >
        Усі
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={clsx(
            styles.chip,
            activeCategory === category.id && styles.active,
          )}
          onClick={() => handleClick(category.id)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
