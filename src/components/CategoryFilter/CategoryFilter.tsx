import clsx from "clsx";
import type { Category, CategoryFilterValue } from "@/types/meetup";
import styles from "./CategoryFilter.module.css";

type CategoryFilterProps = {
  categories: Category[];
  counts: Record<string, number>;
  total: number;
  value: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
};

export function CategoryFilter({
  categories,
  counts,
  total,
  value,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className={styles.filter} role="group" aria-label="Категорії">
      <button
        type="button"
        className={clsx(styles.chip, value === "all" && styles.active)}
        aria-pressed={value === "all"}
        onClick={() => onChange("all")}
      >
        Усі <span className={styles.count}>{total}</span>
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={clsx(styles.chip, value === category.id && styles.active)}
          aria-pressed={value === category.id}
          onClick={() => onChange(category.id)}
        >
          {category.name}{" "}
          <span className={styles.count}>{counts[category.id] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
