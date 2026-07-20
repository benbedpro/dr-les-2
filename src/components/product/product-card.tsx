import Link from "next/link";
import { Media } from "@/components/ui/media";
import type { Product } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const hasDiscount =
    product.compareAtPriceCents !== undefined &&
    product.compareAtPriceCents > product.priceCents;

  return (
    <article className="group h-full">
      <Link
        href={`/produit/${product.handle}`}
        className="flex h-full flex-col overflow-hidden rounded-card bg-cream p-3 shadow-soft transition-shadow duration-300 hover:shadow-lift"
      >
        <div className="relative aspect-square overflow-hidden rounded-xl bg-shell">
          <Media
            image={product.images[0]}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            priority={priority}
            className="transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Second visuel révélé au survol, quand il existe. */}
          {product.images[1] && (
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <Media
                image={product.images[1]}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
          )}

          <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-2">
            {hasDiscount && <Badge tone="clay">Offre</Badge>}
            {!product.available && <Badge tone="ink">Épuisé</Badge>}
            {product.persoFields.length > 0 && product.available && (
              <Badge tone="cream">Personnalisable</Badge>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-1 items-start justify-between gap-4 px-1 pb-1">
          <div className="min-w-0">
            <h3 className="font-display text-base leading-snug text-ink transition-colors group-hover:text-clay">
              {product.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink-soft">
              {product.excerpt}
            </p>
          </div>

          <div className="shrink-0 text-right">
            <p className="text-sm font-medium text-ink">
              {formatPrice(product.priceCents)}
            </p>
            {hasDiscount && (
              <p className="text-xs text-ink-soft line-through">
                {formatPrice(product.compareAtPriceCents as number)}
              </p>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}

function Badge({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: "clay" | "ink" | "cream";
}) {
  return (
    <span
      className={cn(
        "rounded-pill px-2.5 py-1 text-[11px] font-medium tracking-wide",
        tone === "clay" && "bg-clay text-cream",
        tone === "ink" && "bg-ink text-cream",
        tone === "cream" && "bg-cream/90 text-ink backdrop-blur-sm",
      )}
    >
      {children}
    </span>
  );
}
