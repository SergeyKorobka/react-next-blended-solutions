import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@wrksz/themes/next";
import "modern-normalize/modern-normalize.css";
import "./globals.css";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { ThemeWrapper } from "@/components/ThemeWrapper/ThemeWrapper";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Meetly — афіша IT-мітапів",
    template: "%s · Meetly",
  },
  description:
    "Онлайн і офлайн IT-мітапи: frontend, backend, AI, DevOps, дизайн і карʼєра.",
  openGraph: {
    siteName: "Meetly",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <NuqsAdapter>
          <ThemeProvider attribute="data-theme" defaultTheme="dark">
            <ThemeWrapper>
              <Header />
              <main>{children}</main>
              <Footer />
            </ThemeWrapper>
          </ThemeProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
