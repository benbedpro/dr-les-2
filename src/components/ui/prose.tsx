/** Mise en forme des pages de texte long (mentions légales, CGV, FAQ). */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="
        max-w-3xl text-sm leading-relaxed text-ink-soft
        [&_a]:text-clay [&_a]:underline [&_a]:underline-offset-4
        [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-ink
        [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-base [&_h3]:text-ink
        [&_li]:mt-1.5
        [&_p]:mt-4
        [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5
      "
    >
      {children}
    </div>
  );
}

/**
 * Encadré signalant une information encore à fournir par la cliente.
 * Volontairement très visible : ces blocs ne doivent pas survivre à la
 * mise en ligne.
 */
export function ToFill({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 rounded-xl border border-dashed border-clay bg-blush/25 px-4 py-3 text-sm text-ink">
      <strong className="font-medium">À compléter :</strong> {children}
    </p>
  );
}
