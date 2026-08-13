import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Customizer } from "@/components/product/customizer";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { getCollection, getProduct, getProducts } from "@/lib/products";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/utils";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ handle: product.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle);

  if (!product) {
    return { title: "Création introuvable" };
  }

  return {
    title: product.title,
    description: product.excerpt,
    openGraph: {
      title: product.title,
      description: product.excerpt,
      images: product.images[0] ? [{ url: product.images[0].url }] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = await getProduct(handle);

  if (!product) notFound();

  const [collection, allProducts] = await Promise.all([
    getCollection(product.collection),
    getProducts(),
  ]);

  const related = allProducts
    .filter((p) => p.collection === product.collection && p.id !== product.id)
    .slice(0, 3);

  const hasDiscount =
    product.compareAtPriceCents !== undefined &&
    product.compareAtPriceCents > product.priceCents;

  // Données structurées : indispensables pour que Google affiche le prix et
  // la disponibilité directement dans les résultats de recherche.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.excerpt,
    image: product.images.map((image) => new URL(image.url, site.url).toString()),
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      price: (product.priceCents / 100).toFixed(2),
      priceCurrency: "EUR",
      availability: product.available
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${site.url}/produit/${product.handle}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container-page py-8">
        <nav aria-label="Fil d'Ariane" className="text-xs text-ink-soft">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-clay">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/boutique" className="hover:text-clay">
                Boutique
              </Link>
            </li>
            {collection && (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href={`/boutique/${collection.handle}`}
                    className="hover:text-clay"
                  >
                    {collection.navLabel}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">/</li>
            <li className="text-ink">{product.title}</li>
          </ol>
        </nav>
      </div>

      <div className="container-page grid gap-12 pb-20 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ProductGallery images={product.images} />
        </div>

        <div>
          <h1 className="text-3xl md:text-4xl">{product.title}</h1>

          <div className="mt-4 flex items-baseline gap-3">
            <p className="font-display text-2xl text-ink">
              {formatPrice(product.priceCents)}
            </p>
            {hasDiscount && (
              <p className="text-sm text-ink-soft line-through">
                {formatPrice(product.compareAtPriceCents as number)}
              </p>
            )}
          </div>

          {product.leadTime && (
            <p className="mt-3 inline-flex items-center gap-2 rounded-pill bg-shell px-3.5 py-1.5 text-xs text-ink-soft">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-sage"
              />
              Fabrication en {product.leadTime}
            </p>
          )}

          <div className="mt-6 space-y-3 text-sm leading-relaxed text-ink-soft">
            {product.description
              .split("\n")
              .map((paragraph) => paragraph.trim())
              // Les descriptions Shopify contiennent des lignes vides : elles
              // produiraient des paragraphes fantômes qui creusent la page.
              .filter(Boolean)
              .map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
          </div>

          <div className="mt-8 border-t border-sand pt-8">
            {product.persoFields.length > 0 && (
              <div className="mb-6">
                <h2 className="font-display text-xl text-ink">
                  Personnalisez votre création
                </h2>
                <p className="mt-1.5 text-sm text-ink-soft">
                  Vos choix sont transmis à l&apos;atelier avec votre commande.
                </p>
              </div>
            )}

            <Customizer product={product} />
          </div>

          <ul className="mt-8 space-y-2.5 border-t border-sand pt-8 text-sm text-ink-soft">
            <li>Réalisé à la main, à la commande, en France.</li>
            <li>Livraison suivie en France métropolitaine.</li>
            <li>
              Une question avant de commander ?{" "}
              <Link
                href="/contact"
                className="text-clay underline underline-offset-4 hover:text-clay-dark"
              >
                Écrivez-nous
              </Link>
              .
            </li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section
          aria-labelledby="associes"
          className="container-page border-t border-sand py-16"
        >
          <h2 id="associes" className="text-2xl md:text-3xl">
            Dans le même univers
          </h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
