import type { Status } from "@/lib/products";

const tone: Record<Status, string> = {
  Released: "border-accent-line bg-accent-soft text-accent",
  Beta: "border-line-strong bg-white/[0.04] text-ink",
  "Pre-release": "border-line-strong bg-white/[0.03] text-ink-2",
  "In development": "border-line bg-transparent text-ink-3",
};

export function StatusPill({ status, version }: { status: Status; version?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] ${tone[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${status === "Released" ? "bg-accent pulse-dot" : "bg-current opacity-70"}`}
      />
      {status}
      {version ? <span className="opacity-60">· {version}</span> : null}
    </span>
  );
}
