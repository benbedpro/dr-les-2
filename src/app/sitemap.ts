import type { MetadataRoute } from "next";
import { getCollections, getProducts } from "@/lib/products";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, collections] = await Promise.all([
    getProducts(),
    getCollections(),
  ]);

  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = (
    [
      { url: site.url, changeFrequency: "weekly", priority: 1 },
      { url: `${site.url}/boutique`, changeFrequency: "weekly", priority: 0.9 },
      { url: `${site.url}/sur-mesure`, changeFrequency: "monthly", priority: 0.8 },
      { url: `${site.url}/a-propos`, changeFrequency: "yearly", priority: 0.5 },
      { url: `${site.url}/contact`, changeFrequency: "yearly", priority: 0.5 },
      { url: `${site.url}/avis`, changeFrequency: "monthly", priority: 0.6 },
      { url: `${site.url}/faq`, changeFrequency: "monthly", priority: 0.5 },
      {
        url: `${site.url}/livraison-retours`,
        changeFrequency: "yearly",
        priority: 0.3,
      },
    ] satisfies MetadataRoute.Sitemap
  ).map((page) => ({ ...page, lastModified: now }));

  return [
    ...staticPages,
    ...collections.map((collection) => ({
      url: `${site.url}/boutique/${collection.handle}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...products.map((product) => ({
      url: `${site.url}/produit/${product.handle}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
