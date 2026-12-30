import clsx from "clsx";
import type { Category, CategoryFilterValue } from "@/types/meetup";
import styles from "./CategoryFilter.module.css";

type CategoryFilterProps = {
  categories: Category[];
  value: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
};

export function CategoryFilter({
  categories,
  value,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className={styles.filter}>
      <button
        type="button"
        className={clsx(styles.chip, value === "all" && styles.active)}
        onClick={() => onChange("all")}
      >
        Усі
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={clsx(styles.chip, value === category.id && styles.active)}
          onClick={() => onChange(category.id)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
