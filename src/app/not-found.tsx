import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white text-black flex flex-col items-center justify-center px-6 py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500 mb-4">
        [ 404 &bull; SIAB KLECET ]
      </p>
      <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wider mb-4">
        Page Not Found
      </h1>
      <p className="font-body text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed mb-8">
        The page you requested could not be found. Return to the official{" "}
        <strong className="text-black">SIAB KLECET 2026</strong> (Startup in a Box / SIABCSE) homepage or explore the winning teams.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="px-6 py-3 bg-black text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/winners"
          className="px-6 py-3 border border-black text-black font-mono text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
        >
          View Winners &rarr;
        </Link>
      </div>
    </main>
  );
}
