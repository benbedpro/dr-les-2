import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { Media } from "@/components/ui/media";
import { getFeaturedProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Demande sur mesure",
  description:
    "Décrivez votre projet personnalisé : cadeau de naissance, cadeau d'équipe, souvenir d'événement, commande en quantité.",
};

const etapes = [
  {
    titre: "Vous décrivez",
    texte:
      "Racontez votre projet : l'occasion, les couleurs, le nombre de pièces, la date à laquelle vous en avez besoin.",
  },
  {
    titre: "On vous propose",
    texte:
      "Vous recevez une proposition avec un croquis ou des références visuelles, le prix et le délai. Sans engagement.",
  },
  {
    titre: "On fabrique",
    texte:
      "Une fois votre accord donné, la création part en fabrication et vous recevez une photo avant l'expédition.",
  },
];

export default async function SurMesurePage() {
  // Deuxième pièce mise en avant : le visuel de la page d'accueil montre déjà
  // la première, autant ne pas répéter la même photo d'un onglet à l'autre.
  const vedettes = await getFeaturedProducts(2);
  const visuel = vedettes[1]?.images[0] ?? vedettes[0]?.images[0];

  return (
    <>
      <PageHeader
        eyebrow="Sur mesure"
        title="Votre projet, de zéro"
        description="Une idée qui ne rentre dans aucune case ? C'est souvent là que les plus belles pièces naissent. Décrivez-la, on s'occupe du reste. Comptez 15 jours à 3 semaines de fabrication une fois le projet validé."
      />

      <section className="container-page py-16 md:py-20">
        <ol className="grid gap-8 md:grid-cols-3">
          {etapes.map((etape, index) => (
            <li key={etape.titre}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-clay font-display text-sm text-cream">
                {index + 1}
              </span>
              <h2 className="mt-4 font-display text-lg text-ink">
                {etape.titre}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {etape.texte}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-sand bg-shell py-16 md:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="text-3xl">Parlez-nous de votre projet</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Plus vous êtes précis, plus la proposition sera juste. N&apos;hésitez
              pas à mentionner un budget : cela permet d&apos;orienter la création
              dans la bonne direction dès le départ.
            </p>

            {visuel && (
              <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-card lg:block">
                <Media image={visuel} sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
            )}
          </div>

          <div className="rounded-card border border-sand bg-cream p-6 md:p-8">
            <ContactForm
              sujets={[
                "Cadeau de naissance",
                "Cadeau d'équipe",
                "Souvenir d'événement",
                "Commande en quantité",
                "Créations en perles",
                "Autre projet",
              ]}
              messageLabel="Décrivez votre projet"
              messagePlaceholder="Ex. : dix bracelets dans les tons rose et beige, avec un prénom sur chacun, pour le 15 septembre."
            />
          </div>
        </div>
      </section>
    </>
  );
}
