"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Status } from "@/lib/products";

export type ConsoleSession = {
  slug: string;
  name: string;
  category: string;
  status: Status;
  command: string;
  output: string[];
};

const TYPE_MS = 28;
const HOLD_MS = 3200;

export function HeroConsole({ sessions }: { sessions: ConsoleSession[] }) {
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [paused, setPaused] = useState(false);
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
    if (reduced || (done && paused)) {
      return;
    }
    const timer = done
      ? window.setTimeout(() => {
          setTyped(0);
          setIndex((current) => (current + 1) % sessions.length);
        }, HOLD_MS)
      : window.setTimeout(() => setTyped((count) => count + 1), TYPE_MS);
    return () => window.clearTimeout(timer);
  }, [done, paused, reduced, sessions.length, typed]);

  const select = (i: number) => {
    setIndex(i);
    setTyped(0);
  };

  return (
    <div
      className="console relative mx-auto max-w-5xl overflow-hidden rounded-[22px] border border-line-strong bg-[#0a0b0d]/90 shadow-[0_40px_120px_-40px_rgba(255,138,61,0.35)] backdrop-blur-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </span>
        <span className="font-mono text-[0.7rem] text-ink-3">fortiqo — {session.slug}</span>
        <span className="w-12" />
      </div>
      <div className="grid md:grid-cols-[240px_1fr]">
        <ul className="flex gap-1 overflow-x-auto border-b border-line p-2 md:flex-col md:border-b-0 md:border-r" role="tablist" aria-label="Products">
          {sessions.map((item, i) => {
            const active = i === index;
            return (
              <li key={item.slug} className="shrink-0">
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => select(i)}
                  className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    active ? "bg-white/[0.05]" : "hover:bg-white/[0.03]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                      active ? "bg-accent shadow-[0_0_12px_var(--accent)]" : "bg-white/15"
                    }`}
                  />
                  <span className="min-w-0">
                    <span className={`block text-sm font-medium ${active ? "text-ink" : "text-ink-2"}`}>{item.name}</span>
                    <span className="hidden truncate text-xs text-ink-3 md:block">{item.category}</span>
                  </span>
                  {active && !reduced ? (
                    <span
                      key={`${item.slug}-${index}`}
                      className="progress absolute inset-x-3 bottom-1 hidden h-px origin-left bg-accent/60 md:block"
                      style={{ animationDuration: `${item.command.length * TYPE_MS + HOLD_MS}ms` }}
                    />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex min-h-[230px] flex-col p-6 font-mono text-[0.82rem] leading-relaxed md:p-7" aria-live="polite">
          <p className="whitespace-pre-wrap break-words">
            <span className="text-accent">❯ </span>
            <span className="text-ink">{reduced ? session.command : session.command.slice(0, typed)}</span>
            {!done ? <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent" /> : null}
          </p>
          <div className={`mt-4 space-y-1.5 transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"}`}>
            {session.output.map((line, i) => (
              <p key={line} className={i === session.output.length - 1 ? "text-accent" : "text-ink-2"}>
                {line}
              </p>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between gap-4 pt-6 font-sans">
            <span className="text-xs text-ink-3">{session.status}</span>
            <Link
              href={`/products/${session.slug}`}
              className="text-xs text-ink-2 transition-colors hover:text-accent"
            >
              Open {session.name} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
