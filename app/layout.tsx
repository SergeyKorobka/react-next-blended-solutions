import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "modern-normalize/modern-normalize.css";
import "./globals.css";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";

export const metadata: Metadata = {
  title: "Meetly — афіша IT-мітапів",
  description: "Онлайн і офлайн IT-мітапи для розробників і дизайнерів",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" data-theme="dark">
      <body>
        <NuqsAdapter>
          <Header />
          <main>{children}</main>
          <Footer />
        </NuqsAdapter>
      </body>
    </html>
  );
}
