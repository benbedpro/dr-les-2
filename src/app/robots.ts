import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Ces routes n'ont aucune valeur pour un moteur de recherche. `/brief` et
      // `/suivi` sont en plus des pages internes, qui portent des données
      // personnelles : elles sont déjà en `noindex`, ceci évite le crawl.
      disallow: ["/api/", "/mentions-legales", "/cgv", "/brief", "/suivi"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
