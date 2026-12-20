import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { NavLink } from "@/components/NavLink/NavLink";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { UserMenu } from "@/components/UserMenu/UserMenu";
import styles from "./Header.module.css";

export function Header() {
  const navFallback = (
    <nav className={styles.nav} aria-label="Головна навігація">
      <span className={styles.navFallback}>Головна</span>
      <span className={styles.navFallback}>Мітапи</span>
      <span className={styles.navFallback}>Мої мітапи</span>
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
            <NavLink href="/my">Мої мітапи</NavLink>
          </nav>
        </Suspense>
        <div className={styles.actions}>
          <Link className="button" href="/meetups/new">
            <Plus size={18} aria-hidden />
            Створити мітап
          </Link>
          <ThemeToggle />
          <Suspense fallback={<div className={styles.userMenuFallback} />}>
            <UserMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
