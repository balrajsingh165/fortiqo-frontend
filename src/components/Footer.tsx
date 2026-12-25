import Link from "next/link";
import { Logo } from "@/components/Logo";
import { products } from "@/lib/products";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-ink-2">
            Developer tools that replace assertions with evidence. Every product ships what it can
            prove and says plainly what it cannot yet.
          </p>
        </div>
        <div>
          <p className="label">Products</p>
          <ul className="mt-4 space-y-2.5">
            {products.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  className="text-sm text-ink-2 transition-colors hover:text-ink"
                >
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label">Live sites</p>
          <ul className="mt-4 space-y-2.5">
            {products
              .filter((product) => product.domain)
              .map((product) => (
                <li key={product.slug}>
                  <a
                    href={`https://${product.domain}`}
                    className="font-mono text-sm text-ink-2 transition-colors hover:text-accent"
                  >
                    {product.domain}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-6 py-6 font-mono text-xs text-ink-3">
          © Fortiqo
        </p>
      </div>
    </footer>
  );
}
