import { ProductCard } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { getFeaturedProducts, getProducts } from "@/lib/products";
import type { ProductImage } from "@/lib/types";

export default async function HomePage() {
  const [featured, tous] = await Promise.all([
    getFeaturedProducts(4),
    getProducts(),
  ]);

  // L'accueil s'ouvre sur la première photo de la pièce mise en avant plutôt
  // que sur un visuel générique : c'est une vraie création de l'atelier.
  const visuelHero = featured[0]?.images[0] ?? tous[0]?.images[0];
  const visuelSecondaire = featured[1]?.images[0] ?? tous[1]?.images[0];

  return (
    <>
      <Hero principal={visuelHero} secondaire={visuelSecondaire} />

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

function Hero({
  principal,
  secondaire,
}: {
  principal?: ProductImage;
  secondaire?: ProductImage;
}) {
  return (
    <section className="relative overflow-hidden">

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
            Stylos, critériums, attaches-tétines, bracelets : des perles
            assemblées une à une, autour du prénom, des couleurs et du motif de
            votre choix.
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
            <Stat value="Dès 35 €" label="Port offert" />
            <Stat value="Péronne" label="Atelier dans la Somme" />
          </dl>
        </div>

        <div className="relative">
          {principal && (
            <div className="relative aspect-[4/5] overflow-hidden rounded-card shadow-lift">
              <Media
                image={principal}
                sizes="(min-width: 1024px) 45vw, 100vw"
                priority
              />
            </div>
          )}

          {/* Vignette en débord, pour casser la rigidité de la grille. */}
          {secondaire && (
            <div className="absolute -bottom-8 -left-6 hidden aspect-square w-40 overflow-hidden rounded-card border-4 border-cream shadow-lift sm:block lg:-left-10 lg:w-48">
              <Media image={secondaire} sizes="200px" />
            </div>
          )}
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
      text: "Rien n'est produit à l'avance. Chaque commande est montée à la main dans l'atelier, une fois vos choix connus — comptez 15 jours à 3 semaines.",
    },
    {
      title: "Un doute ? On en parle",
      text: "Pour un projet particulier ou une grande quantité, écrivez-nous : nous trouverons ensemble ce qui convient.",
    },
  ];

  return (
    <section className="py-20 md:py-24">
      <div className="container-page grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-card bg-cream p-7 shadow-soft"
          >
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
            Cadeau de naissance, cadeau d&apos;équipe, souvenir de mariage :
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
