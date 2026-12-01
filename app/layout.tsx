import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fff8ec",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <header className="sticky top-0 z-20 border-b-2 border-ink/5 bg-cream/85 pt-[env(safe-area-inset-top)] backdrop-blur">
          <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2.5 sm:px-5 sm:py-3">
            <Link href="/" className="shrink-0 font-display text-xl font-bold tracking-tight sm:text-2xl">
              <span className="text-coral">Tiny</span>
              <span className="text-sky">Tales</span>
            </Link>
            <div className="flex items-center gap-0.5 text-sm font-bold sm:gap-3">
              <Link href="/#stories" className="rounded-full px-3 py-2.5 hover:bg-ink/5">Stories</Link>
              <Link href="/#characters" className="hidden rounded-full px-3 py-2 hover:bg-ink/5 sm:block">Characters</Link>
              <Link href="/#lessons" className="hidden rounded-full px-3 py-2 hover:bg-ink/5 sm:block">Lessons</Link>
              <Link
                href="/stories/luna-and-the-lost-star"
                className="ml-1 rounded-full bg-coral px-4 py-2.5 whitespace-nowrap text-white sm:py-2 shadow-[0_3px_0] shadow-coral-dark transition hover:-translate-y-0.5"
              >
                Read now
              </Link>
            </div>
          </nav>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="mt-14 bg-ink pb-[env(safe-area-inset-bottom)] text-cream/80 sm:mt-20">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:py-10 sm:items-center sm:justify-between">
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
