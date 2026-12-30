import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="/" className={styles.logo}>
          <span className={styles.prompt}>&gt;</span> meetly
          <span className={styles.cursor}>_</span>
        </a>
      </div>
    </header>
  );
}
