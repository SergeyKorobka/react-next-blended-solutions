import styles from "./FilterInfo.module.css";

type FilterInfoProps = {
  count: number;
  canReset: boolean;
  onReset: () => void;
};

export function FilterInfo({ count, canReset, onReset }: FilterInfoProps) {
  return (
    <div className={styles.container}>
      <p>Знайдено мітапів: {count}</p>
      {canReset && (
        <button type="button" className={styles.reset} onClick={onReset}>
          Скинути фільтр
        </button>
      )}
    </div>
  );
}
