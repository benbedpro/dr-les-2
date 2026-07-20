import type { Collection, PersoField, Product, ProductImage } from "./types";

/**
 * Catalogue de la maquette.
 *
 * Les visuels sont les vraies photos de la créatrice ; les prix et les
 * descriptions sont indicatifs, destinés à donner une idée du rendu final.
 * Ils sont à remplacer par ses tarifs réels avant toute mise en vente.
 */

const photo = (
  name: string,
  alt: string,
  width: number,
  height: number,
): ProductImage => ({
  url: `/photos/${name}.jpg`,
  alt,
  width,
  height,
});

const placeholder = (name: string, alt: string): ProductImage => ({
  url: `/placeholders/${name}.svg`,
  alt,
  width: 1000,
  height: 1000,
});

export const collections: Collection[] = [
  {
    handle: "perles",
    title: "Créations en perles",
    navLabel: "Perles",
    tagline: "Perle par perle, à votre prénom",
    description:
      "Stylos, porte-clés, attaches-tétines et accessoires assemblés à la main, perle par perle. Chaque pièce est composée sur mesure : prénom, couleurs, thème.",
    image: photo("stylo-renard", "Stylo en perles personnalisé", 1155, 2048),
  },
  {
    handle: "sublimation",
    title: "Sublimation",
    navLabel: "Sublimation",
    tagline: "Vos photos, imprimées pour durer",
    description:
      "Porte-clés et marque-pages personnalisés en sublimation. L'encre pénètre la matière : le rendu reste net et ne s'efface pas avec le temps.",
    image: placeholder("sublimation-1", "Objets personnalisés en sublimation"),
  },
  {
    handle: "fleurs-deco",
    title: "Ours en fleurs & décorations",
    navLabel: "Ours & déco",
    tagline: "Des pièces qui ne fanent jamais",
    description:
      "Ours en roses artificielles et décorations personnalisées. Des créations qui marquent les grandes occasions et se conservent des années.",
    image: photo("ours-rouge", "Ours en fleurs artificielles", 941, 1671),
  },
];

/* Champs de personnalisation réutilisés sur plusieurs produits. */

const prenom = (max = 12): PersoField => ({
  type: "text",
  key: "prenom",
  label: "Prénom à personnaliser",
  help: `${max} caractères maximum, accents compris.`,
  required: true,
  maxLength: max,
  placeholder: "Ex. : Camille",
});

const couleurPerles: PersoField = {
  type: "color",
  key: "couleur",
  label: "Couleur dominante des perles",
  required: true,
  options: [
    { name: "Rose poudré", hex: "#F3B6CE" },
    { name: "Lilas", hex: "#C3A5D4" },
    { name: "Bleu ciel", hex: "#A9C4D8" },
    { name: "Beige naturel", hex: "#E0CDB4" },
    { name: "Blanc nacré", hex: "#F2EDE6" },
    { name: "Doré", hex: "#D6B36A" },
  ],
};

const messageLibre: PersoField = {
  type: "textarea",
  key: "message",
  label: "Message ou précisions",
  help: "Facultatif — indiquez ici toute demande particulière.",
  maxLength: 300,
  placeholder: "Ex. : c'est pour un baptême, prévoir un emballage cadeau.",
};

