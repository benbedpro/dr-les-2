import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHeader } from "@/components/layout/page-header";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Une question sur une création, une commande en cours ou un projet particulier ? Écrivez-nous, réponse sous 48 heures ouvrées.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Écrivez-nous"
        description="Une question sur une création, un suivi de commande, une idée à creuser : ce formulaire arrive directement dans la boîte mail de l'atelier."
      />

      <section className="container-page grid gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div className="rounded-card border border-sand bg-shell p-6 md:p-8">
          <ContactForm />
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="font-display text-xl text-ink">Par e-mail</h2>
            <p className="mt-2 text-sm text-ink-soft">
              <a
                href={`mailto:${site.email}`}
                className="text-clay underline underline-offset-4 hover:text-clay-dark"
              >
                {site.email}
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl text-ink">Par téléphone</h2>
            <p className="mt-2 text-sm text-ink-soft">
              <a
                href={`tel:+33${site.phone.replace(/\D/g, "").slice(1)}`}
                className="text-clay underline underline-offset-4 hover:text-clay-dark"
              >
                {site.phone}
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl text-ink">Délai de réponse</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Sous 48 heures ouvrées. L&apos;atelier étant une activité
              artisanale, les réponses arrivent parfois en soirée — merci de
              votre patience.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl text-ink">Sur les réseaux</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Les créations en cours et les nouveautés sont publiées sur{" "}
              <a
                href={site.facebook}
                target="_blank"
                rel="noreferrer noopener"
                className="text-clay underline underline-offset-4 hover:text-clay-dark"
              >
                Facebook et TikTok
              </a>
              .
            </p>
          </div>

          <div className="rounded-card border border-sand bg-shell p-6">
            <h2 className="font-display text-lg text-ink">
              Un projet personnalisé ?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Pour une création entièrement sur mesure, le formulaire dédié
              permet de cadrer la demande plus vite.
            </p>
            <Link
              href="/sur-mesure"
              className="mt-4 inline-flex text-sm text-clay underline underline-offset-4 hover:text-clay-dark"
            >
              Faire une demande sur mesure
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
