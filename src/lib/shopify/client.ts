import "server-only";

/**
 * Client minimal pour l'API Storefront de Shopify.
 *
 * On n'utilise volontairement aucune librairie GraphQL : les requêtes sont
 * peu nombreuses et `fetch` suffit, ce qui garde le bundle léger et le
 * comportement de cache de Next.js parfaitement lisible.
 */

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

// Version relevée dans l'admin de la boutique (juillet 2026). Shopify publie
// une version par trimestre et en maintient chacune un an : à réévaluer
// annuellement, pas à chaque sortie.
const API_VERSION = process.env.SHOPIFY_API_VERSION ?? "2026-07";

/**
 * Indique si la boutique est réellement branchée.
 * Tant que c'est faux, l'application sert le jeu de données de démonstration.
 */
export const isShopifyConfigured = Boolean(domain && token);

type GraphQLResponse<T> = {
  data?: T;
  errors?: { message: string }[];
};

export class ShopifyError extends Error {
  constructor(message: string) {
    super(`Shopify : ${message}`);
    this.name = "ShopifyError";
  }
}

export async function shopifyFetch<T>({
  query,
  variables,
  tags,
  revalidate = 300,
}: {
  query: string;
  variables?: Record<string, unknown>;
  tags?: string[];
  revalidate?: number | false;
}): Promise<T> {
  if (!isShopifyConfigured) {
    throw new ShopifyError(
      "identifiants absents (SHOPIFY_STORE_DOMAIN, SHOPIFY_STOREFRONT_ACCESS_TOKEN)",
    );
  }

  const response = await fetch(
    `https://${domain}/api/${API_VERSION}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token as string,
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate, tags },
    },
  );

  if (!response.ok) {
    throw new ShopifyError(`réponse HTTP ${response.status}`);
  }

  const body = (await response.json()) as GraphQLResponse<T>;

  if (body.errors?.length) {
    throw new ShopifyError(body.errors.map((e) => e.message).join(" · "));
  }

  if (!body.data) {
    throw new ShopifyError("réponse vide");
  }

  return body.data;
}
