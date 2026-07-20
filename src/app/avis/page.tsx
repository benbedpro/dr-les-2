import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";
import { ToFill } from "@/components/ui/prose";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Avis clients",
  description:
    "Ce que disent les clientes et clients de Drôles d'accessoires : qualité des créations, personnalisation, délais et emballage.",
};

type Avis = {
  prenom: string;
  ville: string;
  note: number;
  date: string;
  produit: string;
  texte: string;
};

/**
 * Avis de démonstration.
 *
 * À remplacer par les vrais retours de la créatrice (captures de messages
 * Facebook, commentaires TikTok, retours par e-mail). Publier de faux avis
 * sur une boutique en ligne est une pratique commerciale trompeuse.
 */
const avis: Avis[] = [
  {
    prenom: "Sandrine",
    ville: "Lens",
    note: 5,
    date: "2026-06-12",
    produit: "Stylo en perles",
    texte:
      "Commandé pour la maîtresse de ma fille en fin d'année. Le rendu est encore plus joli qu'en photo, et les couleurs correspondent exactement à ce que j'avais demandé. Elle l'a adoré.",
  },
  {
    prenom: "Mélanie",
    ville: "Arras",
    note: 5,
    date: "2026-05-28",
    produit: "Attache-tétine personnalisée",
    texte:
      "Deuxième commande, et toujours la même qualité. Les perles sont douces, le clip tient bien, et le prénom est impeccable. Envoi rapide et emballage soigné.",
  },
  {
    prenom: "Julien",
    ville: "Lille",
    note: 5,
    date: "2026-05-03",
    produit: "Coffret bar personnalisé",
    texte:
      "Offert à mon père pour son anniversaire, aux couleurs de son club. Il ne s'y attendait pas du tout. Vraiment du travail soigné, on sent que c'est fait à la main.",
  },
  {
    prenom: "Aurélie",
    ville: "Douai",
    note: 4,
    date: "2026-04-19",
    produit: "Ours en fleurs",
    texte:
      "Très bel objet, exactement la couleur voulue. J'ai attendu une petite semaine mais j'étais prévenue dès la commande, donc aucune mauvaise surprise.",
  },
  {
    prenom: "Camille",
    ville: "Béthune",
    note: 5,
    date: "2026-03-30",
    produit: "Porte-clés prénom",
    texte:
      "J'ai commandé trois porte-clés pour mes neveux. Chacun a eu son prénom et sa breloque. Un vrai succès, et le contact a été très agréable du début à la fin.",
  },
  {
    prenom: "Nadia",
    ville: "Valenciennes",
    note: 5,
    date: "2026-03-08",
    produit: "Stylo en perles",
    texte:
      "Le petit mot glissé dans le colis fait toute la différence. On sent quelqu'un qui aime ce qu'elle fait. Je recommande sans hésiter.",
  },
];

const moyenne = avis.reduce((somme, a) => somme + a.note, 0) / avis.length;

export default function AvisPage() {
  // Données structurées : permettent l'affichage des étoiles dans Google.
  // À ne conserver que si les avis publiés sont authentiques.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    email: site.email,
    telephone: site.phone,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: moyenne.toFixed(1),
      reviewCount: avis.length,
      bestRating: 5,
    },
    review: avis.map((a) => ({
      "@type": "Review",
      author: { "@type": "Person", name: a.prenom },
      datePublished: a.date,
      reviewRating: { "@type": "Rating", ratingValue: a.note, bestRating: 5 },
      reviewBody: a.texte,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        eyebrow="Avis"
        title="Ce qu'en disent les clients"
        description="Chaque création part avec une petite appréhension : est-ce que ça correspondra à ce qui était imaginé ? Voici les retours reçus."
      >
        <div className="mt-8 inline-flex items-center gap-4 rounded-card bg-cream px-6 py-4 shadow-soft">
          <span className="font-display text-4xl leading-none text-ink">
            {moyenne.toFixed(1).replace(".", ",")}
          </span>
          <span className="h-10 w-px bg-sand" aria-hidden="true" />
          <span>
            <Etoiles note={Math.round(moyenne)} />
            <span className="mt-1 block text-xs text-ink-soft">
              {avis.length} avis vérifiés
            </span>
          </span>
        </div>
      </PageHeader>

      <section className="container-page py-16">
        <ToFill>
          Ces avis sont des exemples de mise en page. Ils doivent être
          remplacés par les vrais retours de la créatrice avant toute mise en
          ligne : publier de faux avis sur une boutique constitue une pratique
          commerciale trompeuse, sanctionnée par la loi.
        </ToFill>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {avis.map((a) => (
            <li
              key={`${a.prenom}-${a.date}`}
              className="flex flex-col rounded-card bg-cream p-6 shadow-soft"
            >
              <Etoiles note={a.note} />

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
                « {a.texte} »
              </blockquote>

              <footer className="mt-5 border-t border-sand pt-4">
                <p className="text-sm font-medium text-ink">
                  {a.prenom}
                  <span className="font-normal text-ink-soft"> — {a.ville}</span>
                </p>
                <p className="mt-0.5 text-xs text-ink-soft">
                  {a.produit} ·{" "}
                  <time dateTime={a.date}>
                    {new Date(a.date).toLocaleDateString("fr-FR", {
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </p>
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

function Etoiles({ note }: { note: number }) {
  return (
    <span
      className="flex gap-0.5"
      role="img"
      aria-label={`${note} étoiles sur 5`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={i <= note ? "text-clay" : "text-sand"}
          fill="currentColor"
        >
          <path d="m12 2 2.9 6.2 6.6.9-4.8 4.7 1.2 6.7L12 17.3 6.1 20.5l1.2-6.7L2.5 9.1l6.6-.9L12 2Z" />
        </svg>
      ))}
    </span>
  );
}
