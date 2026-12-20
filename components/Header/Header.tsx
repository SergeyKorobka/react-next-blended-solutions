import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { NavLink } from "@/components/NavLink/NavLink";
import styles from "./Header.module.css";

export function Header() {
  const navFallback = (
    <nav className={styles.nav} aria-label="Головна навігація">
      <span className={styles.navFallback}>Головна</span>
      <span className={styles.navFallback}>Мітапи</span>
    </nav>
  );

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.prompt}>&gt;</span> meetly
          <span className={styles.cursor}>_</span>
        </Link>
        <Suspense fallback={navFallback}>
          <nav className={styles.nav} aria-label="Головна навігація">
            <NavLink href="/">Головна</NavLink>
            <NavLink href="/meetups">Мітапи</NavLink>
          </nav>
        </Suspense>
        <div className={styles.actions}>
          <Link className="button buttonPrimary" href="/meetups/new">
            <Plus size={18} aria-hidden />
            Створити мітап
          </Link>
        </div>
      </div>
    </header>
  );
}
