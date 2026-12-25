import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { Mark } from "@/components/Logo";
import { ProductArt } from "@/components/ProductArt";
import { ProductTabs } from "@/components/ProductTabs";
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
      className="group inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-4 py-2 text-sm text-ink-2 transition-colors hover:border-ink hover:text-ink"
    >
      {link.label}
      <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        <Arrow />
      </span>
    </a>
  );
}

function Steps({ product }: { product: Product }) {
  return (
    <ol className="space-y-3">
      {product.steps.map((step, i) => (
        <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-3 rounded-2xl border border-line bg-surface p-5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink font-mono text-[0.72rem] text-white">
            {i + 1}
          </span>
          <div>
            <p className="font-semibold text-ink">{step.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink-2">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function ProductSection({ product, index }: { product: Product; index: number }) {
  return (
    <Reveal as="article" className="scroll-mt-28">
      <div id={product.slug} className="card overflow-hidden rounded-[28px] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(21,19,15,0.25)]">
        <div className="grid lg:grid-cols-[1fr_1.08fr]">
          <div className="flex flex-col p-8 md:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="label">
                {String(index + 1).padStart(2, "0")} · {product.category}
              </span>
              <StatusPill status={product.status} version={product.version} />
            </div>
            <div className="mt-8 flex items-center gap-4">
              <Mark name={product.slug} className="h-14 w-14 shrink-0" />
              <h3 className="font-display text-[clamp(2.3rem,4.6vw,3.4rem)] font-extrabold leading-none tracking-[-0.04em]">
                {product.name}
              </h3>
            </div>
            <p className="mt-5 font-display text-xl font-medium text-ink md:text-2xl">{product.tagline}</p>
            <p className="mt-4 max-w-lg leading-relaxed text-ink-2">{product.summary}</p>
            <ul className="mt-7 space-y-2.5">
              {product.features.slice(0, 4).map((feature) => (
                <li key={feature} className="flex gap-3 text-sm leading-relaxed text-ink-2">
                  <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true">
                    <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
              <Link
                href={`/products/${product.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-accent"
              >
                Explore {product.name}
              </Link>
              {product.links.map((link) => (
                <ExternalLink key={link.href} link={link} />
              ))}
            </div>
          </div>
          <div className="border-t border-line bg-sunk p-6 md:p-10 lg:border-l lg:border-t-0">
            <ProductTabs
              tabs={[
                {
                  label: "Overview",
                  content: (
                    <div className="dot-grid flex h-full min-h-[300px] items-center rounded-2xl border border-line bg-surface p-4">
                      <ProductArt slug={product.slug} />
                    </div>
                  ),
                },
                { label: "How it works", content: <Steps product={product} /> },
                { label: "Example", content: <CodeBlock example={product.example} /> },
              ]}
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
