/** En-tête de page réutilisé par toutes les pages intérieures. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    // Fond semi-transparent : le voile rosé de la page reste perceptible.
    <section className="border-b border-sand bg-shell/60">
      <div className="container-page py-16 md:py-20">
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="text-xs uppercase tracking-[0.2em] text-clay">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 text-4xl md:text-5xl">{title}</h1>
          {description && (
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
