import { CalendarCheck, Heart, Plus } from "lucide-react";
import styles from "./Header.module.css";

type HeaderProps = {
  savedCount: number;
  joinedCount: number;
  onCreateClick: () => void;
};

export function Header({
  savedCount,
  joinedCount,
  onCreateClick,
}: HeaderProps) {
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
          <button
            type="button"
            className="button buttonPrimary"
            onClick={onCreateClick}
          >
            <Plus size={18} aria-hidden />
            Створити мітап
          </button>
        </div>
      </div>
    </header>
  );
}
