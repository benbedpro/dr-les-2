import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SuiviBrief } from "@/components/brief/suivi-brief";
import { PageHeader } from "@/components/layout/page-header";
import { cleValide } from "@/lib/brief-store";

/**
 * Suivi du brief cliente, réservé au développeur.
 *
 * L'URL contient la clé (`/suivi/<clé>`) : c'est elle qui fait l'authentification.
 * Une clé invalide renvoie un 404 ordinaire, indiscernable d'une page inexistante.
 */
export const metadata: Metadata = {
  title: "Suivi du brief",
  robots: { index: false, follow: false },
};

// La page lit un état qui change en permanence : rien à prérendre.
export const dynamic = "force-dynamic";

export default async function SuiviPage({
  params,
}: {
  params: Promise<{ cle: string }>;
}) {
  const { cle } = await params;

  if (!cleValide(cle, process.env.BRIEF_ADMIN_KEY)) {
    notFound();
  }

  return (
    <>
      <PageHeader
        eyebrow="Interne"
        title="Suivi du brief"
        description="Ce que la cliente a saisi jusqu'à présent. La page se met à jour toute seule, laisse-la ouverte."
      />

      <section className="container-page py-12 md:py-16">
        <div className="max-w-3xl">
          <SuiviBrief cle={cle} />
        </div>
      </section>
    </>
  );
}
