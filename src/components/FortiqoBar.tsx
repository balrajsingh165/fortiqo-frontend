import { Mark } from "@/components/Logo";
import { ecosystem } from "@/lib/brand";

export function FortiqoBar() {
  const products = ecosystem.slice(1);
  return (
    <div className="relative z-50 border-b border-line bg-night text-[#f4f1ea]">
      <div className="mx-auto flex h-9 max-w-6xl items-center gap-5 overflow-x-auto px-6 text-[0.78rem] [scrollbar-width:none]">
        <span className="shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#a8a196]">
          Fortiqo products
        </span>
        <ul className="flex items-center gap-4">
          {products.map((item) => (
            <li key={item.mark} className="shrink-0">
              <a
                href={item.url}
                className="flex items-center gap-1.5 text-[#d9d4ca] transition-colors hover:text-white"
              >
                <Mark name={item.mark} className="h-4 w-4 rounded-[4px] ring-1 ring-white/15" />
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
