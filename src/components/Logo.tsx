export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M4 9V4h6v3h4V4h4v3h4V4h6v5l-2 2v17H6V11Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 28v-7a4 4 0 0 1 8 0v7" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="15" r="2" fill="var(--accent)" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-ink">
      <LogoMark />
      <span className="font-display text-lg font-bold tracking-tight">Fortiqo</span>
    </span>
  );
}
