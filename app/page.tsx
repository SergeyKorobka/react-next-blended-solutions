import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  openGraph: {
    title: "Знайди свою наступну зустріч",
    description:
      "Frontend, backend, AI, DevOps, дизайн і карʼєра — онлайн і офлайн IT-мітапи.",
  },
};

export default function HomePage() {
  return (
    <section className={styles.hero}>
      <p className={styles.eyebrow}>{"// IT-мітапи по всій Україні"}</p>
      <h1 className={styles.title}>
        Знайди свою наступну зустріч<span className={styles.accent}>_</span>
      </h1>
      <p className={styles.text}>
        Frontend, backend, AI, DevOps, дизайн і карʼєра — онлайн і офлайн.
        Обирай тему, реєструйся й приходь із питаннями.
      </p>
      <div className={styles.actions}>
        <Link href="/meetups" className="button buttonPrimary">
          До афіші
          <ArrowRight size={18} aria-hidden />
        </Link>
        <Link href="/meetups/new" className="button">
          Провести свій мітап
        </Link>
      </div>
    </section>
  );
}
