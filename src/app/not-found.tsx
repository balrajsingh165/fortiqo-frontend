import Link from "next/link";

export default function NotFound() {
  return (
    <section className="dot-grid flex min-h-[70vh] flex-col items-center justify-center px-6 pt-32 text-center">
      <p className="label">404</p>
      <h1 className="mt-4 font-display text-5xl font-bold tracking-tight">Nothing to verify here.</h1>
      <p className="mt-4 text-ink-2">This page does not exist.</p>
      <Link
        href="/"
        className="mt-8 rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-accent"
      >
        Back to Fortiqo
      </Link>
    </section>
  );
}
