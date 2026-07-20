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
};

export default nextConfig;
