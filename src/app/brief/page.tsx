import type { Metadata } from "next";
import { BriefForm } from "@/components/forms/brief-form";
import { PageHeader } from "@/components/layout/page-header";

/**
 * Page interne (non listée, non indexée) : elle sert à la créatrice pour
 * transmettre tout ce qu'il manque afin de finaliser le site — produits + prix,
 * infos légales, avis clients. Une fois rempli, le formulaire génère un
 * récapitulatif copiable et un e-mail pré-rédigé. Aucun back-end requis.
 */
export const metadata: Metadata = {
  title: "Brief — informations à transmettre",
  description:
    "Formulaire interne pour rassembler les informations nécessaires à la mise en ligne de la boutique.",
  robots: { index: false, follow: false },
};

export default function BriefPage() {
  return (
    <>
      <PageHeader
        eyebrow="À remplir"
        title="Tout ce dont j'ai besoin pour finaliser ton site"
        description="Prends ton temps, tu peux t'arrêter et revenir. À la fin, un bouton prépare un récapitulatif à m'envoyer (par mail ou message). Rien n'est publié tant que tu ne m'as pas envoyé ça."
      />

      <section className="container-page py-12 md:py-16">
        <div className="max-w-3xl">
          <BriefForm />
        </div>
      </section>
    </>
  );
}
