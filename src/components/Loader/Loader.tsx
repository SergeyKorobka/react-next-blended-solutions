import styles from "./Loader.module.css";

type LoaderProps = {
  text?: string;
};

export function Loader({ text = "Завантажуємо мітапи…" }: LoaderProps) {
  return (
    <p className={styles.loader} role="status">
      <span className={styles.dots} aria-hidden>
        ...
      </span>
      {text}
    </p>
  );
}
