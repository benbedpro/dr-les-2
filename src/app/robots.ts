import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Ces routes n'ont aucune valeur pour un moteur de recherche.
      disallow: ["/api/", "/mentions-legales", "/cgv"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
