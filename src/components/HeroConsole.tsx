"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Mark } from "@/components/Logo";
import type { Product, Status } from "@/lib/products";

export type ConsoleSession = {
  slug: Product["slug"];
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
      className="relative mx-auto max-w-5xl overflow-hidden rounded-[22px] border border-night bg-night text-[#f4f1ea] shadow-[0_50px_100px_-40px_rgba(21,19,15,0.55)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="font-mono text-[0.7rem] text-[#8a8378]">~/fortiqo — {session.slug}</span>
        <span className="w-12" />
      </div>
      <div className="grid md:grid-cols-[250px_1fr]">
        <ul
          className="flex gap-1 overflow-x-auto border-b border-white/10 p-2 md:flex-col md:border-b-0 md:border-r"
          role="tablist"
          aria-label="Products"
        >
          {sessions.map((item, i) => {
            const active = i === index;
            return (
              <li key={item.slug} className="shrink-0">
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => select(i)}
                  className={`relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    active ? "bg-white/[0.08]" : "hover:bg-white/[0.04]"
                  }`}
                >
                  <Mark
                    name={item.slug}
                    className={`h-7 w-7 shrink-0 rounded-[7px] ring-1 transition-opacity ${
                      active ? "ring-[#f2600c]/70" : "opacity-60 ring-white/10"
                    }`}
                  />
                  <span className="min-w-0">
                    <span className={`block text-sm font-medium ${active ? "text-white" : "text-[#bdb6aa]"}`}>
                      {item.name}
                    </span>
                    <span className="hidden truncate text-xs text-[#8a8378] md:block">{item.category}</span>
                  </span>
                  {active && !reduced ? (
                    <span
                      key={`${item.slug}-${index}`}
                      className="progress absolute inset-x-3 bottom-1 hidden h-px origin-left bg-[#f2600c] md:block"
                      style={{ animationDuration: `${item.command.length * TYPE_MS + HOLD_MS}ms` }}
                    />
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex min-h-[250px] flex-col p-6 font-mono text-[0.84rem] leading-relaxed md:p-8" aria-live="polite">
          <p className="whitespace-pre-wrap break-words">
            <span className="text-[#ff8a3d]">❯ </span>
            <span className="text-white">{reduced ? session.command : session.command.slice(0, typed)}</span>
            {!done ? <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-[#ff8a3d]" /> : null}
          </p>
          <div className={`mt-4 space-y-1.5 transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"}`}>
            {session.output.map((line, i) => (
              <p key={line} className={i === session.output.length - 1 ? "text-[#7ee2a8]" : "text-[#bdb6aa]"}>
                {i === session.output.length - 1 ? "✓ " : ""}
                {line}
              </p>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between gap-4 pt-6 font-sans">
            <span className="text-xs text-[#8a8378]">{session.status}</span>
            <Link href={`/products/${session.slug}`} className="text-xs text-[#d9d4ca] transition-colors hover:text-[#ff8a3d]">
              Open {session.name} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
