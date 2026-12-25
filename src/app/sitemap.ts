import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { productUrl, SITE_URL } from "@/lib/seo";

const UPDATED = "2026-12-26";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: UPDATED, changeFrequency: "weekly", priority: 1, images: [`${SITE_URL}/opengraph-image`] },
    ...products.map((product) => ({
      url: productUrl(product.slug),
      lastModified: UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: [`${SITE_URL}/brand/${product.slug}.svg`],
    })),
  ];
}
