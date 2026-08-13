import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // CDN Shopify — sert toutes les images produits.
      { protocol: "https", hostname: "cdn.shopify.com" },
      // Vercel Blob — photos envoyées par les clients pour la personnalisation.
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      // Placeholders utilisés tant que les vraies photos ne sont pas fournies.
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },

  /**
   * La boutique était découpée en trois univers ; elle ne l'est plus, le
   * catalogue tenant sur une seule page. Ces URL ont pu être indexées ou
   * partagées : on les redirige plutôt que de les laisser tomber en 404.
   */
  async redirects() {
    return [
      {
        source: "/boutique/:collection(perles|sublimation|fleurs-deco)",
        destination: "/boutique",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
