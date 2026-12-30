import styles from "./ErrorMessage.module.css";

export function ErrorMessage() {
  return (
    <p className={styles.error} role="alert">
      <span className={styles.code}>Error:</span> Не вдалося завантажити мітапи.
      Спробуйте ще раз.
    </p>
  );
}
