import { Plus } from "lucide-react";
import styles from "./Header.module.css";

type HeaderProps = {
  onCreateClick: () => void;
};

export function Header({ onCreateClick }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="/" className={styles.logo}>
          <span className={styles.prompt}>&gt;</span> meetly
          <span className={styles.cursor}>_</span>
        </a>
        <button
          type="button"
          className="button buttonPrimary"
          onClick={onCreateClick}
        >
          <Plus size={18} aria-hidden />
          Створити мітап
        </button>
      </div>
    </header>
  );
}
