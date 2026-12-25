import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://fortiqo.xyz" },
    ...products.map((product) => ({ url: `https://fortiqo.xyz/products/${product.slug}` })),
  ];
}
