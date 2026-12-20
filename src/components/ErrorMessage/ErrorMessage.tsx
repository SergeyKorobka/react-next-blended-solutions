import styles from "./ErrorMessage.module.css";

type ErrorMessageProps = {
  text?: string;
};

export function ErrorMessage({
  text = "Не вдалося завантажити дані. Перевірте, чи запущено сервер, і спробуйте ще раз.",
}: ErrorMessageProps) {
  return (
    <p className={styles.error} role="alert">
      <span className={styles.code}>Error:</span> {text}
    </p>
  );
}
