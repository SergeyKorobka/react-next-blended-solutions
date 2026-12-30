import styles from "./EmptyState.module.css";

export function EmptyState() {
  return (
    <div className={styles.empty}>
      <p className={styles.code}>[]</p>
      <h2 className={styles.title}>Нічого не знайдено</h2>
      <p className={styles.text}>Спробуйте змінити або скинути фільтр.</p>
    </div>
  );
}
