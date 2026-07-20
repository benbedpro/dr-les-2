import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { getCollections, getFeaturedProducts } from "@/lib/products";

export default async function HomePage() {
  const [collections, featured] = await Promise.all([
    getCollections(),
    getFeaturedProducts(4),
  ]);

  return (
    <>
      <Hero />

      <section
        aria-labelledby="univers"
        className="container-page scroll-mt-24 py-20 md:py-28"
      >
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-clay">
            Prestations
          </p>
          <h2 id="univers" className="mt-3 text-3xl md:text-4xl">
            Trois façons de personnaliser
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Chaque univers a sa technique et ses possibilités. Choisissez celui
            qui correspond à votre projet — ou décrivez-le nous et nous le
            créerons de zéro.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {collections.map((collection, index) => (
            <Link
              key={collection.handle}
              href={`/boutique/${collection.handle}`}
              className="group relative overflow-hidden rounded-card bg-shell"
            >
              <div className="relative aspect-[4/5]">
                <Media
                  image={collection.image}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  priority={index === 0}
                  className="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-xl text-cream">
                  {collection.title}
                </h3>
                <p className="mt-1.5 text-sm text-cream/85">
                  {collection.tagline}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-cream">
                  Découvrir
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="container-page">
        <div className="rule-soft" />
      </div>

      <section
        aria-labelledby="selection"
        className="container-page py-20 md:py-28"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-clay">
              Sélection
            </p>
            <h2 id="selection" className="mt-3 text-3xl md:text-4xl">
              Les créations du moment
            </h2>
          </div>
          <ButtonLink href="/boutique" variant="secondary">
            Voir toute la boutique
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <Reassurance />
      <CustomCallout />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Halos décoratifs, purement visuels. Ils complètent le fond de marque
          sans le masquer, d'où l'absence de couleur de fond sur la section. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blush/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-sand/50 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-clay">
            Fait main, à la commande
          </p>
          <h1 className="mt-5 text-4xl leading-[1.1] md:text-5xl lg:text-6xl">
            Des accessoires qui portent
            <span className="italic text-clay"> votre prénom</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-soft md:text-lg">
            Perles assemblées une à une, photos sublimées pour durer, ours en
            fleurs qui ne fanent jamais. Vous choisissez les couleurs, le texte
            et le détail qui change tout.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/boutique" size="lg">
              Découvrir les créations
            </ButtonLink>
            <ButtonLink href="/sur-mesure" variant="secondary" size="lg">
              Projet sur mesure
            </ButtonLink>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            <Stat value="100 %" label="Fait main" />
            <Stat value="3-7 j" label="Fabrication" />
            <Stat value="Suivi" label="Livraison France" />
          </dl>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-card shadow-lift">
            <Media
              image={{
                url: "/placeholders/perles-1.svg",
                alt: "Créations personnalisées de l'atelier",
                width: 1000,
                height: 1000,
              }}
              sizes="(min-width: 1024px) 45vw, 100vw"
              priority
            />
          </div>

          {/* Vignette en débord, pour casser la rigidité de la grille. */}
          <div className="absolute -bottom-8 -left-6 hidden aspect-square w-40 overflow-hidden rounded-card border-4 border-cream shadow-lift sm:block lg:-left-10 lg:w-48">
            <Media
              image={{
                url: "/placeholders/fleurs-1.svg",
                alt: "Ours en fleurs artificielles",
                width: 1000,
                height: 1000,
              }}
              sizes="200px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd>
        <span className="block font-display text-2xl text-ink">{value}</span>
        <span className="mt-0.5 block text-xs uppercase tracking-wider text-ink-soft">
          {label}
        </span>
      </dd>
    </div>
  );
}

function Reassurance() {
  const items = [
    {
      title: "Personnalisation guidée",
      text: "Prénom, couleurs, photo : vous composez votre pièce directement sur le site, avec un récapitulatif de vos choix avant de commander.",
    },
    {
      title: "Fabrication artisanale",
      text: "Rien n'est produit à l'avance. Chaque commande est montée à la main dans l'atelier, une fois vos choix connus.",
    },
    {
      title: "Un doute ? On en parle",
      text: "Pour un projet particulier ou une grande quantité, écrivez-nous : la réponse arrive sous 48 heures ouvrées.",
    },
  ];

  return (
    <section className="bg-shell/55 py-20 md:py-24">
      <div className="container-page grid gap-10 md:grid-cols-3">
        {items.map((item) => (
          <div key={item.title}>
            <h2 className="font-display text-xl text-ink">{item.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CustomCallout() {
  return (
    <section className="container-page py-20 md:py-28">
      <div className="relative overflow-hidden rounded-card bg-ink px-8 py-16 text-center md:px-16 md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-clay/30 blur-3xl"
        />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl text-cream md:text-4xl">
            Une idée qui n&apos;est pas dans la boutique ?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-cream/80">
            Arceau de naissance, cadeau d&apos;équipe, décoration de mariage :
            décrivez votre projet et recevez une proposition personnalisée, sans
            engagement.
          </p>
          <div className="mt-9 flex justify-center">
            <ButtonLink
              href="/sur-mesure"
              size="lg"
              className="bg-cream text-ink hover:bg-blush"
            >
              Décrire mon projet
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
