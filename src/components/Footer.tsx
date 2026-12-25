import Link from "next/link";
import { Logo, Mark } from "@/components/Logo";
import { ecosystem } from "@/lib/brand";

export function Footer() {
  const products = ecosystem.slice(1);
  return (
    <footer className="mt-32 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[1fr_2fr]">
        <div className="max-w-xs">
          <Logo size="lg" />
          <p className="mt-5 text-sm leading-relaxed text-ink-2">
            Developer tools that replace assertions with evidence. Every product ships what it can
            prove and says plainly what it cannot yet.
          </p>
        </div>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 md:grid-cols-3">
          {products.map((item) => (
            <li key={item.mark}>
              <Link href={`/products/${item.mark}`} className="group flex items-center gap-3">
                <Mark name={item.mark} className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-6" />
                <span>
                  <span className="block font-display text-base font-bold tracking-tight">{item.name}</span>
                  <span className="block text-xs text-ink-3">{item.role}</span>
                </span>
              </Link>
              <a
                href={item.url}
                className="mt-2 block truncate pl-12 font-mono text-[0.72rem] text-ink-3 transition-colors hover:text-accent-ink"
              >
                {item.host} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 font-mono text-xs text-ink-3">
          <span>© Fortiqo</span>
          <span>Software you can verify.</span>
        </div>
      </div>
    </footer>
  );
}
