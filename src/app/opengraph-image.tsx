import { OG_SIZE, renderCard } from "@/lib/og";

export const alt = "Fortiqo: software you can verify. Keystone, FasterRag, Sentinel, Twinrun and Chesterton.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderCard({
    mark: "fortiqo",
    eyebrow: "Developer tools",
    title: "Software you can verify.",
    subtitle: "Keystone · FasterRag · Sentinel · Twinrun · Chesterton",
    footer: "fortiqo.xyz",
  });
}
