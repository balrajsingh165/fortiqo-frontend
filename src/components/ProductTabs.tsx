"use client";

import { useId, useState, type ReactNode } from "react";

export function ProductTabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <div className="flex h-full flex-col">
      <div role="tablist" aria-label="Product details" className="flex gap-1 self-start rounded-full border border-line bg-sunk p-1">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls={`${id}-panel-${i}`}
            onClick={() => setActive(i)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${
              active === i ? "bg-ink text-white shadow-sm" : "text-ink-2 hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="relative mt-5 flex-1">
        {tabs.map((tab, i) => (
          <div
            key={tab.label}
            id={`${id}-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${i}`}
            hidden={active !== i}
            className="tab-panel h-full"
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}
