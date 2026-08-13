import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Prose, ToFill } from "@/components/ui/prose";
import { entreprise, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Livraison & retours",
  description:
    "Délais de fabrication, modes d'expédition, suivi de commande et conditions de retour.",
};

export default function LivraisonRetoursPage() {
  return (
    <>
      <PageHeader
        eyebrow="Informations"
        title="Livraison & retours"
        description="Comment votre création est fabriquée, expédiée, et ce qu'il se passe si quelque chose ne va pas."
      />

      <section className="container-page py-16">
        <Prose>
          <h2>Deux délais à additionner</h2>
          <p>
            Rien n&apos;étant fabriqué à l&apos;avance, le temps total avant
            réception se compose de deux parties : le délai de fabrication, puis
            le délai d&apos;acheminement.
          </p>
          <p>
            Le délai de fabrication démarre à la validation de votre
            personnalisation et dépend de la technique :
          </p>
          <ul>
            <li>
              Créations en perles : <strong>{entreprise.delaiFabrication}</strong>.
            </li>
            <li>Sublimation : 2 à 4 jours ouvrés.</li>
            <li>Ours en fleurs : 5 à 7 jours ouvrés.</li>
          </ul>
          <p>Le délai exact est rappelé sur chaque fiche produit.</p>
          <p>
            Si votre commande est destinée à une date précise, indiquez-le dans
            le champ « Message » de la personnalisation : dans la mesure du
            possible, la fabrication sera priorisée.
          </p>

          <h2>Expédition</h2>
          <p>
            Deux modes sont proposés : l&apos;envoi par La Poste, ou la remise
            en main propre pour les commandes locales — Péronne et ses environs.
            Précisez votre préférence au moment de la commande.
          </p>
          <p>
            <strong>Les frais de port sont offerts à partir de 35 €</strong>{" "}
            d&apos;achat. La remise en main propre est toujours sans frais.
          </p>
          <ToFill>
            Renseigner le tarif d&apos;expédition en dessous de 35 € : c&apos;est
            la seule information de livraison qui manque, et elle doit être
            affichée avant la validation du panier.
          </ToFill>

          <h2>Zones desservies</h2>
          <p>
            Les envois couvrent la France métropolitaine. Pour une expédition
            vers la Belgique, la Suisse, le Luxembourg ou les DOM-TOM,
            contactez-nous avant de commander afin d&apos;obtenir un tarif
            adapté.
          </p>

          <h2>Colis endommagé</h2>
          <p>
            À la réception, vérifiez l&apos;état du colis. Si le produit est
            endommagé pendant le transport, contactez-nous dans un délai de{" "}
            <strong>quarante-huit heures</strong> suivant la réception, avec des
            photographies du produit et du colis.
          </p>

          <h2>Retours</h2>
          <p>
            Chaque création — stylo, attache-tétine, bracelet, critérium… — est
            réalisée entièrement à la main et personnalisée à la demande selon
            vos choix de couleurs, motifs et prénoms. Une fois la commande
            validée et sa fabrication lancée, elle ne peut être ni annulée, ni
            échangée, ni remboursée, sauf en cas d&apos;erreur de notre part.
            C&apos;est l&apos;exception prévue par la loi pour les biens
            nettement personnalisés.
          </p>
          <p>
            Pensez donc à bien vérifier l&apos;orthographe des prénoms et vos
            choix de couleurs au moment de valider votre panier.
          </p>
          <p>
            En cas d&apos;erreur de personnalisation de notre part — une faute
            sur le prénom par rapport à votre commande, par exemple — un produit
            conforme vous est renvoyé à nos frais dans les plus brefs délais.
          </p>

          <h2>Comment effectuer une réclamation</h2>
          <p>
            Écrivez à <a href={`mailto:${site.email}`}>{site.email}</a> en
            indiquant votre numéro de commande et le détail du problème
            rencontré, et joignez une ou plusieurs photographies claires du
            produit ainsi que du colis. Après vérification, nous trouverons
            ensemble la meilleure solution : remplacement ou réparation.
          </p>

          <p>
            Le détail juridique complet figure dans les{" "}
            <Link href="/cgv">conditions générales de vente</Link>.
          </p>
        </Prose>
      </section>
    </>
  );
}
