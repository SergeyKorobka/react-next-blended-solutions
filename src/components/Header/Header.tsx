import { CalendarCheck, Heart } from "lucide-react";
import styles from "./Header.module.css";

type HeaderProps = {
  savedCount: number;
  joinedCount: number;
};

export function Header({ savedCount, joinedCount }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="/" className={styles.logo}>
          <span className={styles.prompt}>&gt;</span> meetly
          <span className={styles.cursor}>_</span>
        </a>
        <div className={styles.counters}>
          <p className={styles.counter}>
            <Heart size={16} aria-hidden />
            Збережені <span className={styles.value}>{savedCount}</span>
          </p>
          <p className={styles.counter}>
            <CalendarCheck size={16} aria-hidden />
            Мої реєстрації <span className={styles.value}>{joinedCount}</span>
          </p>
        </div>
      </div>
    </header>
  );
}
