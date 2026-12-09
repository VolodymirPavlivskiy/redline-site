import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-widest text-muted">404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Page not found</h1>
      <p className="mt-4 text-muted">The page you are looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-lg bg-navy px-5 py-3 font-semibold text-white hover:bg-navy-deep">
          Go to the home page
        </Link>
        <Link href="/support" className="rounded-lg border border-line px-5 py-3 font-semibold hover:bg-surface">
          Support
        </Link>
      </div>
    </div>
  );
}
