import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { ProductCard } from "@/components/product/product-card";
import { getProducts } from "@/lib/products";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Boutique",
  description:
    "Toutes les créations en perles personnalisées : stylos, critériums, attaches-tétines, bracelets, bijoux de téléphone et accessoires. Fabrication artisanale à la commande.",
};

type SortKey = "nouveautes" | "prix-croissant" | "prix-decroissant";

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "nouveautes", label: "Nos préférés" },
  { key: "prix-croissant", label: "Prix croissant" },
  { key: "prix-decroissant", label: "Prix décroissant" },
];

function sortProducts(products: Product[], sort: SortKey): Product[] {
  const sorted = [...products];
  if (sort === "prix-croissant") {
    return sorted.sort((a, b) => a.priceCents - b.priceCents);
  }
  if (sort === "prix-decroissant") {
    return sorted.sort((a, b) => b.priceCents - a.priceCents);
  }
  // Par défaut : les pièces mises en avant remontent en tête.
  return sorted.sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );
}

export default async function BoutiquePage({
  searchParams,
}: {
  searchParams: Promise<{ tri?: string }>;
}) {
  const params = await searchParams;
  const products = await getProducts();

  const sort: SortKey = SORT_OPTIONS.some((o) => o.key === params.tri)
    ? (params.tri as SortKey)
    : "nouveautes";

  const visible = sortProducts(products, sort);

  const buildHref = (tri: SortKey) =>
    tri === "nouveautes" ? "/boutique" : `/boutique?tri=${tri}`;

  return (
    <>
      <PageHeader
        eyebrow="Boutique"
        title="Toutes les créations"
        description="Chaque pièce est fabriquée à la commande, dans les couleurs et avec le texte de votre choix. Le délai indiqué démarre à la validation de votre personnalisation."
      />

      <div className="container-page py-10">
        <div className="flex flex-col gap-5 border-b border-sand pb-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm text-ink-soft" role="status">
            {visible.length} création{visible.length > 1 ? "s" : ""}
          </p>

          <nav aria-label="Trier les résultats">
            <ul className="flex flex-wrap items-center gap-2">
              <li className="mr-1 text-xs uppercase tracking-wider text-ink-soft">
                Trier
              </li>
              {SORT_OPTIONS.map((option) => (
                <li key={option.key}>
                  <FilterChip
                    href={buildHref(option.key)}
                    active={sort === option.key}
                  >
                    {option.label}
                  </FilterChip>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {visible.length === 0 ? (
          <p className="py-20 text-center text-ink-soft">
            Aucune création ne correspond à cette sélection pour le moment.
          </p>
        ) : (
          <div className="mt-8 grid gap-x-6 gap-y-12 pb-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 4}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function FilterChip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      scroll={false}
      className={cn(
        "inline-flex rounded-pill border px-4 py-2 text-sm transition-colors",
        active
          ? "border-clay bg-clay text-cream"
          : "border-sand bg-cream text-ink-soft hover:border-clay hover:text-clay",
      )}
    >
      {children}
    </Link>
  );
}
