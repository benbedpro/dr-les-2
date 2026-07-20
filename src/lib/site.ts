/**
 * Constantes de la marque.
 * Ces valeurs sont volontairement centralisées : ce sont les premières
 * choses à remplacer quand la cliente fournit ses informations définitives.
 */
export const site = {
  name: "Drôles d'accessoires",
  tagline: "Créations faites main, personnalisées",
  description:
    "Créations personnalisées faites main : stylos et porte-clés en perles, attaches-tétines, accessoires, ours en roses éternelles et décorations sur mesure.",
  // TODO(cliente) : remplacer par le domaine définitif avant la mise en ligne.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://droles-daccessoires.fr",
  // Coordonnées relevées sur les visuels fournis par la créatrice.
  email: "drolesdaccessoires@gmail.com",
  phone: "06 83 71 49 30",
  facebook: "https://www.facebook.com/",
  tiktok: "https://www.tiktok.com/",
} as const;

export const navigation = [
  { href: "/boutique", label: "Boutique" },
  { href: "/boutique/perles", label: "Perles" },
  { href: "/boutique/sublimation", label: "Sublimation" },
  { href: "/boutique/fleurs-deco", label: "Ours & déco" },
  { href: "/sur-mesure", label: "Sur mesure" },
  { href: "/avis", label: "Avis" },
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
    { href: "/avis", label: "Avis clients" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "Questions fréquentes" },
  ],
  legal: [
    { href: "/livraison-retours", label: "Livraison & retours" },
    { href: "/cgv", label: "Conditions de vente" },
    { href: "/mentions-legales", label: "Mentions légales" },
  ],
} as const;
