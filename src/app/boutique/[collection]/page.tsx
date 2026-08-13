import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { ProductCard } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";
import {
  getCollection,
  getCollectionProducts,
  getCollections,
  isCollectionHandle,
} from "@/lib/products";

export async function generateStaticParams() {
  const collections = await getCollections();
  return collections.map((collection) => ({ collection: collection.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  const { collection: handle } = await params;
  if (!isCollectionHandle(handle)) return {};

  const collection = await getCollection(handle);
  if (!collection) return {};

  return {
    title: collection.title,
    description: collection.description,
    openGraph: {
      title: collection.title,
      description: collection.description,
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection: handle } = await params;
  if (!isCollectionHandle(handle)) notFound();

  const collection = await getCollection(handle);
  if (!collection) notFound();

  const products = await getCollectionProducts(handle);

  return (
    <>
      <PageHeader
        eyebrow={collection.tagline}
        title={collection.title}
        description={collection.description}
      />

      <div className="container-page py-16">
        {products.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-ink-soft">
              Les créations de cet univers arrivent très bientôt.
            </p>
            <div className="mt-6 flex justify-center">
              <ButtonLink href="/sur-mesure" variant="secondary">
                Faire une demande sur mesure
              </ButtonLink>
            </div>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 3}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
