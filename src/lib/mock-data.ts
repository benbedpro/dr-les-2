import type { Collection, PersoField, Product, ProductImage } from "./types";

/**
 * Jeu de données de démonstration.
 *
 * Utilisé automatiquement tant que les identifiants Shopify ne sont pas
 * configurés, pour que le site soit navigable pendant le développement.
 * Une fois la boutique branchée, ce fichier n'est plus lu.
 */

const img = (name: string, alt: string): ProductImage => ({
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
      "Stylos, porte-clés, bijoux de téléphone et attaches-tétines assemblés à la main, perle par perle. Chaque pièce est composée sur mesure : prénom, couleurs, longueur.",
    image: img("perles-1", "Créations en perles personnalisées"),
  },
  {
    handle: "sublimation",
    title: "Sublimation",
    navLabel: "Sublimation",
    tagline: "Vos photos, imprimées pour durer",
    description:
      "Porte-clés et marque-pages personnalisés en sublimation. L'encre pénètre la matière : le rendu reste net et ne s'efface pas avec le temps.",
    image: img("sublimation-1", "Objets personnalisés en sublimation"),
  },
  {
    handle: "fleurs-deco",
    title: "Ours en fleurs & décorations",
    navLabel: "Ours & déco",
    tagline: "Des pièces qui ne fanent jamais",
    description:
      "Ours en fleurs artificielles, arceaux de naissance et décorations personnalisées. Des créations volumineuses, pensées pour marquer les grandes occasions.",
    image: img("fleurs-1", "Ours en fleurs et décorations"),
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
    { name: "Rose poudré", hex: "#E8B4A8" },
    { name: "Beige naturel", hex: "#E0CDB4" },
    { name: "Bleu ciel", hex: "#A9C4D8" },
    { name: "Vert sauge", hex: "#8A9A7B" },
    { name: "Lilas", hex: "#C3B1D0" },
    { name: "Blanc nacré", hex: "#F2EDE6" },
  ],
};

