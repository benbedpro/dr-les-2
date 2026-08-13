import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Media } from "@/components/ui/media";
import { ToFill } from "@/components/ui/prose";
import { getFeaturedProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "L'histoire de l'atelier : des créations personnalisées faites main, pensées une par une, pour marquer les moments qui comptent.",
};

export default async function AProposPage() {
  const [vedette] = await getFeaturedProducts(1);
  const visuel = vedette?.images[0];

  return (
    <>
      <PageHeader
        eyebrow="L'atelier"
        title="Derrière chaque création"
        description="Une activité artisanale, née d'une envie simple : offrir des objets qui ressemblent vraiment à ceux qui les reçoivent."
      />

      <section className="container-page grid gap-12 py-16 md:py-20 lg:grid-cols-2 lg:gap-16">
        {visuel && (
          <div className="relative aspect-[4/5] overflow-hidden rounded-card">
            <Media
              image={visuel}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>
        )}

        <div className="space-y-5 text-sm leading-relaxed text-ink-soft lg:pt-6">
          <h2 className="font-display text-2xl text-ink">
            Tout a commencé par un cadeau
          </h2>
          <p>
            Le premier objet n&apos;était pas destiné à être vendu : c&apos;était
            un cadeau, monté perle par perle sur un coin de table. Puis on en a
            demandé un deuxième, un troisième — et l&apos;atelier est né de cette
            suite d&apos;occasions.
          </p>

          <ToFill>
            Remplacer ce texte par l&apos;histoire réelle de la créatrice : son
            parcours, ce qui l&apos;a menée à la personnalisation, ce qu&apos;elle
            aime dans ce métier. C&apos;est la page que les visiteurs lisent avant
            de commander — elle mérite ses vrais mots.
          </ToFill>

          <h2 className="pt-4 font-display text-2xl text-ink">
            Trois techniques, une même exigence
          </h2>
          <p>
            Les perles se montent une à une, à la main : les lettres du prénom,
            la perle 3D qui donne le thème, puis l&apos;assortiment qui équilibre
            l&apos;ensemble. La sublimation demande de la précision : le moindre
            décalage se voit sur le rendu final. Les ours en fleurs, eux,
            réclament de la patience — plusieurs centaines de roses posées et
            collées une par une.
          </p>
          <p>
            Rien n&apos;est fabriqué à l&apos;avance. Chaque commande part en
            production une fois vos choix connus, ce qui explique les délais
            annoncés sur chaque fiche produit.
          </p>

          <h2 className="pt-4 font-display text-2xl text-ink">
            Ce à quoi vous pouvez vous attendre
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>Des matériaux choisis pour durer, pas pour faire du volume.</li>
            <li>Un échange direct si un détail de votre demande pose question.</li>
            <li>
              Un emballage soigné : la plupart des créations partent en cadeau.
            </li>
          </ul>

          <div className="pt-6">
            <ButtonLink href="/boutique">Voir les créations</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
