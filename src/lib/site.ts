/**
 * Constantes de la marque.
 * Ces valeurs sont volontairement centralisées : ce sont les premières
 * choses à remplacer quand la cliente fournit ses informations définitives.
 */
export const site = {
  name: "Drôles D'Accessoires",
  tagline: "Créations personnalisées, faites main",
  description:
    "Créations personnalisées faites main : bijoux et accessoires en perles, porte-clés et marque-pages en sublimation, ours en fleurs et décorations sur mesure.",
  // TODO(cliente) : remplacer par le domaine définitif avant la mise en ligne.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://droles-daccessoires.fr",
  email: "contact@droles-daccessoires.fr",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
} as const;

export const navigation = [
  { href: "/boutique", label: "Boutique" },
  { href: "/boutique/perles", label: "Perles" },
  { href: "/boutique/sublimation", label: "Sublimation" },
  { href: "/boutique/fleurs-deco", label: "Ours & déco" },
  { href: "/sur-mesure", label: "Sur mesure" },
  { href: "/a-propos", label: "À propos" },
] as const;

export const footerLinks = {
  boutique: [
    { href: "/boutique", label: "Toutes les créations" },
    { href: "/boutique/perles", label: "Créations en perles" },
    { href: "/boutique/sublimation", label: "Sublimation" },
    { href: "/boutique/fleurs-deco", label: "Ours en fleurs & déco" },
  ],
  maison: [
    { href: "/a-propos", label: "À propos" },
    { href: "/sur-mesure", label: "Demande sur mesure" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "Questions fréquentes" },
  ],
  legal: [
    { href: "/livraison-retours", label: "Livraison & retours" },
    { href: "/cgv", label: "Conditions de vente" },
    { href: "/mentions-legales", label: "Mentions légales" },
  ],
} as const;
