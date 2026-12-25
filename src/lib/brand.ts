import type { MarkName } from "@/components/Logo";

export type Property = {
  mark: MarkName;
  name: string;
  role: string;
  url: string;
  host: string;
};

export const ecosystem: Property[] = [
  { mark: "fortiqo", name: "Fortiqo", role: "Home", url: "https://fortiqo.xyz", host: "fortiqo.xyz" },
  { mark: "keystone", name: "Keystone", role: "AI code guardrails", url: "https://keystone.fortiqo.xyz", host: "keystone.fortiqo.xyz" },
  { mark: "fasterrag", name: "FasterRag", role: "Retrieval-augmented generation", url: "https://docs-fasterrag.fortiqo.xyz", host: "docs-fasterrag.fortiqo.xyz" },
  { mark: "sentinel", name: "Sentinel", role: "Verified AI agent marketplace", url: "https://sentinel.fortiqo.xyz", host: "sentinel.fortiqo.xyz" },
  { mark: "twinrun", name: "Twinrun", role: "Migration verification", url: "https://docs-twinrun.fortiqo.xyz", host: "docs-twinrun.fortiqo.xyz" },
  { mark: "chesterton", name: "Chesterton", role: "Code history intelligence", url: "https://github.com/balrajsingh165/Chesterton", host: "github.com/balrajsingh165/Chesterton" },
];
