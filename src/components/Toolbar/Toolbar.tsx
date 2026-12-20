import { useId } from "react";
import type { SortOption } from "@/types/meetup";
import styles from "./Toolbar.module.css";

type ToolbarProps = {
  showSaved: boolean;
  onShowSavedChange: (value: boolean) => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
};

export function Toolbar({
  showSaved,
  onShowSavedChange,
  sort,
  onSortChange,
}: ToolbarProps) {
  const sortId = useId();

  return (
    <div className={styles.toolbar}>
      <label className={styles.toggle}>
        <input
          className={styles.checkbox}
          type="checkbox"
          checked={showSaved}
          onChange={(event) => onShowSavedChange(event.target.checked)}
        />
        Лише збережені
      </label>
      <div className={styles.sort}>
        <label htmlFor={sortId}>Сортування</label>
        <select
          id={sortId}
          className={styles.select}
          value={sort}
          onChange={(event) => onSortChange(event.target.value as SortOption)}
        >
          <option value="date">Спершу найближчі</option>
          <option value="price">Спершу дешевші</option>
          <option value="-price">Спершу дорожчі</option>
        </select>
      </div>
    </div>
  );
}
