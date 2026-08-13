import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Prose, ToFill } from "@/components/ui/prose";
import { entreprise, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Informations légales relatives au site et à son éditeur.",
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <PageHeader title="Mentions légales" />

      <section className="container-page py-16">
        <Prose>
          <h2>Éditeur du site</h2>
          <p>
            {entreprise.raisonSociale}, entreprise individuelle.
            <br />
            {entreprise.adresse}
            <br />
            {entreprise.codePostal} {entreprise.ville}, {entreprise.pays}
            <br />
            SIRET : {entreprise.siret}
            <br />
            Téléphone : <a href={`tel:+33${site.phone.slice(1).replace(/\s/g, "")}`}>{site.phone}</a>
            <br />
            E-mail : <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>
            TVA non applicable, article 293 B du Code général des impôts :
            l&apos;activité relève de la franchise en base de TVA. Aucun numéro
            de TVA intracommunautaire n&apos;est donc mentionné.
          </p>
          <ToFill>
            Confirmer le nom et le prénom de l&apos;exploitante : une entreprise
            individuelle doit faire figurer l&apos;identité de la personne
            physique, et pas seulement le nom commercial.
          </ToFill>

          <h2>Directeur de la publication</h2>
          <ToFill>
            Nom et prénom de la personne responsable de la publication — la même
            personne que l&apos;exploitante, sauf indication contraire.
          </ToFill>

          <h2>Hébergeur</h2>
          <p>
            Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut,
            CA 91789, États-Unis — <a href="https://vercel.com">vercel.com</a>.
          </p>
          <p>
            La boutique et le paiement sont opérés par Shopify International
            Limited, Victoria Buildings, 1-2 Haddington Road, Dublin 4, Irlande.
          </p>

          <h2>Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des contenus présents sur ce site — textes,
            photographies, créations et identité visuelle — est protégé par le
            droit d&apos;auteur. Toute reproduction, même partielle, sans
            autorisation écrite préalable est interdite.
          </p>

          <h2>Données personnelles</h2>
          <p>
            Les informations collectées via les formulaires de contact et lors
            des commandes servent exclusivement au traitement de votre demande.
            Elles ne sont ni revendues ni cédées à des tiers à des fins
            commerciales.
          </p>
          <p>
            Les données de commande sont conservées le temps nécessaire au suivi
            de la vente et au respect des obligations comptables, soit dix ans
            pour les pièces justificatives. Les demandes de contact sans suite
            sont supprimées au bout de trois ans.
          </p>
          <p>
            Conformément au Règlement général sur la protection des données, vous
            disposez d&apos;un droit d&apos;accès, de rectification,
            d&apos;effacement et d&apos;opposition sur vos données. Pour
            l&apos;exercer, écrivez à{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>Cookies</h2>
          <p>
            Le site utilise les cookies strictement nécessaires à son
            fonctionnement, notamment pour conserver le contenu de votre panier.
            Ces cookies ne nécessitent pas de consentement préalable.
          </p>
          <ToFill>
            Si des outils de mesure d&apos;audience ou de publicité sont ajoutés
            par la suite, un bandeau de consentement devient obligatoire.
          </ToFill>

          <h2>Médiation de la consommation</h2>
          <ToFill>
            Adhésion à un médiateur de la consommation à souscrire, puis
            coordonnées à indiquer ici. C&apos;est une obligation pour tout
            professionnel vendant à des particuliers, et elle n&apos;est pas
            encore remplie.
          </ToFill>
        </Prose>
      </section>
    </>
  );
}
