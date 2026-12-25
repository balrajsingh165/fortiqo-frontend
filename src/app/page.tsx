import Link from "next/link";
import { HeroConsole } from "@/components/HeroConsole";
import { Mark } from "@/components/Logo";
import { ProductSection } from "@/components/ProductSection";
import { Reveal } from "@/components/Reveal";
import { StatusPill } from "@/components/StatusPill";
import { ecosystem } from "@/lib/brand";
import { products } from "@/lib/products";
import { jsonLd, productListLd } from "@/lib/seo";

const principles = [
  {
    title: "Claims come with measurements",
    body: "A number without a reproducible measurement is a bug. Every product says what it can prove, and what it cannot yet.",
  },
  {
    title: "Evidence a third party can check",
    body: "Citations for answers, signed evidence for migrations, content hashes for generated files, trust scores for agents.",
  },
  {
    title: "Failures surface in CI",
    body: "Drift, regressions and unverified changes show up as a failing check, not as a surprise in production.",
  },
  {
    title: "Yours to run",
    body: "Command lines, self-hostable services and open licences wherever the product allows it.",
  },
];

export default function Home() {
  const sessions = products.map((product) => ({
    slug: product.slug,
    name: product.name,
    category: product.category,
    status: product.status,
    command: product.console.command,
    output: product.console.output,
  }));
  const released = products.find((product) => product.status === "Released");
  const sites = ecosystem.slice(1);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(productListLd(products)) }} />
      <section className="relative overflow-hidden pb-24 pt-20 md:pt-28">
        <div aria-hidden="true" className="dot-grid hero-fade pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-18%] h-[560px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(242,96,12,0.13),transparent_62%)] blur-2xl"
        />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          {released ? (
            <Link
              href={`/products/${released.slug}`}
              className="group inline-flex items-center gap-3 rounded-full border border-line-strong bg-surface py-1 pl-1 pr-4 text-sm text-ink-2 shadow-sm transition-colors hover:border-ink"
            >
              <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[0.7rem] text-white">New</span>
              {released.name} {released.version} is out
              <span className="text-ink-3 transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </Link>
          ) : null}
          <h1 className="mx-auto mt-8 max-w-4xl font-display text-[clamp(3rem,8.5vw,6.8rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-ink">
            Software you
            <br />
            can <span className="accent-text">verify</span>.
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink-2 md:text-xl">
            Fortiqo builds developer tools that replace assertions with evidence: rules your AI tools
            follow, answers with citations, agents with trust scores, migrations with proof, and code
            that remembers why it exists.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="#projects"
              className="rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgba(21,19,15,0.6)] transition-colors hover:bg-accent"
            >
              See all projects
            </Link>
            <Link
              href="#principles"
              className="rounded-xl border border-line-strong bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              How we build
            </Link>
          </div>
          <ul className="mx-auto mt-14 flex max-w-3xl flex-wrap items-center justify-center gap-x-7 gap-y-4" aria-label="Product family">
            {products.map((product) => (
              <li key={product.slug}>
                <Link href={`#${product.slug}`} className="group flex items-center gap-2.5">
                  <Mark
                    name={product.slug}
                    className="h-9 w-9 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-6"
                  />
                  <span className="font-display text-lg font-bold tracking-tight text-ink">{product.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mt-16 px-6">
          <HeroConsole sessions={sessions} />
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl scroll-mt-28 px-6">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="label">All projects</p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.8vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              Every project, one place.
            </h2>
          </div>
          <p className="max-w-sm text-ink-2">
            One family, one standard. Each project has its own site, and every site links back here.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((site, i) => {
            const product = products.find((item) => item.slug === site.mark);
            return (
              <Reveal
                key={site.mark}
                className={`card group relative flex flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong ${
                  i === 0 ? "lg:row-span-2 lg:p-9" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <Mark name={site.mark} className={i === 0 ? "h-16 w-16" : "h-12 w-12"} />
                  {product ? <StatusPill status={product.status} version={product.version} /> : null}
                </div>
                <h3 className={`mt-6 font-display font-extrabold tracking-[-0.03em] ${i === 0 ? "text-4xl" : "text-2xl"}`}>
                  {site.name}
                </h3>
                <p className="mt-1 text-sm text-ink-3">{site.role}</p>
                {product ? <p className="mt-4 leading-relaxed text-ink-2">{product.tagline}</p> : null}
                {i === 0 && product ? (
                  <p className="mt-3 text-sm leading-relaxed text-ink-2">{product.summary}</p>
                ) : null}
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate font-mono text-[0.78rem] text-accent-ink underline-offset-4 hover:underline"
                  >
                    {site.host} ↗
                  </a>
                  <Link href={`/products/${site.mark}`} className="text-sm font-medium text-ink hover:text-accent-ink">
                    Details →
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="products" className="mx-auto mt-36 max-w-6xl scroll-mt-28 px-6">
        <Reveal className="max-w-2xl">
          <p className="label">Inside each product</p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4.8vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            Each one turns a guess into a check.
          </h2>
        </Reveal>
        <div className="mt-12 space-y-6">
          {products.map((product, index) => (
            <ProductSection key={product.slug} product={product} index={index} />
          ))}
        </div>
      </section>

      <section id="principles" className="mx-auto mt-36 max-w-6xl scroll-mt-28 px-6">
        <Reveal className="max-w-2xl">
          <p className="label">How we build</p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4.8vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            Four rules behind every product.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {principles.map((principle, i) => (
            <Reveal key={principle.title} className="card rounded-3xl p-8 md:p-10">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft font-mono text-sm text-accent-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">{principle.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{principle.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-36 max-w-6xl px-6">
        <Reveal className="relative overflow-hidden rounded-[32px] bg-night px-8 py-20 text-center text-white md:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[-40%] h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(242,96,12,0.35),transparent_65%)] blur-2xl"
          />
          <h2 className="relative mx-auto max-w-3xl font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            Pick a product. Run one command.
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-[#d9d4ca]">
            Every product page has a real command to start with and links to its documentation.
          </p>
          <div className="relative mt-10 flex flex-wrap justify-center gap-2">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 py-2 pl-2 pr-4 text-sm text-white transition-colors hover:border-[#ff8a3d] hover:text-[#ff8a3d]"
              >
                <Mark name={product.slug} className="h-6 w-6 rounded-md ring-1 ring-white/20" />
                {product.name}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
