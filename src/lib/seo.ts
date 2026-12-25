import type { Product } from "@/lib/products";
import { ecosystem } from "@/lib/brand";

export const SITE_URL = "https://fortiqo.xyz";
export const SITE_NAME = "Fortiqo";
export const SITE_TAGLINE = "Software you can verify";
export const SITE_DESCRIPTION =
  "Fortiqo builds developer tools that replace assertions with evidence: Keystone AI code guardrails, FasterRag retrieval-augmented generation, the Sentinel verified AI agent marketplace, Twinrun migration verification and Chesterton code history intelligence.";

export const SITE_KEYWORDS = [
  "Fortiqo",
  "developer tools",
  "AI code guardrails",
  "AGENTS.md",
  "CLAUDE.md",
  "AI coding rules",
  "Claude Code",
  "GitHub Copilot",
  "Cursor",
  "Codex",
  "retrieval-augmented generation",
  "RAG framework",
  "FastAPI RAG",
  "hybrid search",
  "citations",
  "AI agent marketplace",
  "AI agent security",
  "trust score",
  "MCP",
  "A2A",
  "COBOL migration",
  "legacy migration testing",
  "mainframe modernization",
  "behavioural equivalence",
  "EBCDIC",
  "copybook",
  "code history",
  "git blame",
  "software verification",
  "CI quality gate",
];

export const PRODUCT_KEYWORDS: Record<Product["slug"], string[]> = {
  keystone: ["Keystone", "AI code guardrails", "AGENTS.md generator", "CLAUDE.md", "Copilot instructions", "Cursor rules", "AI coding standards", "CI gate", "Semgrep rules", "docstring index"],
  fasterrag: ["FasterRag", "RAG framework", "FastAPI", "retrieval-augmented generation", "hybrid search", "BM25", "vector database", "Qdrant", "pgvector", "citations", "reranking"],
  sentinel: ["Sentinel", "AI agent marketplace", "verified AI agents", "agent security", "trust score", "prompt injection testing", "MCP gateway", "A2A", "pay on outcome"],
  twinrun: ["Twinrun", "COBOL migration testing", "mainframe migration", "behavioural equivalence", "EBCDIC", "COMP-3", "copybook", "data comparison", "parallel run"],
  chesterton: ["Chesterton", "code history", "git blame", "why code exists", "code archaeology", "risk score", "pull request context", "Chesterton's fence"],
};

export function productUrl(slug: string): string {
  return `${SITE_URL}/products/${slug}`;
}

export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/fortiqo.svg`,
    slogan: SITE_TAGLINE,
    description: SITE_DESCRIPTION,
    sameAs: ["https://github.com/balrajsingh165", ...ecosystem.slice(1).map((item) => item.url)],
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function productListLd(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Fortiqo products",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: productUrl(product.slug),
      name: product.name,
    })),
  };
}

export function softwareLd(product: Product) {
  const docs = product.links.find((link) => link.kind === "docs" || link.kind === "site");
  const code = product.links.find((link) => link.kind === "code");
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${productUrl(product.slug)}#software`,
    name: product.name,
    alternateName: `${product.name} by Fortiqo`,
    description: product.summary,
    abstract: product.tagline,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: product.category,
    operatingSystem: "Linux, macOS, Windows",
    url: productUrl(product.slug),
    image: `${SITE_URL}/brand/${product.slug}.svg`,
    ...(product.version ? { softwareVersion: product.version } : {}),
    creativeWorkStatus: product.status,
    featureList: product.features,
    keywords: PRODUCT_KEYWORDS[product.slug].join(", "),
    ...(docs ? { softwareHelp: { "@type": "CreativeWork", url: docs.href } } : {}),
    ...(code ? { codeRepository: code.href } : {}),
    sameAs: product.links.map((link) => link.href),
    publisher: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

export function breadcrumbLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/#products` },
      { "@type": "ListItem", position: 3, name: product.name, item: productUrl(product.slug) },
    ],
  };
}

export function faqLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What is ${product.name}?`,
        acceptedAnswer: { "@type": "Answer", text: `${product.tagline} ${product.summary}` },
      },
      {
        "@type": "Question",
        name: `What problem does ${product.name} solve?`,
        acceptedAnswer: { "@type": "Answer", text: product.problem },
      },
      {
        "@type": "Question",
        name: `How does ${product.name} work?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: product.steps.map((step, i) => `${i + 1}. ${step.title}: ${step.body}`).join(" "),
        },
      },
    ],
  };
}
