import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <section className={styles.hero}>
      <p className={styles.eyebrow}>{"// IT-мітапи по всій Україні"}</p>
      <h1 className={styles.title}>
        Знайдіть свою наступну зустріч<span className={styles.accent}>_</span>
      </h1>
      <p className={styles.text}>
        Frontend, backend, AI, DevOps і дизайн — онлайн і у вашому місті.
        Обирайте тему й приходьте з питаннями.
      </p>
      <div className={styles.actions}>
        <Link href="/meetups" className="button buttonPrimary">
          До афіші
          <ArrowRight size={18} aria-hidden />
        </Link>
        <Link href="/meetups/new" className="button">
          Створити свій мітап
        </Link>
      </div>
    </section>
  );
}
