"use server";

import { isShopifyConfigured, shopifyFetch } from "@/lib/shopify/client";
import { CART_CREATE } from "@/lib/shopify/queries";

type CheckoutLine = {
  variantId: string;
  quantity: number;
  customizations: Record<string, string>;
};

type CheckoutResult =
  | { ok: true; checkoutUrl: string }
  | { ok: false; error: string };

/**
 * Crée un panier Shopify et renvoie l'URL du checkout hébergé.
 *
 * Les personnalisations voyagent en `attributes` : Shopify les affiche telles
 * quelles sur la commande dans l'admin, ce qui permet à la cliente de voir
 * directement ce qui a été demandé, sans outil supplémentaire.
 */
export async function createCheckout(
  lines: CheckoutLine[],
): Promise<CheckoutResult> {
  if (lines.length === 0) {
    return { ok: false, error: "Votre panier est vide." };
  }

  if (!isShopifyConfigured) {
    return {
      ok: false,
      error:
        "La boutique n'est pas encore connectée : le paiement sera actif dès la mise en ligne.",
    };
  }

  try {
    const data = await shopifyFetch<{
      cartCreate: {
        cart: { id: string; checkoutUrl: string } | null;
        userErrors: { field: string[] | null; message: string }[];
      };
    }>({
      query: CART_CREATE,
      variables: {
        lines: lines.map((line) => ({
          merchandiseId: line.variantId,
          quantity: line.quantity,
          attributes: Object.entries(line.customizations)
            .filter(([, value]) => value)
            .map(([key, value]) => ({ key, value })),
        })),
      },
      // Un panier est propre à un visiteur : jamais de mise en cache.
      revalidate: false,
    });

    const { cart, userErrors } = data.cartCreate;

    if (userErrors.length > 0) {
      console.error("[checkout] erreurs Shopify", userErrors);
      return {
        ok: false,
        error:
          "Un article de votre panier n'est plus disponible. Merci de rafraîchir la page.",
      };
    }

    if (!cart) {
      return { ok: false, error: "Impossible de créer le panier." };
    }

    return { ok: true, checkoutUrl: cart.checkoutUrl };
  } catch (error) {
    // On journalise le détail côté serveur, sans l'exposer au visiteur.
    console.error("[checkout] échec de création du panier", error);
    return {
      ok: false,
      error: "La commande n'a pas pu être lancée. Merci de réessayer.",
    };
  }
}
