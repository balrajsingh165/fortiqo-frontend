import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { ProductArt } from "@/components/ProductArt";
import { Reveal } from "@/components/Reveal";
import { StatusPill } from "@/components/StatusPill";
import type { Product, ProductLink } from "@/lib/products";

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ExternalLink({ link }: { link: ProductLink }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-ink transition-colors hover:border-accent-line hover:text-accent"
    >
      {link.label}
      <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        <Arrow />
      </span>
    </a>
  );
}

export function ProductSection({ product, index }: { product: Product; index: number }) {
  const flipped = index % 2 === 1;
  return (
    <Reveal as="article" className="scroll-mt-28">
      <div
        id={product.slug}
        className="relative overflow-hidden rounded-[28px] border border-line bg-elevated transition-colors duration-500 hover:border-line-strong"
      >
        <div className={`grid gap-0 lg:grid-cols-2 ${flipped ? "lg:[&>*:first-child]:order-2" : ""}`}>
          <div className="flex flex-col p-8 md:p-12">
            <div className="flex flex-wrap items-center gap-3">
              <span className="label">
                {String(index + 1).padStart(2, "0")} / {product.category}
              </span>
            </div>
            <h3 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl">{product.name}</h3>
            <p className="mt-3 font-display text-xl text-ink-2 md:text-2xl">{product.tagline}</p>
            <div className="mt-5">
              <StatusPill status={product.status} version={product.version} />
            </div>
            <p className="mt-6 max-w-xl leading-relaxed text-ink-2">{product.summary}</p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-3">
              {product.steps.map((step, i) => (
                <li key={step.title} className="border-t border-line pt-3">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-1 font-medium text-ink">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-3">{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-auto flex flex-wrap gap-3 pt-10">
              <Link
                href={`/products/${product.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition-transform duration-300 hover:scale-[1.03]"
              >
                Read more
              </Link>
              {product.links.map((link) => (
                <ExternalLink key={link.href} link={link} />
              ))}
            </div>
          </div>
          <div className={`relative flex flex-col gap-6 border-t border-line bg-[radial-gradient(ellipse_at_top,rgba(255,138,61,0.07),transparent_60%)] p-8 md:p-12 lg:border-t-0 ${flipped ? "lg:border-r" : "lg:border-l"}`}>
            <div className="tech-grid aspect-[10/7] rounded-2xl border border-line p-4">
              <ProductArt slug={product.slug} />
            </div>
            <CodeBlock example={product.example} />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
