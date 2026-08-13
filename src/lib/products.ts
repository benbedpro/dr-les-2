import "server-only";

import { collections as catalogueCollections, products as catalogueProducts } from "./catalogue";
import { isShopifyConfigured, shopifyFetch } from "./shopify/client";
import {
  GET_COLLECTION_PRODUCTS,
  GET_PRODUCT_BY_HANDLE,
  GET_PRODUCTS,
} from "./shopify/queries";
import type {
  Collection,
  CollectionHandle,
  PersoField,
  Product,
  ProductImage,
} from "./types";

/**
 * Point d'accès unique aux produits.
 *
 * Tant que Shopify n'est pas configuré, tout passe par le catalogue local :
 * le site reste entièrement navigable. Dès que les variables d'environnement
 * sont renseignées, les mêmes fonctions interrogent l'API Storefront sans
 * qu'aucun composant n'ait à changer.
 */

const VALID_COLLECTIONS: CollectionHandle[] = [
  "perles",
  "sublimation",
  "fleurs-deco",
];

export function isCollectionHandle(value: string): value is CollectionHandle {
  return (VALID_COLLECTIONS as string[]).includes(value);
}

/* ------------------------------------------------------------------ */
/* Traduction des réponses Shopify vers nos types                      */
/* ------------------------------------------------------------------ */

type ShopifyProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  availableForSale: boolean;
  persoFields: { value: string } | null;
  leadTime: { value: string } | null;
  priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
  compareAtPriceRange: { minVariantPrice: { amount: string } } | null;
  collections: { nodes: { handle: string }[] };
  images: {
    nodes: {
      url: string;
      altText: string | null;
      width: number | null;
      height: number | null;
    }[];
  };
  variants: { nodes: { id: string; availableForSale: boolean }[] };
};

/** Convertit "14.90" en 1490 centimes, sans arithmétique flottante hasardeuse. */
function toCents(amount: string): number {
  return Math.round(Number.parseFloat(amount) * 100);
}

/**
 * Le metafield est saisi à la main dans l'admin : on ne peut pas supposer
 * qu'il est valide. En cas de JSON cassé, on retourne une liste vide plutôt
 * que de faire tomber la fiche produit — la cliente doit pouvoir se tromper
 * sans casser sa boutique.
 */
function parsePersoFields(raw: string | undefined, handle: string): PersoField[] {
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      console.warn(`[produits] perso_fields de "${handle}" n'est pas un tableau`);
      return [];
    }
    return parsed as PersoField[];
  } catch {
    console.warn(`[produits] perso_fields de "${handle}" : JSON invalide`);
    return [];
  }
}

function mapImages(node: ShopifyProduct, title: string): ProductImage[] {
  const images = node.images.nodes.map((image) => ({
    url: image.url,
    alt: image.altText ?? title,
    width: image.width ?? 1000,
    height: image.height ?? 1000,
  }));

  // Une fiche sans image casserait la mise en page : on garde un visuel neutre.
  if (images.length === 0) {
    return [
      { url: "/placeholders/perles-1.svg", alt: title, width: 1000, height: 1000 },
    ];
  }

  return images;
}

function mapProduct(node: ShopifyProduct): Product {
  // Un produit appartient souvent à plusieurs collections, dont des collections
  // techniques créées par Shopify ("frontpage"). On retient la première qui
  // corresponde à l'un de nos trois univers.
  const collectionHandle =
    node.collections.nodes.map((c) => c.handle).find(isCollectionHandle) ??
    "perles";
  const compareAt = node.compareAtPriceRange?.minVariantPrice.amount;
  const compareAtCents = compareAt ? toCents(compareAt) : undefined;
  const priceCents = toCents(node.priceRange.minVariantPrice.amount);

  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    excerpt: node.description.split("\n")[0]?.slice(0, 140) ?? "",
    description: node.description,
    priceCents,
    // Shopify renvoie parfois un prix barré égal au prix : on l'ignore alors.
    compareAtPriceCents:
      compareAtCents && compareAtCents > priceCents ? compareAtCents : undefined,
    currency: "EUR",
    collection: collectionHandle,
    images: mapImages(node, node.title),
    available: node.availableForSale,
    leadTime: node.leadTime?.value,
    variantId: node.variants.nodes[0]?.id ?? "",
    persoFields: parsePersoFields(node.persoFields?.value, node.handle),
  };
}

/* ------------------------------------------------------------------ */
/* API publique                                                        */
/* ------------------------------------------------------------------ */

export async function getProducts(): Promise<Product[]> {
  if (!isShopifyConfigured) return catalogueProducts;

  const data = await shopifyFetch<{ products: { nodes: ShopifyProduct[] } }>({
    query: GET_PRODUCTS,
    variables: { first: 100 },
    tags: ["produits"],
  });

  return data.products.nodes.map(mapProduct);
}

export async function getProduct(handle: string): Promise<Product | null> {
  if (!isShopifyConfigured) {
    return catalogueProducts.find((product) => product.handle === handle) ?? null;
  }

  const data = await shopifyFetch<{ product: ShopifyProduct | null }>({
    query: GET_PRODUCT_BY_HANDLE,
    variables: { handle },
    tags: ["produits", `produit-${handle}`],
  });

  return data.product ? mapProduct(data.product) : null;
}

export async function getCollections(): Promise<Collection[]> {
  // Les trois univers sont structurants pour le site : on garde leurs textes
  // et visuels d'introduction en dur plutôt que de les rendre modifiables.
  return catalogueCollections;
}

export async function getCollection(
  handle: CollectionHandle,
): Promise<Collection | null> {
  return catalogueCollections.find((c) => c.handle === handle) ?? null;
}

export async function getCollectionProducts(
  handle: CollectionHandle,
): Promise<Product[]> {
  if (!isShopifyConfigured) {
    return catalogueProducts.filter((product) => product.collection === handle);
  }

  const data = await shopifyFetch<{
    collection: { products: { nodes: ShopifyProduct[] } } | null;
  }>({
    query: GET_COLLECTION_PRODUCTS,
    variables: { handle, first: 100 },
    tags: ["produits", `collection-${handle}`],
  });

  return data.collection?.products.nodes.map(mapProduct) ?? [];
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  const all = await getProducts();
  const featured = all.filter((product) => product.featured);
  // Si personne n'a coché « mis en avant », on montre quand même quelque chose.
  return (featured.length > 0 ? featured : all).slice(0, limit);
}
