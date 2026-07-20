import Link from "next/link";
import { footerLinks, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-sand bg-shell">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:pr-8">
            <p className="font-display text-lg text-ink">{site.name}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {site.tagline}. Chaque pièce est réalisée à la main, à la commande,
              dans l&apos;atelier.
            </p>
            <div className="mt-5 flex gap-3">
              <SocialLink href={site.instagram} label="Instagram">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </SocialLink>
              <SocialLink href={site.facebook} label="Facebook">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
                </svg>
              </SocialLink>
            </div>
          </div>

          <FooterColumn title="Boutique" links={footerLinks.boutique} />
          <FooterColumn title="La maison" links={footerLinks.maison} />
          <FooterColumn title="Informations" links={footerLinks.legal} />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-sand pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. Tous droits réservés.
          </p>
          <p>Créations artisanales réalisées en France.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <h2 className="font-display text-sm tracking-wide text-ink">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-ink-soft transition-colors hover:text-clay"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className="rounded-pill border border-sand bg-cream p-2.5 text-ink-soft transition-colors hover:border-clay hover:text-clay"
    >
      {children}
    </a>
  );
}
