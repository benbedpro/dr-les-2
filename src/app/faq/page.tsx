import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { ToFill } from "@/components/ui/prose";

export const metadata: Metadata = {
  title: "Questions fréquentes",
  description:
    "Délais de fabrication, personnalisation, livraison, retours : les réponses aux questions les plus courantes.",
};

const faq = [
  {
    question: "Combien de temps faut-il pour recevoir ma commande ?",
    reponse:
      "Chaque fiche produit indique son délai de fabrication, généralement de 3 à 7 jours ouvrés. Ce délai démarre à la validation de votre commande et s'ajoute au temps de livraison. Pour les grandes pièces comme les arceaux de naissance, comptez plutôt 7 à 10 jours.",
  },
  {
    question: "Puis-je modifier ma personnalisation après avoir commandé ?",
    reponse:
      "Oui, tant que la fabrication n'a pas commencé. Écrivez-nous le plus tôt possible en précisant votre numéro de commande. Une fois la création lancée, la modification n'est malheureusement plus possible.",
  },
  {
    question: "Quelle photo envoyer pour un objet en sublimation ?",
    reponse:
      "Une photo nette, bien éclairée et cadrée large. Évitez les captures d'écran et les images très compressées : ce qui est flou à l'écran le restera à l'impression. En cas de doute sur votre fichier, envoyez-le nous avant de commander, nous vous dirons ce que ça donnera.",
  },
  {
    question: "Les attaches-tétines sont-elles conformes aux normes ?",
    reponse:
      "Oui. Les perles utilisées sont en silicone de qualité alimentaire sans BPA, et les modèles respectent les longueurs réglementaires pour les articles de puériculture. Comme tout article de ce type, l'attache-tétine doit rester sous la surveillance d'un adulte.",
  },
  {
    question: "Un article personnalisé est-il repris ?",
    reponse:
      "Le droit de rétractation ne s'applique pas aux articles confectionnés selon vos indications : c'est une exception prévue par la loi pour les produits personnalisés. En revanche, si la création reçue ne correspond pas à votre commande ou arrive abîmée, elle est reprise ou refaite sans frais.",
  },
  {
    question: "Proposez-vous des commandes en quantité ?",
    reponse:
      "Oui, pour des cadeaux d'équipe, des mariages ou des événements. Passez par le formulaire sur mesure en précisant la quantité et la date souhaitée : un tarif dégressif s'applique généralement à partir de dix pièces.",
  },
  {
    question: "Livrez-vous en dehors de la France ?",
    reponse:
      "Les tarifs de livraison affichés couvrent la France métropolitaine. Pour la Belgique, la Suisse, le Luxembourg ou les DOM-TOM, écrivez-nous avant de commander pour obtenir un tarif d'expédition.",
  },
];

export default function FaqPage() {
  // Données structurées : permettent l'affichage des questions directement
  // dans les résultats Google.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.reponse },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        eyebrow="Aide"
        title="Questions fréquentes"
        description="Les réponses aux questions qui reviennent le plus souvent. Si la vôtre n'y est pas, écrivez-nous."
      />

      <section className="container-page py-16">
        <div className="max-w-3xl">
          <ToFill>
            Vérifier chaque réponse avec la cliente, en particulier les délais,
            les zones de livraison et la conformité des attaches-tétines. Ces
            informations engagent l&apos;activité.
          </ToFill>

          <div className="mt-8 divide-y divide-sand border-y border-sand">
            {faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-ink marker:content-none">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-clay transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {item.reponse}
                </p>
              </details>
            ))}
          </div>

          <p className="mt-10 text-sm text-ink-soft">
            Vous ne trouvez pas votre réponse ?{" "}
            <Link
              href="/contact"
              className="text-clay underline underline-offset-4 hover:text-clay-dark"
            >
              Écrivez-nous
            </Link>
            , nous répondons sous 48 heures ouvrées.
          </p>
        </div>
      </section>
    </>
  );
}
