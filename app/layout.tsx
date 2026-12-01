import type { Metadata } from "next";
import Link from "next/link";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"] });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "TinyTales — Animated Stories for Kids", template: "%s · TinyTales" },
  description:
    "Fun, engaging, and educational animated stories for children. Lovable characters and meaningful lessons that inspire imagination, creativity, and kindness.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <header className="sticky top-0 z-20 border-b-2 border-ink/5 bg-cream/85 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
            <Link href="/" className="font-display text-2xl font-bold tracking-tight">
              <span className="text-coral">Tiny</span>
              <span className="text-sky">Tales</span>
            </Link>
            <div className="flex items-center gap-1 text-sm font-bold sm:gap-3">
              <Link href="/#stories" className="rounded-full px-3 py-2 hover:bg-ink/5">Stories</Link>
              <Link href="/#characters" className="rounded-full px-3 py-2 hover:bg-ink/5">Characters</Link>
              <Link href="/#lessons" className="hidden rounded-full px-3 py-2 hover:bg-ink/5 sm:block">Lessons</Link>
              <Link
                href="/stories/luna-and-the-lost-star"
                className="rounded-full bg-coral px-4 py-2 text-white shadow-[0_3px_0] shadow-coral-dark transition hover:-translate-y-0.5"
              >
                Read now
              </Link>
            </div>
          </nav>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="mt-20 bg-ink text-cream/80">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-xl text-cream">
              <span className="text-coral">Tiny</span>
              <span className="text-sky">Tales</span>
            </p>
            <p className="text-sm">Stories that inspire imagination, creativity, and kindness.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
