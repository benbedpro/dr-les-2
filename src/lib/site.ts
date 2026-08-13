/**
 * Constantes de la marque.
 * Ces valeurs sont volontairement centralisées : ce sont les premières
 * choses à remplacer quand la cliente fournit ses informations définitives.
 */
export const site = {
  name: "Drôles d'accessoires",
  tagline: "Créations faites main, personnalisées",
  description:
    "Créations en perles personnalisées, faites main à la commande : stylos, critériums, attaches-tétines, bracelets, bijoux de téléphone et accessoires.",
  // TODO(cliente) : remplacer par le domaine définitif avant la mise en ligne.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://droles-daccessoires.fr",
  // Coordonnées confirmées par la créatrice dans son brief du 1er août 2026.
  email: "drolesdaccessoires@gmail.com",
  phone: "06 83 71 49 30",
  facebook: "https://www.facebook.com/",
  tiktok: "https://www.tiktok.com/",
} as const;

/**
 * Informations légales de l'activité, telles que déclarées par la créatrice.
 * Elles alimentent les mentions légales, les CGV et les données structurées.
 */
export const entreprise = {
  raisonSociale: "Drôles d'accessoires",
  siret: "10195888200017",
  adresse: "41 bis boulevard du Poilu",
  codePostal: "80200",
  ville: "Péronne",
  pays: "France",
  // Délai de fabrication annoncé, hors acheminement.
  delaiFabrication: "15 jours à 3 semaines",
  // Modes d'expédition proposés.
  expedition: "La Poste ou remise en main propre",
  portOffertDesCents: 3500,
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
