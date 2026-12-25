import Link from "next/link";
import { Logo } from "@/components/Logo";
import { products } from "@/lib/products";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-full py-2.5 pl-5 pr-2.5"
      >
        <Link href="/" aria-label="Fortiqo home">
          <Logo />
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {products.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/products/${product.slug}`}
                className="rounded-full px-3 py-1.5 text-sm text-ink-2 transition-colors hover:bg-white/5 hover:text-ink"
              >
                {product.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#products"
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-[#120a04] transition-transform duration-300 hover:scale-[1.03]"
        >
          Explore products
        </Link>
      </nav>
    </header>
  );
}
