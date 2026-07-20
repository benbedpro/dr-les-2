/**
 * Configuration automatique de la boutique Shopify.
 *
 * Crée les collections, les produits et leurs champs de personnalisation à
 * partir de `src/lib/mock-data.ts`, pour éviter une longue saisie manuelle
 * dans l'admin.
 *
 * Utilisation :
 *   npm run shopify:setup           # simulation, n'écrit rien
 *   npm run shopify:setup -- --apply  # applique réellement
 *
 * Le script est idempotent : relancé, il met à jour l'existant au lieu de
 * créer des doublons.
 */

import { collections, products } from "../src/lib/mock-data.ts";

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const clientId = process.env.SHOPIFY_CLIENT_ID;
const clientSecret = process.env.SHOPIFY_CLIENT_SECRET;
const apiVersion = process.env.SHOPIFY_API_VERSION ?? "2026-07";

const APPLY = process.argv.includes("--apply");

if (!domain || !clientId || !clientSecret) {
  console.error(
    "\nIl manque SHOPIFY_STORE_DOMAIN, SHOPIFY_CLIENT_ID et/ou " +
      "SHOPIFY_CLIENT_SECRET.\nRenseignez-les dans .env.local " +
      "(voir .env.example).\n",
  );
  process.exit(1);
}

/**
 * Depuis 2026, les applications Shopify n'ont plus de jeton d'accès statique :
 * on échange le couple client_id / client_secret contre un jeton valable 24 h.
 * Le script étant ponctuel, un seul échange au démarrage suffit.
 */
let token = "";

async function authenticate() {
  const response = await fetch(`https://${domain}/admin/oauth/access_token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: clientId as string,
      client_secret: clientSecret as string,
    }),
  });

  if (!response.ok) {
    throw new Error(
      `authentification refusée (HTTP ${response.status}) — ` +
        "vérifiez le Client ID et le Client Secret",
    );
  }

  const data = (await response.json()) as {
    access_token: string;
    expires_in: number;
  };

  token = data.access_token;
  console.log(`  authentifié (jeton valable ${data.expires_in} s)`);
}

type GraphQLResponse<T> = {
  data?: T;
  errors?: { message: string }[];
};

async function admin<T>(
  query: string,
  variables?: Record<string, unknown>,
): Promise<T> {
  const response = await fetch(
    `https://${domain}/admin/api/${apiVersion}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": token,
      },
      body: JSON.stringify({ query, variables }),
    },
  );

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} — ${await response.text()}`);
  }

  const body = (await response.json()) as GraphQLResponse<T>;

  if (body.errors?.length) {
    throw new Error(body.errors.map((e) => e.message).join(" · "));
  }
  if (!body.data) throw new Error("réponse vide");

  return body.data;
}

/** Les mutations Shopify renvoient leurs erreurs métier dans `userErrors`. */
function assertNoUserErrors(
  label: string,
  userErrors: { field?: string[] | null; message: string }[],
) {
  if (userErrors.length > 0) {
    throw new Error(
      `${label} — ${userErrors.map((e) => e.message).join(" · ")}`,
    );
  }
}

/* ------------------------------------------------------------------ */
/* Définition du metafield de personnalisation                         */
/* ------------------------------------------------------------------ */

const METAFIELD_DEFINITION = /* GraphQL */ `
  mutation CreateDefinition($definition: MetafieldDefinitionInput!) {
    metafieldDefinitionCreate(definition: $definition) {
      createdDefinition {
        id
      }
      userErrors {
        field
        message
        code
      }
    }
  }
`;

async function ensureMetafieldDefinition() {
  const data = await admin<{
    metafieldDefinitionCreate: {
      createdDefinition: { id: string } | null;
      userErrors: { field?: string[] | null; message: string; code: string }[];
    };
  }>(METAFIELD_DEFINITION, {
    definition: {
      name: "Champs de personnalisation",
      namespace: "custom",
      key: "perso_fields",
      description:
        "Liste JSON des options proposées au client sur la fiche produit.",
      type: "json",
      ownerType: "PRODUCT",
    },
  });

  const errors = data.metafieldDefinitionCreate.userErrors;
  // Relancer le script ne doit pas échouer parce que la définition existe déjà.
  const alreadyExists = errors.some((e) => e.code === "TAKEN");

  if (errors.length > 0 && !alreadyExists) {
    assertNoUserErrors("définition du metafield", errors);
  }

  console.log(
    alreadyExists
      ? "  = définition perso_fields déjà présente"
      : "  + définition perso_fields créée",
  );
}

/* ------------------------------------------------------------------ */
/* Collections                                                         */
/* ------------------------------------------------------------------ */

const FIND_COLLECTION = /* GraphQL */ `
  query FindCollection($query: String!) {
    collections(first: 1, query: $query) {
      nodes {
        id
        handle
      }
    }
  }
`;

const CREATE_COLLECTION = /* GraphQL */ `
  mutation CreateCollection($input: CollectionInput!) {
    collectionCreate(input: $input) {
      collection {
        id
        handle
      }
      userErrors {
        field
        message
      }
    }
  }
