import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-6xl text-clay">404</p>
      <h1 className="mt-6 text-3xl md:text-4xl">Cette page n&apos;existe pas</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
        Le lien est peut-être ancien, ou la création que vous cherchez n&apos;est
        plus en boutique. Les autres vous attendent.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/boutique">Voir la boutique</ButtonLink>
        <ButtonLink href="/" variant="secondary">
          Retour à l&apos;accueil
        </ButtonLink>
      </div>
    </section>
  );
}
