import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        Meetly · навчальний проєкт GoIT. Усі мітапи вигадані.
      </p>
    </footer>
  );
}