export const products: Product[] = [
  {
    id: "p-stylo-renard",
    handle: "stylo-perles-renard",
    title: "Stylo en perles « Petit renard »",
    excerpt: "Un stylo habillé de perles fantaisie, avec la figurine de votre choix.",
    description:
      "Stylo à bille recouvert de perles assemblées une à une, surmonté d'une figurine en silicone. Le corps imprimé et les perles s'accordent au thème choisi. Recharge standard, remplaçable.",
    priceCents: 1200,
    currency: "EUR",
    collection: "perles",
    images: [photo("stylo-renard", "Stylo en perles avec figurine renard", 1155, 2048)],
    available: true,
    featured: true,
    leadTime: "3 à 5 jours",
    variantId: "mock-stylo-renard",
    persoFields: [
      {
        type: "select",
        key: "figurine",
        label: "Figurine",
        required: true,
        options: ["Renard", "Ourson", "Licorne", "Cœur", "Fleur"],
      },
      couleurPerles,
      {
        type: "text",
        key: "prenom",
        label: "Prénom (facultatif)",
        help: "10 caractères maximum. Laissez vide pour un stylo sans prénom.",
        maxLength: 10,
        placeholder: "Ex. : Camille",
      },
      messageLibre,
    ],
  },
  {
    id: "p-stylo-fete-des-meres",
    handle: "stylo-perles-fete-des-meres",
    title: "Stylo en perles « Fête des mères »",
    excerpt: "Un stylo à message, pour une occasion qui compte.",
    description:
      "Stylo doré orné de perles à message et d'un cœur imprimé. Les perles à texte se déclinent selon l'occasion : fête des mères, anniversaire, remerciements.",
    priceCents: 1200,
    currency: "EUR",
    collection: "perles",
    images: [
      photo("stylo-fete-des-meres", "Stylo en perles à message", 467, 1280),
    ],
    available: true,
    featured: true,
    leadTime: "3 à 5 jours",
    variantId: "mock-stylo-fete",
    persoFields: [
      {
        type: "select",
        key: "occasion",
        label: "Occasion",
        required: true,
        options: [
          "Fête des mères",
          "Fête des pères",
          "Anniversaire",
          "Merci maîtresse",
          "Sans message",
        ],
      },
      couleurPerles,
      messageLibre,
    ],
  },
  {
    id: "p-porte-cles-prenom",
    handle: "porte-cles-perles-prenom",
    title: "Porte-clés prénom en perles",
    excerpt: "Porte-clés prénom, à composer dans vos couleurs.",
    description:
      "Porte-clés composé de perles alphabet en bois et de perles de silicone colorées, monté sur un anneau métallique résistant. Une breloque assortie au thème complète la création.",
    priceCents: 800,
    currency: "EUR",
    collection: "perles",
    images: [photo("porte-cles-prenom", "Porte-clés prénom en perles", 371, 1250)],
    available: true,
    featured: true,
    leadTime: "3 à 5 jours",
    variantId: "mock-porte-cles-prenom",
    persoFields: [
      prenom(10),
      couleurPerles,
      {
        type: "select",
        key: "breloque",
        label: "Breloque",
        options: ["Moto", "Voiture", "Cœur", "Étoile", "Sans breloque"],
      },
      messageLibre,
    ],
  },
  {
    id: "p-attache-tetine",
    handle: "attache-tetine-prenom",
    title: "Attache-tétine personnalisée",
    excerpt: "Perles de silicone alimentaire et prénom de bébé.",
    description:
      "Attache-tétine en perles de silicone de qualité alimentaire, sans BPA, avec le prénom de bébé en perles alphabet. Clip solide et figurine assortie. À utiliser sous la surveillance d'un adulte.",
    priceCents: 1400,
    currency: "EUR",
    collection: "perles",
    images: [
      photo("attache-tetine", "Attache-tétine personnalisée au prénom", 1800, 1350),
    ],
    available: true,
    featured: true,
    leadTime: "3 à 5 jours",
    variantId: "mock-attache-tetine",
    persoFields: [
      prenom(10),
      {
        type: "color",
        key: "couleur",
        label: "Couleur des perles",
        required: true,
        options: [
          { name: "Rose poudré", hex: "#F3B6CE" },
          { name: "Lilas", hex: "#C3A5D4" },
          { name: "Bleu ciel", hex: "#A9C4D8" },
          { name: "Beige naturel", hex: "#E0CDB4" },
          { name: "Blanc nacré", hex: "#F2EDE6" },
        ],
      },
      {
        type: "select",
        key: "figurine",
        label: "Figurine",
        options: ["Ourson", "Étoile", "Fleur", "Cœur", "Sans figurine"],
      },
      messageLibre,
    ],
  },
  {
    id: "p-coffret-bar",
    handle: "coffret-bar-perles",
    title: "Coffret bar personnalisé",
    excerpt: "Décapsuleur, bouchon et tire-bouchon aux couleurs de votre choix.",
    description:
      "Ensemble de trois accessoires — décapsuleur, bouchon de bouteille et tire-bouchon — habillés de perles dans vos couleurs, avec le texte de votre choix en perles alphabet. Un cadeau qui sort de l'ordinaire.",
    priceCents: 2500,
    currency: "EUR",
    collection: "perles",
    images: [
      photo("coffret-bar", "Coffret bar personnalisé en perles", 1350, 1800),
    ],
    available: true,
    leadTime: "5 à 7 jours",
    variantId: "mock-coffret-bar",
    persoFields: [
      {
        type: "text",
        key: "texte",
        label: "Texte à composer",
        help: "8 caractères maximum, répété sur les trois pièces.",
        required: true,
        maxLength: 8,
        placeholder: "Ex. : PAPA",
      },
      couleurPerles,
      {
        type: "select",
        key: "composition",
        label: "Composition",
        required: true,
        options: [
          "Les trois pièces",
          "Décapsuleur seul",
          "Bouchon seul",
          "Tire-bouchon seul",
        ],
      },
      messageLibre,
    ],
  },
  {
    id: "p-ours-bleu",
    handle: "ours-en-fleurs-bleu",
    title: "Ours en fleurs bleu & blanc",
    excerpt: "Roses artificielles, avec le médaillon de votre choix.",
    description:
      "Ours entièrement composé de roses artificielles en mousse, monté à la main. Un médaillon personnalisable orne le buste. Ne fane pas, ne demande aucun entretien.",
    priceCents: 2800,
    currency: "EUR",
    collection: "fleurs-deco",
    images: [
      photo("ours-bleu", "Ours en fleurs bleu et blanc", 942, 1670),
      photo("ours-rouge", "Ours en fleurs rouge", 941, 1671),
    ],
    available: true,
    featured: true,
    leadTime: "5 à 7 jours",
    variantId: "mock-ours-bleu",
    persoFields: [
      {
        type: "color",
        key: "couleur",
        label: "Couleur des roses",
        required: true,
        options: [
          { name: "Bleu & blanc", hex: "#3E7BC8" },
          { name: "Rouge passion", hex: "#C62A32" },
          { name: "Rose poudré", hex: "#F3B6CE" },
          { name: "Blanc", hex: "#F5F1EC" },
          { name: "Lilas", hex: "#C3A5D4" },
        ],
      },
      {
        type: "text",
        key: "medaillon",
        label: "Texte du médaillon",
        help: "Facultatif — 15 caractères maximum.",
        maxLength: 15,
        placeholder: "Ex. : Joyeux anniversaire",
      },
      messageLibre,
    ],
  },
  {
    id: "p-ours-rouge",
    handle: "ours-en-fleurs-rouge",
    title: "Ours en fleurs rouge",
    excerpt: "Le classique, en roses rouges éternelles.",
    description:
      "Ours en roses artificielles rouges, monté rose par rose. Livré prêt à offrir. Hauteur d'environ 25 cm. Se conserve des années sans entretien.",
    priceCents: 2600,
    compareAtPriceCents: 3000,
    currency: "EUR",
    collection: "fleurs-deco",
    images: [
      photo("ours-rouge", "Ours en roses rouges", 941, 1671),
      photo("ours-bleu", "Ours en fleurs, autre coloris", 942, 1670),
    ],
    available: true,
    leadTime: "5 à 7 jours",
    variantId: "mock-ours-rouge",
    persoFields: [
      {
        type: "text",
        key: "medaillon",
        label: "Texte du médaillon",
        help: "Facultatif — 15 caractères maximum.",
        maxLength: 15,
        placeholder: "Ex. : Je t'aime",
      },
      messageLibre,
    ],
  },
  {
    id: "p-porte-cles-sublimation",
    handle: "porte-cles-photo-sublimation",
    title: "Porte-clés photo",
    excerpt: "Votre photo imprimée en sublimation, nette et durable.",
    description:
      "Porte-clés en aluminium blanc brillant, votre photo imprimée par sublimation. L'encre pénètre le support : l'image ne s'écaille pas et ne passe pas au soleil.",
    priceCents: 1000,
    currency: "EUR",
    collection: "sublimation",
    images: [placeholder("sublimation-1", "Porte-clés photo en sublimation")],
    available: true,
    leadTime: "2 à 4 jours",
    variantId: "mock-porte-cles-sublimation",
    persoFields: [
      {
        type: "file",
        key: "photo",
        label: "Votre photo",
        help: "JPG ou PNG, 10 Mo maximum. Privilégiez une photo nette et bien éclairée.",
        required: true,
      },
      {
        type: "select",
        key: "forme",
        label: "Forme",
        required: true,
        options: ["Rond", "Carré", "Cœur"],
      },
      messageLibre,
    ],
  },
  {
    id: "p-marque-page",
    handle: "marque-page-sublimation",
    title: "Marque-page personnalisé",
    excerpt: "Pour les lecteurs, un marque-page à votre image.",
    description:
      "Marque-page en aluminium sublimé, finition brillante, avec pompon assorti. Votre photo, votre citation préférée, ou les deux.",
    priceCents: 700,
    currency: "EUR",
    collection: "sublimation",
    images: [placeholder("sublimation-2", "Marque-page personnalisé")],
    available: true,
    leadTime: "2 à 4 jours",
    variantId: "mock-marque-page",
    persoFields: [
      {
        type: "file",
        key: "photo",
        label: "Votre photo ou visuel",
        help: "Facultatif si vous choisissez un texte seul.",
      },
      {
        type: "text",
        key: "citation",
        label: "Texte à imprimer",
        help: "40 caractères maximum.",
        maxLength: 40,
        placeholder: "Ex. : Encore un chapitre…",
      },
      {
        type: "color",
        key: "pompon",
        label: "Couleur du pompon",
        required: true,
        options: [
          { name: "Rose poudré", hex: "#F3B6CE" },
          { name: "Lilas", hex: "#C3A5D4" },
          { name: "Crème", hex: "#F2EDE6" },
          { name: "Doré", hex: "#D6B36A" },
        ],
      },
    ],
  },
];