const photoClient: PersoField = {
  type: "file",
  key: "photo",
  label: "Votre photo",
  help: "JPG ou PNG, 10 Mo maximum. Privilégiez une photo nette et bien éclairée.",
  required: true,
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
    id: "p-stylo-perles",
    handle: "stylo-perles-personnalise",
    title: "Stylo en perles personnalisé",
    excerpt: "Un stylo habillé de perles, avec le prénom de votre choix.",
    description:
      "Un stylo à bille recouvert de perles assemblées une à une, avec le prénom de votre choix en perles alphabet. Idéal comme cadeau de maîtresse, de collègue ou pour se faire plaisir. Recharge standard, remplaçable.",
    priceCents: 1490,
    currency: "EUR",
    collection: "perles",
    images: [
      img("perles-1", "Stylo en perles personnalisé"),
      img("perles-2", "Détail des perles du stylo"),
    ],
    available: true,
    featured: true,
    leadTime: "3 à 5 jours",
    variantId: "mock-stylo-perles",
    persoFields: [prenom(12), couleurPerles, messageLibre],
  },
  {
    id: "p-porte-cles-perles",
    handle: "porte-cles-perles",
    title: "Porte-clés en perles",
    excerpt: "Porte-clés prénom, à composer dans vos couleurs.",
    description:
      "Porte-clés composé de perles colorées et de perles alphabet, monté sur un anneau doré résistant. Parfait pour repérer ses clés d'un coup d'œil ou pour offrir.",
    priceCents: 1190,
    currency: "EUR",
    collection: "perles",
    images: [
      img("perles-2", "Porte-clés en perles personnalisé"),
      img("perles-1", "Détail du porte-clés en perles"),
    ],
    available: true,
    featured: true,
    leadTime: "3 à 5 jours",
    variantId: "mock-porte-cles-perles",
    persoFields: [prenom(10), couleurPerles, messageLibre],
  },
  {
    id: "p-bijou-telephone",
    handle: "bijou-de-telephone-perles",
    title: "Bijou de téléphone en perles",
    excerpt: "La petite touche qui rend votre téléphone unique.",
    description:
      "Bijou de téléphone en perles, à glisser entre la coque et le téléphone. Se pose en quelques secondes, sans outil. Existe en version courte ou dragonne.",
    priceCents: 1290,
    currency: "EUR",
    collection: "perles",
    images: [img("perles-1", "Bijou de téléphone en perles")],
    available: true,
    leadTime: "3 à 5 jours",
    variantId: "mock-bijou-telephone",
    persoFields: [
      prenom(8),
      couleurPerles,
      {
        type: "select",
        key: "longueur",
        label: "Longueur",
        required: true,
        options: ["Courte (10 cm)", "Dragonne (20 cm)"],
      },
    ],
  },
  {
    id: "p-attache-tetine",
    handle: "attache-tetine-personnalisee",
    title: "Attache-tétine personnalisée",
    excerpt: "Perles alimentaires, prénom de bébé, clip solide.",
    description:
      "Attache-tétine en perles de silicone de qualité alimentaire, sans BPA, avec le prénom de bébé. Clip en bois robuste. Conforme aux normes en vigueur pour les articles de puériculture.",
    priceCents: 1390,
    currency: "EUR",
    collection: "perles",
    images: [img("perles-2", "Attache-tétine personnalisée")],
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
          { name: "Rose poudré", hex: "#E8B4A8" },
          { name: "Bleu ciel", hex: "#A9C4D8" },
          { name: "Beige naturel", hex: "#E0CDB4" },
          { name: "Blanc nacré", hex: "#F2EDE6" },
        ],
      },
      messageLibre,
    ],
  },
  {
    id: "p-porte-cles-sublimation",
    handle: "porte-cles-photo-sublimation",
    title: "Porte-clés photo",
    excerpt: "Votre photo imprimée en sublimation, recto ou recto-verso.",
    description:
      "Porte-clés en aluminium blanc brillant, votre photo imprimée par sublimation. L'encre pénètre le support : l'image ne s'écaille pas et ne passe pas au soleil. Forme ronde, carrée ou cœur.",
    priceCents: 1090,
    currency: "EUR",
    collection: "sublimation",
    images: [
      img("sublimation-1", "Porte-clés photo en sublimation"),
      img("sublimation-2", "Détail du porte-clés sublimé"),
    ],
    available: true,
    featured: true,
    leadTime: "2 à 4 jours",
    variantId: "mock-porte-cles-sublimation",
    persoFields: [
      photoClient,
      {
        type: "select",
        key: "forme",
        label: "Forme",
        required: true,
        options: ["Rond", "Carré", "Cœur"],
      },
      {
        type: "select",
        key: "impression",
        label: "Impression",
        required: true,
        options: ["Recto seul", "Recto-verso (+3 €)"],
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
      "Marque-page en aluminium sublimé, finition brillante, avec pompon assorti. Votre photo, votre citation préférée ou les deux. Un cadeau simple et toujours juste.",
    priceCents: 890,
    currency: "EUR",
    collection: "sublimation",
    images: [img("sublimation-2", "Marque-page personnalisé")],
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
          { name: "Rose poudré", hex: "#E8B4A8" },
          { name: "Vert sauge", hex: "#8A9A7B" },
          { name: "Moutarde", hex: "#C9A227" },
          { name: "Crème", hex: "#F2EDE6" },
        ],
      },
    ],
  },
  {
    id: "p-ours-fleurs",
    handle: "ours-en-fleurs",
    title: "Ours en fleurs",
    excerpt: "40 cm de roses artificielles, dans la couleur de votre choix.",
    description:
      "Ours entièrement composé de roses artificielles en mousse, monté à la main. Hauteur 40 cm. Livré dans une boîte cadeau avec ruban satin. Ne fane pas, ne demande aucun entretien.",
    priceCents: 5900,
    compareAtPriceCents: 6900,
    currency: "EUR",
    collection: "fleurs-deco",
    images: [
      img("fleurs-1", "Ours en fleurs artificielles"),
      img("fleurs-2", "Ours en fleurs, autre coloris"),
    ],
    available: true,
    featured: true,
    leadTime: "5 à 7 jours",
    variantId: "mock-ours-fleurs",
    persoFields: [
      {
        type: "color",
        key: "couleur",
        label: "Couleur des roses",
        required: true,
        options: [
          { name: "Rouge passion", hex: "#B33A3A" },
          { name: "Rose poudré", hex: "#E8B4A8" },
          { name: "Blanc", hex: "#F5F1EC" },
          { name: "Lilas", hex: "#C3B1D0" },
          { name: "Bleu ciel", hex: "#A9C4D8" },
        ],
      },
      {
        type: "text",
        key: "ruban",
        label: "Texte sur le ruban",
        help: "Facultatif — 20 caractères maximum.",
        maxLength: 20,
        placeholder: "Ex. : Joyeux anniversaire",
      },
      messageLibre,
    ],
  },
  {
    id: "p-arceau-naissance",
    handle: "arceau-de-naissance",
    title: "Arceau de naissance fleuri",
    excerpt: "La pièce maîtresse de la décoration de naissance.",
    description:
      "Arceau décoré de fleurs artificielles et du prénom de bébé, à poser ou à suspendre. Réalisé sur mesure dans vos couleurs. Se conserve après la fête, en décoration de chambre.",
    priceCents: 8900,
    currency: "EUR",
    collection: "fleurs-deco",
    images: [
      img("fleurs-2", "Arceau de naissance fleuri"),
      img("fleurs-1", "Détail de l'arceau fleuri"),
    ],
    available: true,
    leadTime: "7 à 10 jours",
    variantId: "mock-arceau-naissance",
    persoFields: [
      prenom(14),
      {
        type: "color",
        key: "couleur",
        label: "Camaïeu de couleurs",
        required: true,
        options: [
          { name: "Rose & blanc", hex: "#E8B4A8" },
          { name: "Bleu & blanc", hex: "#A9C4D8" },
          { name: "Beige & terracotta", hex: "#C0705A" },
          { name: "Vert & blanc", hex: "#8A9A7B" },
        ],
      },
      {
        type: "select",
        key: "taille",
        label: "Taille",
        required: true,
        options: ["Moyen (40 cm)", "Grand (60 cm)"],
      },
      messageLibre,
    ],
  },
];
