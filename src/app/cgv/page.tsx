import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Prose, ToFill } from "@/components/ui/prose";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description:
    "Conditions générales de vente applicables aux commandes passées sur le site.",
  robots: { index: false, follow: true },
};

export default function CgvPage() {
  return (
    <>
      <PageHeader title="Conditions générales de vente" />

      <section className="container-page py-16">
        <Prose>
          <ToFill>
            Ce texte est une trame de travail, pas un document validé. Il doit
            être relu et complété par la cliente, idéalement avec un
            professionnel du droit : les CGV engagent sa responsabilité en cas
            de litige.
          </ToFill>

          <h2>Article 1 — Objet</h2>
          <p>
            Les présentes conditions régissent les ventes de créations
            artisanales personnalisées réalisées par {site.name} auprès de
            clients particuliers, via le présent site.
          </p>

          <h2>Article 2 — Produits</h2>
          <p>
            Les créations proposées sont fabriquées à la main, à la commande. Les
            photographies illustrant les fiches produits sont les plus fidèles
            possible, mais de légères variations de teinte, de forme ou de
            disposition des matériaux sont inhérentes au caractère artisanal des
            pièces et ne constituent pas un défaut.
          </p>

          <h2>Article 3 — Personnalisation</h2>
          <p>
            Le client est responsable des informations qu&apos;il communique lors
            de la personnalisation : orthographe des prénoms, choix des couleurs,
            qualité et contenu des photographies transmises. Une erreur de saisie
            ne peut donner lieu ni à un remboursement ni à un échange.
          </p>
          <p>
            En transmettant une photographie, le client certifie disposer des
            droits nécessaires à son utilisation et garantit {site.name} contre
            tout recours de tiers à ce titre.
          </p>

          <h2>Article 4 — Prix</h2>
          <p>
            Les prix sont indiqués en euros toutes taxes comprises, hors frais de
            livraison. Les frais de livraison sont calculés et affichés avant la
            validation définitive de la commande.
          </p>
          <ToFill>
            Préciser le régime de TVA applicable (franchise en base de TVA pour
            une micro-entreprise, ou taux applicable).
          </ToFill>

          <h2>Article 5 — Commande et paiement</h2>
          <p>
            La commande devient ferme après validation du paiement. Le paiement
            s&apos;effectue en ligne, via la solution sécurisée de Shopify.
            Aucune donnée bancaire ne transite ni n&apos;est conservée par{" "}
            {site.name}.
          </p>

          <h2>Article 6 — Délais de fabrication et de livraison</h2>
          <p>
            Le délai de fabrication est indiqué sur chaque fiche produit et
            démarre à la validation du paiement. S&apos;y ajoute le délai
            d&apos;acheminement du transporteur. Les délais sont donnés à titre
            indicatif ; un retard raisonnable ne peut donner lieu à annulation ni
            à indemnité.
          </p>
          <ToFill>
            Indiquer le ou les transporteurs utilisés, les zones desservies et la
            grille tarifaire.
          </ToFill>

          <h2>Article 7 — Droit de rétractation</h2>
          <p>
            Conformément à l&apos;article L221-28 du Code de la consommation, le
            droit de rétractation ne s&apos;applique pas aux biens confectionnés
            selon les spécifications du consommateur ou nettement personnalisés.
            La majorité des créations proposées sur ce site entrent dans ce cadre.
          </p>
          <p>
            Pour les articles non personnalisés, le client dispose de quatorze
            jours à compter de la réception pour exercer son droit de
            rétractation, les frais de retour restant à sa charge.
          </p>

          <h2>Article 8 — Produits non conformes ou endommagés</h2>
          <p>
            Si la création reçue ne correspond pas à la commande ou arrive
            endommagée, le client dispose de quatorze jours pour le signaler à{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>, photographies à
            l&apos;appui. La pièce est alors refaite ou remboursée, sans frais.
          </p>

          <h2>Article 9 — Garanties légales</h2>
          <p>
            Indépendamment des présentes conditions, le client bénéficie de la
            garantie légale de conformité et de la garantie contre les vices
            cachés, dans les conditions prévues par le Code de la consommation et
            le Code civil.
          </p>

          <h2>Article 10 — Données personnelles</h2>
          <p>
            Le traitement des données personnelles est décrit dans les{" "}
            <Link href="/mentions-legales">mentions légales</Link>.
          </p>

          <h2>Article 11 — Litiges</h2>
          <p>
            Les présentes conditions sont soumises au droit français. En cas de
            litige, une solution amiable sera recherchée avant toute action
            judiciaire.
          </p>
          <ToFill>
            Indiquer les coordonnées du médiateur de la consommation auprès
            duquel la cliente a adhéré.
          </ToFill>
        </Prose>
      </section>
    </>
  );
}
