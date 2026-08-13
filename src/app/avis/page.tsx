import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Avis clients",
  description:
    "Ce que disent les clientes et clients de Drôles d'accessoires sur leurs créations personnalisées.",
};

/**
 * Avis transmis par la créatrice dans son brief du 1er août 2026, recopiés
 * mot pour mot.
 *
 * Elle n'a fourni ni note, ni ville, ni date : la page n'en affiche donc pas
 * et ne calcule aucune moyenne. Il n'y a pas non plus de données structurées
 * `AggregateRating` — annoncer une note à Google sans que les clients en aient
 * donné une reviendrait à publier un faux avis, ce que la loi sanctionne.
 */
const avis = [
  {
    prenom: "Nini",
    message: "Très content de la commande, super bon travail.",
  },
  {
    prenom: "Océane C.",
    message:
      "Première commande, nous sommes ravis. Je recommande cette personne, n'hésitez pas.",
  },
  {
    prenom: "Geneviève",
    message:
      "Très beau travail, heureuse de ma commande. Je recommande cette personne.",
  },
];

export default function AvisPage() {
  return (
    <>
      <PageHeader
        eyebrow="Avis"
        title="Ce qu'en disent les clients"
        description="Chaque création part avec une petite appréhension : est-ce que ça correspondra à ce qui était imaginé ? Voici les retours reçus."
      />

      <section className="container-page py-16">
        <ul className="grid gap-6 md:grid-cols-3">
          {avis.map((a) => (
            <li
              key={a.prenom}
              className="flex flex-col rounded-card bg-cream p-6 shadow-soft"
            >
              <blockquote className="flex-1 text-sm leading-relaxed text-ink-soft">
                «&nbsp;{a.message}&nbsp;»
              </blockquote>

              <footer className="mt-5 border-t border-sand pt-4">
                <p className="text-sm font-medium text-ink">{a.prenom}</p>
              </footer>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-card bg-cream p-8 text-center shadow-soft md:p-12">
          <h2 className="font-display text-2xl text-ink md:text-3xl">
            Vous avez commandé chez nous ?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-soft">
            Votre retour aide les prochains à se décider — et fait toujours
            plaisir. Un message suffit, avec une photo de votre création si vous
            le souhaitez.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact">Laisser un avis</ButtonLink>
            <ButtonLink href="/boutique" variant="secondary">
              Voir les créations
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
