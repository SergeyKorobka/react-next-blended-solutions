import styles from "./FilterInfo.module.css";

type FilterInfoProps = {
  count: number;
  search: string;
  canReset: boolean;
  onReset: () => void;
};

export function FilterInfo({
  count,
  search,
  canReset,
  onReset,
}: FilterInfoProps) {
  return (
    <div className={styles.container}>
      <p>Знайдено мітапів: {count}</p>
      {search && <p>Запит: «{search}»</p>}
      {canReset && (
        <button type="button" className={styles.reset} onClick={onReset}>
          Скинути фільтр
        </button>
      )}
    </div>
  );
}
