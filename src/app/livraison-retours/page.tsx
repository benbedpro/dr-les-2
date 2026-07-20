import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Prose, ToFill } from "@/components/ui/prose";
import { site } from "@/lib/site";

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
            réception se compose de deux parties : le délai de fabrication,
            indiqué sur chaque fiche produit, puis le délai d&apos;acheminement du
            transporteur.
          </p>
          <ul>
            <li>Créations en perles : 3 à 5 jours ouvrés de fabrication.</li>
            <li>Sublimation : 2 à 4 jours ouvrés de fabrication.</li>
            <li>Ours en fleurs : 5 à 7 jours ouvrés de fabrication.</li>
            <li>Arceaux de naissance : 7 à 10 jours ouvrés de fabrication.</li>
          </ul>
          <p>
            Si votre commande est destinée à une date précise, indiquez-le dans
            le champ « Message » de la personnalisation : dans la mesure du
            possible, la fabrication sera priorisée.
          </p>

          <h2>Expédition</h2>
          <ToFill>
            Renseigner le transporteur utilisé, les tarifs par tranche de poids,
            l&apos;existence ou non d&apos;un point relais, et le seuil de
            livraison offerte s&apos;il en existe un.
          </ToFill>
          <p>
            Un numéro de suivi vous est transmis par e-mail dès la remise du colis
            au transporteur.
          </p>

          <h2>Zones desservies</h2>
          <p>
            Les tarifs affichés lors de la commande couvrent la France
            métropolitaine. Pour une expédition vers la Belgique, la Suisse, le
            Luxembourg ou les DOM-TOM, contactez-nous avant de commander afin
            d&apos;obtenir un tarif adapté.
          </p>

          <h2>Colis endommagé ou perdu</h2>
          <p>
            À la réception, vérifiez l&apos;état du colis. En cas de dommage
            visible, signalez-le au transporteur puis écrivez-nous sous quarante-
            huit heures avec des photographies. Nous prenons le relais auprès du
            transporteur et refaisons la création si nécessaire.
          </p>

          <h2>Retours</h2>
          <p>
            Les créations personnalisées sont confectionnées selon vos
            indications : la loi exclut ces articles du droit de rétractation de
            quatorze jours. Une erreur de saisie de votre part — un prénom mal
            orthographié, par exemple — ne peut donc pas donner lieu à un retour.
          </p>
          <p>
            En revanche, si la pièce reçue ne correspond pas à ce qui a été
            commandé, présente un défaut de fabrication ou arrive abîmée, elle
            est refaite ou remboursée intégralement. Écrivez à{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> sous quatorze jours
            avec votre numéro de commande et des photographies.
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
