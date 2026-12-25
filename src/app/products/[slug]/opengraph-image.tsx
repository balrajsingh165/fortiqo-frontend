import { OG_SIZE, renderCard } from "@/lib/og";
import { getProduct, products } from "@/lib/products";

export const alt = "A Fortiqo product";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug) ?? products[0];
  return renderCard({
    mark: product.slug,
    eyebrow: `${product.category} · ${product.status}`,
    title: product.name,
    subtitle: product.tagline,
    footer: `fortiqo.xyz/products/${product.slug}`,
  });
}
