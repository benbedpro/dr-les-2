"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { createCheckout } from "@/app/actions/checkout";
import { useCart } from "@/components/cart/cart-context";
import { Media } from "@/components/ui/media";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { lines, isOpen, closeCart, removeLine, setQuantity, subtotalCents } =
    useCart();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Fermeture au clavier + blocage du défilement de la page derrière le tiroir.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setError(null);
    startTransition(async () => {
      const result = await createCheckout(
        lines.map((line) => ({
          variantId: line.variantId,
          quantity: line.quantity,
          customizations: line.customizations,
        })),
      );

      if (result.ok) {
        window.location.href = result.checkoutUrl;
      } else {
        setError(result.error);
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        onClick={closeCart}
        aria-label="Fermer le panier"
        className="absolute inset-0 bg-ink/25 backdrop-blur-[2px]"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Panier"
        tabIndex={-1}
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-lift outline-none"
      >
        <div className="flex items-center justify-between border-b border-sand px-6 py-5">
          <h2 className="font-display text-xl">Votre panier</h2>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-pill p-2 text-ink-soft transition-colors hover:bg-shell hover:text-ink"
            aria-label="Fermer le panier"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-ink-soft">Votre panier est vide pour le moment.</p>
            <Link
              href="/boutique"
              onClick={closeCart}
              className="text-sm text-clay underline underline-offset-4 hover:text-clay-dark"
            >
              Découvrir les créations
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-sand overflow-y-auto px-6">
              {lines.map((line) => (
                <li key={line.lineId} className="flex gap-4 py-5">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-shell">
                    <Media image={line.image} sizes="80px" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <Link
                        href={`/produit/${line.handle}`}
                        onClick={closeCart}
                        className="text-sm font-medium text-ink hover:text-clay"
                      >
                        {line.title}
                      </Link>
                      <span className="shrink-0 text-sm text-ink">
                        {formatPrice(line.priceCents * line.quantity)}
                      </span>
                    </div>

                    <CustomizationList customizations={line.customizations} />

                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex items-center rounded-pill border border-sand">
                        <button
                          type="button"
                          onClick={() => setQuantity(line.lineId, line.quantity - 1)}
                          className="px-2.5 py-1 text-ink-soft transition-colors hover:text-clay"
                          aria-label="Diminuer la quantité"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(line.lineId, line.quantity + 1)}
                          className="px-2.5 py-1 text-ink-soft transition-colors hover:text-clay"
                          aria-label="Augmenter la quantité"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeLine(line.lineId)}
                        className="text-xs text-ink-soft underline underline-offset-4 transition-colors hover:text-clay"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-sand px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-soft">Sous-total</span>
                <span className="font-display text-xl text-ink">
                  {formatPrice(subtotalCents)}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-ink-soft">
                Frais de livraison calculés à l&apos;étape suivante.
              </p>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl bg-blush/40 px-4 py-3 text-sm text-ink"
                >
                  {error}
                </p>
              )}

              <button
                type="button"
                onClick={handleCheckout}
                disabled={pending}
                className="mt-4 w-full rounded-pill bg-clay px-6 py-3.5 text-sm font-medium text-cream shadow-soft transition-all hover:bg-clay-dark hover:shadow-lift disabled:opacity-60"
              >
                {pending ? "Redirection…" : "Passer commande"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function CustomizationList({
  customizations,
}: {
  customizations: Record<string, string>;
}) {
  const entries = Object.entries(customizations).filter(([, value]) => value);
  if (entries.length === 0) return null;

  return (
    <dl className="mt-1.5 space-y-0.5">
      {entries.map(([key, value]) => (
        <div key={key} className="flex gap-1.5 text-xs text-ink-soft">
          <dt className="capitalize">{key} :</dt>
          <dd className="truncate">
            {value.startsWith("http") ? "photo envoyée" : value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
