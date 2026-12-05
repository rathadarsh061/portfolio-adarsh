import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on Adarsh Rath's portfolio.",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70dvh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent-primary">
        Error 404 · Out of Bounds
      </p>
      <h1 className="mt-3 font-display text-fluid-hero font-bold text-text-primary">
        Off the Pitch
      </h1>
      <p className="mt-4 text-fluid-body text-text-secondary">
        The route you tried to open does not exist or has been moved. Head back
        to the main arena to explore Adarsh Rath&apos;s portfolio.
      </p>
      <Link
        href="/"
        className="theme-button-primary mt-8 inline-flex items-center justify-center px-6 py-3 text-sm font-semibold transition-transform active:scale-95"
      >
        Return to Arena
      </Link>
    </section>
  );
}
