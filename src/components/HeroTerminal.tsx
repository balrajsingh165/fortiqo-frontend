"use client";

import { useEffect, useState } from "react";

type Session = { product: string; command: string; output: string[] };

const sessions: Session[] = [
  {
    product: "keystone",
    command: "keystone sync && keystone check",
    output: ["58 written, 0 unchanged, 0 deleted.", "✓ every generated file matches the rulebook"],
  },
  {
    product: "fasterrag",
    command: 'fasterrag query "What is the notice period?"',
    output: ["Either party may terminate with 30 days' written notice. [1]", "[1] vendor-agreement.pdf"],
  },
  {
    product: "sentinel",
    command: "sentinel publish manifest.json",
    output: ["bundled · signed · pushed to registry", "verification queued: sast, supply-chain, sandbox, red-team"],
  },
  {
    product: "twinrun",
    command: "twinrun compare --copybook demo/ACCOUNT.cpy --key ACCT-ID …",
    output: ["records aligned by ACCT-ID", "5 differences, clustered by field and pattern"],
  },
  {
    product: "chesterton",
    command: "chesterton why billing/invoice.py:130-150",
    output: ["Discounts are applied after tax because an EU VAT", "audit required it.  [PR #482] [FIN-219]"],
  },
];

const TYPE_MS = 34;
const HOLD_MS = 2600;

export function HeroTerminal() {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [reduced, setReduced] = useState(false);

  const session = sessions[index];
  const done = reduced || typed >= session.command.length;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) {
      return;
    }
    const timer = done
      ? window.setTimeout(() => {
          setTyped(0);
          setIndex((current) => (current + 1) % sessions.length);
        }, HOLD_MS)
      : window.setTimeout(() => setTyped((count) => count + 1), TYPE_MS);
    return () => window.clearTimeout(timer);
  }, [done, reduced, typed]);

  return (
    <div className="glass overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </span>
        <div className="flex gap-1" role="tablist" aria-label="Product sessions">
          {sessions.map((item, i) => (
            <button
              key={item.product}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => {
                setIndex(i);
                setTyped(0);
              }}
              className={`rounded-md px-2 py-0.5 font-mono text-[0.65rem] transition-colors ${
                i === index ? "bg-accent-soft text-accent" : "text-ink-3 hover:text-ink-2"
              }`}
            >
              {item.product}
            </button>
          ))}
        </div>
      </div>
      <div className="min-h-[188px] p-5 font-mono text-[0.8rem] leading-relaxed" aria-live="polite">
        <p className="whitespace-pre-wrap break-words">
          <span className="text-ink-3">~ $ </span>
          <span className="text-ink">{reduced ? session.command : session.command.slice(0, typed)}</span>
          {!done ? <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent" /> : null}
        </p>
        {done ? (
          <div className="mt-3 space-y-1">
            {session.output.map((line, i) => (
              <p key={line} className={i === 0 ? "text-ink-2" : "text-accent"}>
                {line}
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