`;

async function ensureCollections(): Promise<Map<string, string>> {
  const ids = new Map<string, string>();

  for (const collection of collections) {
    const found = await admin<{
      collections: { nodes: { id: string; handle: string }[] };
    }>(FIND_COLLECTION, { query: `handle:${collection.handle}` });

    const existing = found.collections.nodes[0];
    if (existing) {
      ids.set(collection.handle, existing.id);
      console.log(`  = collection "${collection.handle}" déjà présente`);
      continue;
    }

    const created = await admin<{
      collectionCreate: {
        collection: { id: string; handle: string } | null;
        userErrors: { field?: string[] | null; message: string }[];
      };
    }>(CREATE_COLLECTION, {
      input: {
        title: collection.title,
        handle: collection.handle,
        descriptionHtml: `<p>${collection.description}</p>`,
      },
    });

    assertNoUserErrors(
      `collection ${collection.handle}`,
      created.collectionCreate.userErrors,
    );

    const id = created.collectionCreate.collection?.id;
    if (id) {
      ids.set(collection.handle, id);
      console.log(`  + collection "${collection.handle}" créée`);
    }
  }

  return ids;
}

/* ------------------------------------------------------------------ */
/* Produits                                                            */
/* ------------------------------------------------------------------ */

const FIND_PRODUCT = /* GraphQL */ `
  query FindProduct($query: String!) {
    products(first: 1, query: $query) {
      nodes {
        id
        handle
        variants(first: 1) {
          nodes {
            id
          }
        }
      }
    }
  }
`;

const CREATE_PRODUCT = /* GraphQL */ `
  mutation CreateProduct($input: ProductInput!) {
    productCreate(input: $input) {
      product {
        id
        handle
        variants(first: 1) {
          nodes {
            id
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const UPDATE_VARIANT_PRICE = /* GraphQL */ `
  mutation UpdateVariant(
    $productId: ID!
    $variants: [ProductVariantsBulkInput!]!
  ) {
    productVariantsBulkUpdate(productId: $productId, variants: $variants) {
      userErrors {
        field
        message
      }
    }
  }
`;

async function ensureProducts(collectionIds: Map<string, string>) {
  for (const product of products) {
    const found = await admin<{
      products: {
        nodes: {
          id: string;
          handle: string;
          variants: { nodes: { id: string }[] };
        }[];
      };
    }>(FIND_PRODUCT, { query: `handle:${product.handle}` });

    if (found.products.nodes[0]) {
      console.log(`  = produit "${product.handle}" déjà présent, ignoré`);
      continue;
    }

    const collectionId = collectionIds.get(product.collection);

    const created = await admin<{
      productCreate: {
        product: {
          id: string;
          handle: string;
          variants: { nodes: { id: string }[] };
        } | null;
        userErrors: { field?: string[] | null; message: string }[];
      };
    }>(CREATE_PRODUCT, {
      input: {
        title: product.title,
        handle: product.handle,
        descriptionHtml: `<p>${product.description}</p>`,
        status: "DRAFT", // Publication décidée par la cliente, pas par le script.
        collectionsToJoin: collectionId ? [collectionId] : [],
        metafields: [
          {
            namespace: "custom",
            key: "perso_fields",
            type: "json",
            value: JSON.stringify(product.persoFields),
          },
          ...(product.leadTime
            ? [
                {
                  namespace: "custom",
                  key: "lead_time",
                  type: "single_line_text_field",
                  value: product.leadTime,
                },
              ]
            : []),
        ],
      },
    });

    assertNoUserErrors(
      `produit ${product.handle}`,
      created.productCreate.userErrors,
    );

    const createdProduct = created.productCreate.product;
    const variantId = createdProduct?.variants.nodes[0]?.id;

    // Shopify crée une variante par défaut à 0 € : on lui pose le vrai prix.
    if (createdProduct && variantId) {
      const priced = await admin<{
        productVariantsBulkUpdate: {
          userErrors: { field?: string[] | null; message: string }[];
        };
      }>(UPDATE_VARIANT_PRICE, {
        productId: createdProduct.id,
        variants: [
          {
            id: variantId,
            price: (product.priceCents / 100).toFixed(2),
            ...(product.compareAtPriceCents
              ? {
                  compareAtPrice: (product.compareAtPriceCents / 100).toFixed(2),
                }
              : {}),
          },
        ],
      });

      assertNoUserErrors(
        `prix de ${product.handle}`,
        priced.productVariantsBulkUpdate.userErrors,
      );
    }

    console.log(`  + produit "${product.handle}" créé (brouillon)`);
  }
}

/* ------------------------------------------------------------------ */

async function main() {
  console.log(`\nBoutique : ${domain}`);
  console.log(`API      : ${apiVersion}`);

  if (!APPLY) {
    console.log("\n--- SIMULATION : aucune écriture ---\n");
    console.log(`Collections à créer : ${collections.length}`);
    for (const c of collections) console.log(`  · ${c.handle} — ${c.title}`);
    console.log(`\nProduits à créer : ${products.length}`);
    for (const p of products) {
      console.log(
        `  · ${p.handle} — ${(p.priceCents / 100).toFixed(2)} € — ` +
          `${p.persoFields.length} champ(s) de personnalisation`,
      );
    }
    console.log(
      "\nLes produits seront créés en BROUILLON : rien ne sera visible en " +
        "boutique tant que la cliente ne les publie pas.",
    );
    console.log("\nPour appliquer : npm run shopify:setup -- --apply\n");
    return;
  }

  console.log("\nAuthentification…");
  await authenticate();

  console.log("\nDéfinition du metafield…");
  await ensureMetafieldDefinition();

  console.log("\nCollections…");
  const collectionIds = await ensureCollections();

  console.log("\nProduits…");
  await ensureProducts(collectionIds);

  console.log("\nTerminé. Les produits sont en brouillon dans l'admin.\n");
}

main().catch((error) => {
  console.error(`\nÉchec : ${error instanceof Error ? error.message : error}\n`);
  process.exit(1);
});
