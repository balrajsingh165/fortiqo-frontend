export type MarkName = "fortiqo" | "keystone" | "fasterrag" | "sentinel" | "twinrun" | "chesterton";

const INK = "#15130f";
const PAPER = "#ffffff";
const EMBER = "#f2600c";

function Glyph({ name }: { name: MarkName }) {
  switch (name) {
    case "keystone":
      return (
        <>
          <path d="M9.5 25v-8.5a6.5 6.5 0 0 1 13 0V25" fill="none" stroke={PAPER} strokeWidth="3.4" />
          <path d="M13 5.6h6l-1.3 6.6h-3.4Z" fill={EMBER} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
        </>
      );
    case "fasterrag":
      return (
        <>
          <path d="M12.5 8H9v16h3.5M19.5 8H23v16h-3.5" fill="none" stroke={PAPER} strokeWidth="3.2" />
          <rect x="14.4" y="11" width="3.2" height="10" rx="0.6" fill={EMBER} />
        </>
      );
    case "sentinel":
      return (
        <>
          <path
            d="M16 6.5 24 9.6v6.1c0 4.9-3.3 8.3-8 10-4.7-1.7-8-5.1-8-10V9.6Z"
            fill="none"
            stroke={PAPER}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path d="m12.4 16 2.6 2.6 4.8-5.2" fill="none" stroke={EMBER} strokeWidth="2.8" />
        </>
      );
    case "twinrun":
      return (
        <>
          <rect x="8" y="10" width="16" height="4" rx="1" fill={PAPER} />
          <rect x="8" y="18" width="16" height="4" rx="1" fill={EMBER} />
        </>
      );
    case "chesterton":
      return (
        <>
          <rect x="7.5" y="16" width="17" height="2.4" fill={PAPER} />
          <path d="M8.5 25V12l2-2.6 2 2.6v13Z" fill={PAPER} />
          <path d="M14 25V12l2-2.6 2 2.6v13Z" fill={EMBER} />
          <path d="M19.5 25V12l2-2.6 2 2.6v13Z" fill={PAPER} />
        </>
      );
    default:
      return (
        <>
          <path d="M9 7h3v2.4h2.4V7h3v2.4h2.4V7H23v6H14v2.6h6.5v4.2H14V25H9Z" fill={PAPER} />
          <rect x="19.6" y="21.2" width="3.8" height="3.8" rx="0.5" fill={EMBER} />
        </>
      );
  }
}

export function Mark({ name = "fortiqo", className = "h-8 w-8" }: { name?: MarkName; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill={INK} />
      <Glyph name={name} />
    </svg>
  );
}

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className="flex items-center gap-2.5 text-ink">
      <Mark className={size === "lg" ? "h-10 w-10" : "h-8 w-8"} />
      <span
        className={`font-display font-extrabold tracking-[-0.04em] ${size === "lg" ? "text-2xl" : "text-[1.3rem]"}`}
      >
        Fortiqo
      </span>
    </span>
  );
}
