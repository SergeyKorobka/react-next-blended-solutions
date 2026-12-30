import styles from "./Loader.module.css";

export function Loader() {
  return (
    <p className={styles.loader} role="status">
      <span className={styles.dots} aria-hidden>
        ...
      </span>
      Завантажуємо мітапи…
    </p>
  );
}
