import Link from "next/link";
import { HeroTerminal } from "@/components/HeroTerminal";
import { ProductSection } from "@/components/ProductSection";
import { Reveal } from "@/components/Reveal";
import { StatusPill } from "@/components/StatusPill";
import { products } from "@/lib/products";

const principles = [
  {
    title: "Claims come with measurements",
    body: "A number without a reproducible measurement is treated as a bug. Each product documents what it can prove, and says what it cannot.",
  },
  {
    title: "Evidence a third party can check",
    body: "Citations for answers, signed evidence for migrations, content hashes for generated files, trust scores for agents.",
  },
  {
    title: "Fails loudly, in CI",
    body: "Drift, regressions and unverified changes surface as a failing check, not a surprise in production.",
  },
  {
    title: "Yours to run",
    body: "Command lines, self-hostable services and open licences wherever the product allows it.",
  },
];

export default function Home() {
  return (
    <>
      <section className="tech-grid relative overflow-hidden pb-24 pt-40 md:pt-48">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(255,138,61,0.16),transparent_65%)] blur-2xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="label">Fortiqo · developer tools</p>
            <h1 className="mt-6 font-display text-[clamp(2.8rem,7vw,5.6rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
              Software you
              <br />
              can <span className="text-accent">verify</span>.
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-2">
              Five products with one idea: replace assertions with evidence. Rules your AI tools
              actually follow, answers with citations, agents with trust scores, migrations with
              proof, and code that remembers why it exists.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="#products"
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#120a04] shadow-[0_0_40px_-8px_rgba(255,138,61,0.7)] transition-transform duration-300 hover:scale-[1.03]"
              >
                See the products
              </Link>
              <Link
                href="#principles"
                className="rounded-full border border-line-strong px-6 py-3 text-sm text-ink transition-colors hover:border-accent-line hover:text-accent"
              >
                How we build
              </Link>
            </div>
          </div>
          <HeroTerminal />
        </div>

        <div className="relative mx-auto mt-24 max-w-6xl px-6">
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {products.map((product) => (
              <li key={product.slug} className="bg-bg">
                <a
                  href={`#${product.slug}`}
                  className="group flex h-full flex-col gap-3 p-5 transition-colors hover:bg-elevated"
                >
                  <span className="font-display text-lg font-semibold transition-colors group-hover:text-accent">
                    {product.name}
                  </span>
                  <span className="text-sm leading-snug text-ink-3">{product.category}</span>
                  <span className="mt-auto pt-2">
                    <StatusPill status={product.status} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl scroll-mt-24 px-6">
        <Reveal className="max-w-2xl">
          <p className="label">The products</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-tight tracking-[-0.03em]">
            Each one turns a guess into a check.
          </h2>
          <p className="mt-4 text-ink-2">
            Released, in beta or still being built: every product below shows where it stands
            today, with a real command you can run.
          </p>
        </Reveal>
        <div className="mt-14 space-y-8">
          {products.map((product, index) => (
            <ProductSection key={product.slug} product={product} index={index} />
          ))}
        </div>
      </section>

      <section id="principles" className="mx-auto mt-32 max-w-6xl scroll-mt-24 px-6">
        <Reveal className="max-w-2xl">
          <p className="label">How we build</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-tight tracking-[-0.03em]">
            The same four rules, in every product.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {principles.map((principle, i) => (
            <Reveal key={principle.title} className="bg-bg p-8 md:p-10">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{principle.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{principle.body}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
