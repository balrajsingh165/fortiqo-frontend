import type { MarkName } from "@/components/Logo";

export type Status = "Released" | "Beta" | "Pre-release" | "In development";

export type ProductLink = {
  label: string;
  href: string;
  kind: "site" | "docs" | "code";
};

export type Example = {
  title: string;
  language: string;
  code: string;
};

export type Product = {
  slug: Exclude<MarkName, "fortiqo">;
  name: string;
  status: Status;
  version?: string;
  category: string;
  tagline: string;
  summary: string;
  problem: string;
  steps: { title: string; body: string }[];
  features: string[];
  example: Example;
  facts: { label: string; value: string }[];
  links: ProductLink[];
  domain?: string;
  console: { command: string; output: string[] };
};

export const products: Product[] = [
  {
    slug: "keystone",
    console: {
      command: 'keystone sync && keystone check',
      output: ['58 written, 0 unchanged, 0 deleted.', 'check passed · no drift from the rulebook'],
    },
    name: "Keystone",
    status: "Released",
    version: "v0.3.0",
    category: "AI code guardrails",
    tagline: "One rulebook for every AI coding tool.",
    summary:
      "Keystone writes the same short, checkable rules into every repository for Claude Code, GitHub Copilot, Cursor and Codex, then fails CI when the files drift.",
    problem:
      "Each AI assistant reads its own instruction file, so teams end up with four slightly different rulebooks that nobody keeps in sync, and generated code that ignores all of them.",
    steps: [
      {
        title: "Init",
        body: "Detects the stack from build files and names any code no rule pack covers.",
      },
      {
        title: "Sync",
        body: "Writes AGENTS.md, CLAUDE.md, Copilot and Cursor files, skills, a CI gate and a docstring index. Hand-written files are kept and linked, never overwritten.",
      },
      {
        title: "Check",
        body: "Runs in CI. Every generated file carries a content hash, so a missing, stale or hand-edited file fails the build.",
      },
    ],
    features: [
      "Rule packs for Java, React, Python, Go, Node.js and Rust, plus a generic pack",
      "A pipeline gate that starts in observe mode, so nothing blocks on day one",
      "A docstring index the AI reads instead of the whole codebase",
      "An audit baseline that accepts today's findings and fails only on new ones",
      "A single executable per platform: no Python, Node or Docker needed",
    ],
    example: {
      title: "Adopt it in any repository",
      language: "bash",
      code: `# Windows (PowerShell)
irm https://github.com/balrajsingh165/Keystone/releases/latest/download/install.ps1 | iex

# macOS and Linux
curl -fsSL https://github.com/balrajsingh165/Keystone/releases/latest/download/install.sh | sh

keystone init     # detect the stack, create keystone.yaml
keystone sync     # write AGENTS.md, tool files, skills and the CI gate
keystone check    # in CI: fail if anything drifted`,
    },
    facts: [
      { label: "Ships as", value: "Executables for Linux, macOS, Windows" },
      { label: "AI tools", value: "Claude Code, Copilot, Cursor, Codex" },
      { label: "CI", value: "GitHub Actions, Jenkins" },
    ],
    links: [
      { label: "Documentation", href: "https://keystone.fortiqo.xyz", kind: "docs" },
      { label: "GitHub", href: "https://github.com/balrajsingh165/Keystone", kind: "code" },
    ],
    domain: "keystone.fortiqo.xyz",
  },
  {
    slug: "fasterrag",
    console: {
      command: 'fasterrag query "What is the notice period?"',
      output: ['Either party may terminate with 30 days\' written notice. [1]', '[1] vendor-agreement.pdf'],
    },
    name: "FasterRag",
    status: "Beta",
    version: "0.1.0b2",
    category: "Retrieval-augmented generation",
    tagline: "Answers with citations, from one config file.",
    summary:
      "A backend-only, all-in-one RAG framework for FastAPI. Ingest documents, retrieve with hybrid search and answer with citations through a REST API, a CLI or a Python package.",
    problem:
      "Most RAG stacks are a pile of glue code around a vector database: no idempotent ingestion, no citations, no way to refuse when the evidence is missing, and benchmark claims nobody can reproduce.",
    steps: [
      {
        title: "Ingest",
        body: "Parses PDF, DOCX, HTML, Markdown, CSV and JSON, chunks and embeds them in idempotent jobs with deduplication and a dead-letter queue.",
      },
      {
        title: "Retrieve",
        body: "Dense vectors and BM25 searched together and fused with Reciprocal Rank Fusion, with optional cross-encoder reranking.",
      },
      {
        title: "Answer",
        body: "Streams answers over Server-Sent Events with source citations, or refuses in grounded mode when the evidence is not there.",
      },
    ],
    features: [
      "Hybrid retrieval with metadata filters pushed down to both legs",
      "A local profile with no service and no API key",
      "API keys with scopes, per-key rate limits and RFC 9457 errors",
      "A standing rule that a claim without a measurement is a bug",
    ],
    example: {
      title: "From folder to cited answer",
      language: "bash",
      code: `pip install "fasterrag[all]>=0.1.0b1"
fasterrag config init

fasterrag ingest ./my-docs/
fasterrag query "What does the vendor agreement say about termination?"`,
    },
    facts: [
      { label: "Runtime", value: "Python 3.12+, FastAPI" },
      { label: "Interfaces", value: "REST API, CLI, Python package" },
      { label: "Licence", value: "Apache-2.0" },
    ],
    links: [
      { label: "Documentation", href: "https://docs-fasterrag.fortiqo.xyz", kind: "docs" },
      { label: "GitHub", href: "https://github.com/balrajsingh165/FasterRag", kind: "code" },
    ],
    domain: "docs-fasterrag.fortiqo.xyz",
  },
  {
    slug: "sentinel",
    console: {
      command: 'sentinel publish manifest.json',
      output: ['bundled · signed · pushed to the registry', 'verification queued: sast · supply-chain · sandbox · red-team'],
    },
    name: "Sentinel",
    status: "In development",
    category: "Verified AI agent marketplace",
    tagline: "Buy verified agents. Pay on outcome.",
    summary:
      "The trust and settlement layer for the AI agent economy. Developers publish agents that are independently security-verified; buyers discover, invoke and pay for them with honest trust scores behind every listing.",
    problem:
      "Anyone can publish an AI agent, and buyers have no way to tell a careful one from a dangerous one before handing it their data and their money.",
    steps: [
      {
        title: "Publish",
        body: "A developer pushes an agent with the SDK or CLI. It is bundled, signed and versioned in the registry.",
      },
      {
        title: "Verify",
        body: "Static analysis, supply-chain scanning, sandboxed dynamic runs and prompt-injection red-teaming produce a trust score.",
      },
      {
        title: "Settle",
        body: "Buyers invoke agents through one gateway with metered billing, and high-stakes work can carry a bonded outcome guarantee.",
      },
    ],
    features: [
      "Verification across SAST, supply chain, dynamic detonation and red-teaming",
      "One gateway for auth, rate limits, metering, MCP and A2A",
      "A double-entry ledger with credits and developer payouts",
      "Python and TypeScript SDKs and a CLI",
    ],
    example: {
      title: "Publish an agent for verification",
      language: "bash",
      code: `sentinel login                     # store your API key
sentinel run                       # local REST + MCP server on 127.0.0.1:8000
sentinel publish manifest.json     # bundle, push, start verification`,
    },
    facts: [
      { label: "Platform", value: "Gateway, core API, verify, billing, registry" },
      { label: "SDKs", value: "Python, TypeScript, CLI" },
      { label: "Protocols", value: "REST, MCP, A2A" },
    ],
    links: [{ label: "Website", href: "https://sentinel.fortiqo.xyz", kind: "site" }],
    domain: "sentinel.fortiqo.xyz",
  },
  {
    slug: "twinrun",
    console: {
      command: 'twinrun compare --copybook demo/ACCOUNT.cpy --key ACCT-ID',
      output: ['legacy and target aligned by ACCT-ID', '5 differences, clustered by field and pattern'],
    },
    name: "Twinrun",
    status: "Pre-release",
    category: "Migration verification",
    tagline: "Prove the new system behaves like the old one.",
    summary:
      "Independent behavioural-equivalence verification for legacy migrations. Twinrun compares what the legacy system produced with what its replacement produces, field by field, and turns the result into evidence a risk committee or auditor can check.",
    problem:
      "A mainframe migration is signed off on a vendor's word. Nobody can show, record by record, that the new system computes the same balances as the one it replaces.",
    steps: [
      {
        title: "Decode",
        body: "Reads COBOL copybooks with REDEFINES and OCCURS, and decodes EBCDIC, packed and zoned decimal exactly.",
      },
      {
        title: "Compare",
        body: "Aligns legacy and target records by key and compares typed fields with explicit tolerances and control totals.",
      },
      {
        title: "Triage",
        body: "Clusters differences by field and pattern with counts and examples, and exits with CI-friendly codes.",
      },
    ],
    features: [
      "EBCDIC code pages CP037, CP500, CP1047 and CP1140",
      "Exact decimal tolerance checks, never floating point",
      "Text and JSON reports with CI exit codes",
      "Vendor- and cloud-neutral: it never rewrites code",
    ],
    example: {
      title: "Compare legacy and target output",
      language: "bash",
      code: `twinrun demo ./demo     # synthetic copybook with five known defects

twinrun compare --copybook demo/ACCOUNT.cpy \\
  --legacy demo/legacy.dat --target demo/target.dat \\
  --key ACCT-ID --codepage CP037 --byte-order big \\
  --ignore RUN-STAMP`,
    },
    facts: [
      { label: "Built in", value: "Rust" },
      { label: "Interface", value: "Command line, JSON reports" },
      { label: "Licence", value: "Apache-2.0" },
    ],
    links: [
      { label: "Documentation", href: "https://docs-twinrun.fortiqo.xyz", kind: "docs" },
      { label: "GitHub", href: "https://github.com/balrajsingh165/Twinrun", kind: "code" },
    ],
    domain: "docs-twinrun.fortiqo.xyz",
  },
  {
    slug: "chesterton",
    console: {
      command: 'chesterton why billing/invoice.py:130-150',
      output: ['InvoiceService.apply_discount · Risk 74 HIGH', 'applied after tax for an EU VAT audit [PR #482] [FIN-219]'],
    },
    name: "Chesterton",
    status: "In development",
    category: "Code history intelligence",
    tagline: "Know why the fence is there.",
    summary:
      "git blame tells you who. Chesterton tells you why, by linking every piece of code to the commits, pull requests, tickets, chats and docs that explain it, and warns you in review before you remove something that exists for a reason.",
    problem:
      "Every older codebase has code that looks wrong but is right. The reason lives in a PR, a ticket or a 2 a.m. incident thread, and recovering it takes an hour or fails, so fixed bugs come back.",
    steps: [
      {
        title: "Link",
        body: "Ingests git history, pull requests, issues and docs, and builds an evidence graph from code to its reasons.",
      },
      {
        title: "Explain",
        body: "Answers why a line, function or file exists, with a timeline and a citation for every claim.",
      },
      {
        title: "Guard",
        body: "Scores risky code and warns in pull requests before a workaround with a history is deleted.",
      },
    ],
    features: [
      "Cited answers to why code exists",
      "Risk scores for code tied to incidents and reverts",
      "Expertise maps: who still knows this code",
      "Open source and self-hostable",
    ],
    example: {
      title: "Ask why a block of code exists",
      language: "text",
      code: `$ chesterton why billing/invoice.py:130-150

InvoiceService.apply_discount   Risk 74 HIGH

Why
  Discounts are applied after tax because an EU VAT
  audit required it.                [PR #482] [FIN-219]`,
    },
    facts: [
      { label: "Interfaces", value: "CLI, web, PR bot, MCP" },
      { label: "Hosting", value: "Self-hosted" },
      { label: "Licence", value: "Apache-2.0" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/balrajsingh165/Chesterton", kind: "code" }],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
