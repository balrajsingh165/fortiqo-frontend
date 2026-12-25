import type { Status } from "@/lib/products";

const tone: Record<Status, string> = {
  Released: "border-accent-line bg-accent-soft text-accent-ink",
  Beta: "border-[#c7d7fe] bg-[#eef3ff] text-[#3347b0]",
  "Pre-release": "border-[#c9e6d3] bg-[#ecf8f0] text-[#17794a]",
  "In development": "border-line-strong bg-sunk text-ink-2",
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
