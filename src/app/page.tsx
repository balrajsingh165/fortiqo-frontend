import Link from "next/link";
import { HeroConsole } from "@/components/HeroConsole";
import { ProductSection } from "@/components/ProductSection";
import { Reveal } from "@/components/Reveal";
import { products } from "@/lib/products";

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

  return (
    <>
      <section className="relative overflow-hidden pb-28 pt-36 md:pt-44">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-12%] h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,138,61,0.18),transparent_62%)] blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-6 text-center">
          {released ? (
            <Link
              href={`/products/${released.slug}`}
              className="group inline-flex items-center gap-3 rounded-full border border-line-strong bg-white/[0.03] py-1 pl-1 pr-4 text-sm text-ink-2 backdrop-blur transition-colors hover:border-accent-line"
            >
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[0.7rem] text-accent">New</span>
              {released.name} {released.version} is out
              <span className="text-ink-3 transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </Link>
          ) : null}
          <h1 className="mx-auto mt-8 max-w-4xl font-display text-[clamp(3rem,8.5vw,6.8rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
            Software you
            <br />
            can <span className="accent-text">verify</span>.
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink-2 md:text-xl">
            Fortiqo builds developer tools that replace assertions with evidence: rules your AI
            tools follow, answers with citations, agents with trust scores, migrations with proof,
            and code that remembers why it exists.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="#products"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#120a04] shadow-[0_0_44px_-10px_rgba(255,138,61,0.85)] transition-transform duration-300 hover:scale-[1.03]"
            >
              Explore the products
            </Link>
            <Link
              href="#principles"
              className="rounded-full border border-line-strong bg-white/[0.02] px-6 py-3 text-sm text-ink transition-colors hover:border-accent-line hover:text-accent"
            >
              How we build
            </Link>
          </div>
        </div>
        <div className="relative mt-20 px-6">
          <HeroConsole sessions={sessions} />
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl scroll-mt-24 px-6">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="label">Products</p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.8vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.035em]">
              Each one turns a guess into a check.
            </h2>
          </div>
          <p className="max-w-sm text-ink-3">
            Released, in beta or still being built. Every product shows where it stands, with a
            real command you can run.
          </p>
        </Reveal>
        <div className="mt-14 space-y-6">
          {products.map((product, index) => (
            <ProductSection key={product.slug} product={product} index={index} />
          ))}
        </div>
      </section>

      <section id="principles" className="mx-auto mt-36 max-w-6xl scroll-mt-24 px-6">
        <Reveal className="max-w-2xl">
          <p className="label">How we build</p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,4.8vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.035em]">
            Four rules behind every product.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {principles.map((principle, i) => (
            <Reveal
              key={principle.title}
              className="rounded-3xl border border-line bg-elevated p-8 transition-colors duration-500 hover:border-line-strong md:p-10"
            >
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">{principle.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-3">{principle.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-36 max-w-6xl px-6">
        <Reveal className="relative overflow-hidden rounded-[32px] border border-accent-line bg-[radial-gradient(ellipse_at_top,rgba(255,138,61,0.2),transparent_70%)] px-8 py-20 text-center md:py-24">
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-60" />
          <h2 className="relative mx-auto max-w-3xl font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em]">
            Pick a product. Run one command.
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-ink-2">
            Every product page has a real command to start with and links to its documentation.
          </p>
          <div className="relative mt-10 flex flex-wrap justify-center gap-2">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="rounded-full border border-line-strong bg-black/40 px-5 py-2.5 text-sm text-ink transition-colors hover:border-accent-line hover:text-accent"
              >
                {product.name}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
