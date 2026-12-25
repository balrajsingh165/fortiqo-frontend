import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/CodeBlock";
import { Mark } from "@/components/Logo";
import { ProductArt } from "@/components/ProductArt";
import { ExternalLink } from "@/components/ProductSection";
import { Reveal } from "@/components/Reveal";
import { StatusPill } from "@/components/StatusPill";
import { getProduct, products } from "@/lib/products";
import { breadcrumbLd, faqLd, jsonLd, PRODUCT_KEYWORDS, productUrl, SITE_NAME, softwareLd } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    return {};
  }
  const title = `${product.name}: ${product.tagline.replace(/\.$/, "")}`;
  const description = `${product.name} (${product.category}) by Fortiqo. ${product.summary}`;
  return {
    title,
    description,
    keywords: [...PRODUCT_KEYWORDS[product.slug], "Fortiqo"],
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      url: productUrl(product.slug),
      siteName: SITE_NAME,
      title: `${title} · ${SITE_NAME}`,
      description,
    },
    twitter: { card: "summary_large_image", title: `${title} · ${SITE_NAME}`, description },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    notFound();
  }
  const position = products.findIndex((item) => item.slug === product.slug);
  const next = products[(position + 1) % products.length];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd([softwareLd(product), breadcrumbLd(product), faqLd(product)]) }}
      />
      <section className="relative overflow-hidden pb-20 pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[480px] w-[720px] rounded-full bg-[radial-gradient(ellipse,rgba(242,96,12,0.12),transparent_65%)] blur-2xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <Link href="/#products" className="label transition-colors hover:text-accent-ink">
              ← All products
            </Link>
            <Mark name={product.slug} className="mt-8 h-16 w-16" />
            <p className="label mt-6">{product.category}</p>
            <h1 className="mt-4 font-display text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
              {product.name}
            </h1>
            <p className="mt-4 font-display text-2xl text-ink-2">{product.tagline}</p>
            <div className="mt-6">
              <StatusPill status={product.status} version={product.version} />
            </div>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">{product.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {product.links.map((link) => (
                <ExternalLink key={link.href} link={link} />
              ))}
            </div>
          </div>
          <div className="card dot-grid aspect-[10/7] rounded-3xl p-6">
            <ProductArt slug={product.slug} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
        {product.facts.map((fact) => (
          <Reveal key={fact.label} className="card rounded-2xl p-6">
            <p className="label">{fact.label}</p>
            <p className="mt-2 text-ink">{fact.value}</p>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto mt-24 grid max-w-6xl gap-14 px-6 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="label">The problem</p>
          <p className="mt-4 font-display text-2xl leading-snug tracking-tight md:text-3xl">{product.problem}</p>
        </Reveal>
        <Reveal>
          <p className="label">How it works</p>
          <ol className="mt-4 space-y-6">
            {product.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line pt-5">
                <span className="font-mono text-sm text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-display text-xl font-semibold">{step.title}</p>
                  <p className="mt-1 leading-relaxed text-ink-2">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="mx-auto mt-24 grid max-w-6xl gap-10 px-6 lg:grid-cols-2">
        <Reveal>
          <p className="label">What you get</p>
          <ul className="mt-5 space-y-3">
            {product.features.map((feature) => (
              <li key={feature} className="flex gap-3 leading-relaxed text-ink-2">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {feature}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <p className="label">Try it</p>
          <div className="mt-5">
            <CodeBlock example={product.example} />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-28 max-w-6xl px-6">
        <Link
          href={`/products/${next.slug}`}
          className="group flex items-center justify-between gap-6 card rounded-3xl p-8 transition-colors hover:border-ink md:p-12"
        >
          <span>
            <span className="label">Next product</span>
            <span className="mt-2 block font-display text-3xl font-bold tracking-tight md:text-4xl">{next.name}</span>
            <span className="mt-1 block text-ink-2">{next.tagline}</span>
          </span>
          <span className="font-display text-4xl text-ink-3 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-ink">
            →
          </span>
        </Link>
      </section>
    </>
  );
}
