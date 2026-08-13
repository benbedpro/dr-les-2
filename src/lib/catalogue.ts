import type { Collection, PersoField, Product, ProductImage } from "./types";

/**
 * Catalogue de la boutique.
 *
 * Les créations en perles viennent du brief rempli par la créatrice le
 * 1er août 2026 : intitulés, prix, descriptions, délai de fabrication et
 * photographies. Leurs visuels sont ceux qu'elle a envoyés depuis le
 * formulaire `/brief`, servis depuis Vercel Blob — des URL publiques et
 * permanentes, jamais réécrites.
 *
 * Les « comment commander » de ses textes ne sont pas recopiés dans les
 * descriptions : ils sont devenus les champs de personnalisation, pour que le
 * choix se fasse dans le formulaire plutôt que par e-mail.
 *
 * Les univers « sublimation » et « ours & déco » n'étaient pas couverts par le
 * brief : leurs quatre fiches restent celles de la maquette, avec des prix
 * indicatifs. Elles sont regroupées en fin de fichier et doivent être
 * confirmées par la créatrice avant toute mise en vente.
 */

const BLOB =
  "https://b2pbetqzlwu1fxq5.public.blob.vercel-storage.com/personnalisation";

/** Photo envoyée par la créatrice via le brief, hébergée sur Vercel Blob. */
const photo = (
  file: string,
  alt: string,
  width: number,
  height: number,
): ProductImage => ({ url: `${BLOB}/${file}`, alt, width, height });

/** Photo livrée avec le projet, dans `public/photos`. */
const photoLocale = (
  name: string,
  alt: string,
  width: number,
  height: number,
): ProductImage => ({ url: `/photos/${name}.jpg`, alt, width, height });

/** Visuel neutre, en attendant une vraie photo. */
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
      "Stylos, critériums, attaches-tétines, bracelets et accessoires assemblés à la main, perle par perle. Chaque pièce est composée sur mesure : prénom, couleurs, thème.",
    image: photoLocale("stylo-renard", "Stylo en perles personnalisé", 1155, 2048),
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
    image: photoLocale("ours-rouge", "Ours en fleurs artificielles", 941, 1671),
  },
];

/**
 * Délai unique annoncé par la créatrice dans son brief. Il vaut pour toutes
 * les créations : elles partent toutes en fabrication à la commande.
 */
const DELAI = "15 jours à 3 semaines";

/* Champs de personnalisation réutilisés d'une fiche à l'autre. */

const couleurs = (aide: string): PersoField => ({
  type: "text",
  key: "couleurs",
  label: "Couleurs souhaitées",
  help: aide,
  required: true,
  maxLength: 120,
});

const perle3D = (exemples: string): PersoField => ({
  type: "text",
  key: "perle3d",
  label: "Perle 3D centrale",
  help: `Indiquez le thème ou le personnage souhaité — ${exemples}.`,
  required: true,
  maxLength: 80,
});

const messageLibre: PersoField = {
  type: "textarea",
  key: "message",
  label: "Message ou précisions",
  help: "Facultatif — une occasion, une date à tenir, une demande particulière.",
  maxLength: 300,
  placeholder: "Ex. : c'est pour un baptême le 12, prévoir un emballage cadeau.",
};

export const products: Product[] = [
  {
    id: "p-stylo",
    handle: "stylo-perles",
    title: "Stylo en perles",
    excerpt:
      "Un stylo monté perle par perle, autour de la perle 3D de votre choix.",
    description: [
      "Un stylo entièrement habillé de perles assemblées à la main, autour d'une perle 3D centrale qui donne le thème de la création.",
      "Ce qui est inclus : une perle 3D au choix, pièce maîtresse du stylo, et un assemblage harmonieux de perles assorties — rondes, plates, hexagones et perles à motifs, pour du relief et du style.",
      "Recharge d'encre noire, fluide et agréable à l'écriture.",
      "Chaque pièce étant réalisée exclusivement à la demande, un soin particulier est apporté à l'équilibre visuel du stylo avant l'assemblage final.",
    ].join("\n"),
    priceCents: 450,
    currency: "EUR",
    collection: "perles",
    images: [
      photo("photo-haVfIFMYsrYWs4ZCO1laiv6jsX4Guo.jpg", "Stylo en perles personnalisé", 1080, 1440),
      photo("photo-q6mL4rLDGpYKXaBXSfIKI62pzucdeQ.jpg", "Stylo en perles personnalisé, variante 1", 3072, 4096),
      photo("photo-ClvQtmTraIE40ROlHLZB44TS0HTHqq.jpg", "Stylo en perles personnalisé, variante 2", 951, 809),
      photo("photo-wLcDRpKac6ONmCaeaCVORALtntSpQa.jpg", "Stylo en perles personnalisé, variante 3", 4096, 3072),
      photo("photo-Wblo0gqO5vpXIj82Ejfbzx4HfkAYCd.jpg", "Stylo en perles personnalisé, variante 4", 3072, 4096),
      photo("photo-DVgXqPmNgxbpsPbnjmq25r8XLdtBQC.jpg", "Stylo en perles personnalisé, variante 5", 1836, 3256),
      photo("photo-4LJBpAwYUZCi1aGKzTuHmSPGeiLNt4.jpg", "Stylo en perles personnalisé, variante 6", 900, 1600),
      photo("photo-jGqcDF1CYBjqqsotCXtKvCZLmbLycC.jpg", "Stylo en perles personnalisé, variante 7", 900, 1600),
      photo("photo-E2w34Ozs7Wj3J2zJXViq7TIQOw7phH.jpg", "Stylo en perles personnalisé, variante 8", 918, 1632),
      photo("photo-bFH7z00XPw5GPpphve9cq0zE1ofUWH.jpg", "Stylo en perles personnalisé, variante 9", 1836, 3256),
      photo("photo-86I6QfkvEKpIBekUo13OMAkp8OJ7Vz.jpg", "Stylo en perles personnalisé, variante 10", 1836, 3256),
      photo("photo-MzLGzd7EqeOdjaNygYjemPyEunrpVC.jpg", "Stylo en perles personnalisé, variante 11", 1836, 3256),
    ],
    available: true,
    featured: true,
    leadTime: DELAI,
    variantId: "local-stylo-perles",
    persoFields: [
      perle3D("un animal, un personnage, une fleur, un cœur"),
      couleurs("Ex. : Rose & Or, Pastel, Nuit & Argent."),
      {
        type: "text",
        key: "corps",
        label: "Couleur du corps du stylo",
        help: "Nous vous confirmons la disponibilité du coloris avant de lancer la fabrication.",
        maxLength: 60,
        placeholder: "Ex. : blanc nacré",
      },
      messageLibre,
    ],
  },
  {
    id: "p-attache-tetine",
    handle: "attache-tetine",
    title: "Attache-tétine personnalisée",
    excerpt:
      "Le prénom de bébé en perles, avec une pince de fixation robuste.",
    description: [
      "Chaque attache-tétine combine sécurité, textures variées et esthétique.",
      "Lettres prénom : des perles de haute qualité pour inscrire le prénom de votre bébé.",
      "Une perle 3D centrale au choix, la touche originale qui donne du caractère : bateau, animal, cœur, fleur…",
      "Une perle hexagone pour la touche moderne et graphique, des perles rondes et lentilles pour rythmer le design avec douceur.",
      "Pince de fixation robuste, pour accrocher facilement et en toute sécurité l'attache-tétine aux vêtements de bébé.",
      "Normes et sécurité : à utiliser sous la surveillance d'un adulte. Vérifiez l'état de l'attache-tétine avant chaque utilisation.",
    ].join("\n"),
    priceCents: 1000,
    currency: "EUR",
    collection: "perles",
    images: [
      photo("photo-9APQFa3LVgKxH44hXlgcLRrBmFm6R4.jpg", "Attache-tétine en perles au prénom", 1080, 911),
      photo("photo-ldRVDBBmPrhk1QmwtySjQQtDYmy2CI.jpg", "Attache-tétine en perles au prénom, variante 1", 1080, 816),
      photo("photo-izyBAc29YZsWW75AgF0SZWmGa4R2nG.jpg", "Attache-tétine en perles au prénom, variante 2", 4096, 3072),
      photo("photo-3xzW9MQdl3Uro81vc82YJUzvX53fB5.jpg", "Attache-tétine en perles au prénom, variante 3", 3072, 4096),
      photo("photo-NJ1Kkt5BmBD68qj3ikRfpOj2Dxnxjg.jpg", "Attache-tétine en perles au prénom, variante 4", 4096, 3072),
      photo("photo-ecR8yVbbJXEOJM7lWdFjc5w9gJSQ1c.jpg", "Attache-tétine en perles au prénom, variante 5", 1536, 2048),
      photo("photo-bxedkyJdOSpXcvzKzfYUkIQjKYFPwh.jpg", "Attache-tétine en perles au prénom, variante 6", 347, 529),
      photo("photo-l2rcI3PfEMLVTx4q6qLzf568cwp7rH.jpg", "Attache-tétine en perles au prénom, variante 7", 1080, 2340),
      photo("photo-BJBcQx9RL9ZKdijSKQC73Nb4u2G6qq.jpg", "Attache-tétine en perles au prénom, variante 8", 1242, 2208),
      photo("photo-e58IUVSxNkNfr1OLLUVehgG1PY050I.jpg", "Attache-tétine en perles au prénom, variante 9", 878, 1560),
      photo("photo-RBvtvBCCnRoBT1gvL6qpBy8csddGj7.jpg", "Attache-tétine en perles au prénom, variante 10", 1836, 3256),
      photo("photo-KRqtQ6gedadfP3DmQlLSla0cvKeXlv.jpg", "Attache-tétine en perles au prénom, variante 11", 878, 1560),
      photo("photo-yFQw92hUHs4LJxxE8axhLrzwe3XZWP.jpg", "Attache-tétine en perles au prénom, variante 12", 878, 1560),
      photo("photo-VEEzkEVZsA1DZC4WVzdYhOzIYeEm83.jpg", "Attache-tétine en perles au prénom, variante 13", 900, 1600),
      photo("photo-b65V5BDNF9TmbfkNbDJ7ErrfFfcl26.jpg", "Attache-tétine en perles au prénom, variante 14", 1242, 2208),
      photo("photo-Pb0GJ5FReOcGo1e4wYt6Jd2DhScRHj.jpg", "Attache-tétine en perles au prénom, variante 15", 878, 1560),
      photo("photo-uMj99WlnJRfSx5ZhNydcv3ddjUTxA3.jpg", "Attache-tétine en perles au prénom, variante 16", 1280, 455),
      photo("photo-bTRKer8D2mCuD9QLtB6Cbugrz1W2I9.jpg", "Attache-tétine en perles au prénom, variante 17", 1089, 365),
      photo("photo-EM8zwBmDyQussWjE5dhNlG2LxpqPK6.jpg", "Attache-tétine en perles au prénom, variante 18", 1118, 366),
      photo("photo-ugXnkpQudot4AkgVJw1uN8CGGFyKuQ.jpg", "Attache-tétine en perles au prénom, variante 19", 1277, 369),
    ],
    available: true,
    featured: true,
    leadTime: DELAI,
    variantId: "local-attache-tetine",
    persoFields: [
      {
        type: "text",
        key: "prenom",
        label: "Prénom de l'enfant",
        help: "Vérifiez bien l'orthographe : la pièce est montée telle quelle.",
        required: true,
        maxLength: 12,
        placeholder: "Ex. : Mayna",
      },
      perle3D("bateau, ours, fleur, cœur, voiture"),
      couleurs("Ex. : Rouge & Jaune, tons pastel, bleu marine."),
      {
        type: "text",
        key: "clip",
        label: "Couleur du clip",
        help: "Au choix selon les disponibilités du moment.",
        maxLength: 40,
      },
      messageLibre,
    ],
  },
  {
    id: "p-bijou-telephone",
    handle: "bijou-de-telephone",
    title: "Bijou de téléphone",
    excerpt: "À accrocher à la coque, à une dragonne ou à vos clés.",
    description: [
      "Apportez une note de couleur et d'originalité à vos accessoires du quotidien grâce à ce bijou de téléphone, entièrement confectionné à la main et à la demande.",
      "Lettres et mots doux : inscrivez un prénom, un mot inspirant — COURAGE, MAMAN, SISTERS — ou des initiales.",
      "Une perle 3D ou un charm central au choix, pour donner de la personnalité : montgolfière, cœur, fleur, personnage.",
      "Un assortiment de perles harmonieuses, mélange subtil de perles rondes, pastel, translucides ou en bois, pour un rendu équilibré.",
      "L'attache adaptatrice universelle s'insère dans n'importe quelle coque de téléphone sans bloquer la recharge. En version porte-clés, le bijou est monté sur un anneau métallique.",
    ].join("\n"),
    priceCents: 400,
    currency: "EUR",
    collection: "perles",
    images: [
      photo("photo-ay1aGZ4c4ZGTW8HAPDABXSCw1nqOaG.jpg", "Bijou de téléphone en perles", 1080, 1440),
      photo("photo-lCZ4GKaQq36HqN7aSb5dsxw4PhFOU2.jpg", "Bijou de téléphone en perles, variante 1", 4096, 3072),
      photo("photo-odha3un8UDJXb2aZ7M3M3WbS2tYdhB.jpg", "Bijou de téléphone en perles, variante 2", 3072, 4096),
      photo("photo-LVBNSsHjtC8p4Y95K34sRAHdrvYF7s.jpg", "Bijou de téléphone en perles, variante 3", 3072, 4096),
      photo("photo-rYUeoDn7bd8qh7llQDZQWZ7pKeYv0X.jpg", "Bijou de téléphone en perles, variante 4", 4096, 3072),
      photo("photo-0FUjro1Wm7j8bZBnalxkofk08hfuCt.jpg", "Bijou de téléphone en perles, variante 5", 3072, 4096),
      photo("photo-4WtBnxUcU6l5WdKYhMh4OASarQyb8F.png", "Bijou de téléphone en perles, variante 6", 1012, 1920),
      photo("photo-FyjAeWi032aOItFJ7POpg6zA5B22XG.jpg", "Bijou de téléphone en perles, variante 7", 1836, 3256),
      photo("photo-4vDRMfmzRBN7aJKRaQNosnom6QcKSv.jpg", "Bijou de téléphone en perles, variante 8", 1080, 1920),
      photo("photo-QzMkGUUBrEpjoeHr8PvKf1X5xthRZT.jpg", "Bijou de téléphone en perles, variante 9", 1080, 1920),
    ],
    available: true,
    leadTime: DELAI,
    variantId: "local-bijou-telephone",
    persoFields: [
      {
        type: "select",
        key: "attache",
        label: "Type d'attache",
        required: true,
        options: [
          "Patch adhésif pour coque de téléphone",
          "Dragonne",
          "Porte-clés (anneau métallique)",
        ],
      },
      {
        type: "text",
        key: "texte",
        label: "Prénom, mot ou initiales",
        help: "Facultatif. Ex. : COURAGE, MAMAN, SISTERS.",
        maxLength: 15,
      },
      {
        type: "text",
        key: "charm",
        label: "Perle 3D ou charm central",
        help: "Ex. : montgolfière, cœur, fleur, personnage.",
        maxLength: 80,
      },
      couleurs("Ex. : pastel, translucide, bois naturel."),
      messageLibre,
    ],
  },
  {
    id: "p-bracelet",
    handle: "bracelet-perles",
    title: "Bracelet en perles",
    excerpt: "Perles Heishi, nacrées et charms, dans vos couleurs.",
    description: [
      "Composez votre bracelet idéal en associant vos couleurs et motifs préférés.",
      "Perles Heishi plates : un dégradé de couleurs sur mesure — pastel, multicolore, motifs géométriques, tons marins, violet et blanc.",
      "Perles nacrées et rondes, pour apporter une touche d'élégance et de brillance.",
      "Mots doux et initiales : ajoutez un mot inspirant, un prénom ou des initiales.",
      "Charms et perles fantaisie : petites fleurs, cœurs 3D ou smileys viennent embellir le tout.",
      "Finition élastique, ajustable, résistante et très confortable à porter au quotidien.",
    ].join("\n"),
    priceCents: 100,
    currency: "EUR",
    collection: "perles",
    images: [
      photo("photo-h5RseDikfnPceygS5Mc8g1etzGHthn.jpg", "Bracelet en perles personnalisé", 960, 1280),
      photo("photo-e0ETmQw5APuLaelg3aME6Z5Xr3DDzX.jpg", "Bracelet en perles personnalisé, variante 1", 3072, 4096),
      photo("photo-i1HjJ5Bo1VW8HCGMpBPDGv65TaWkz0.jpg", "Bracelet en perles personnalisé, variante 2", 4096, 3072),
      photo("photo-hxDffX3xIWXq3BfJpMGf1oGs4MzO00.jpg", "Bracelet en perles personnalisé, variante 3", 3072, 4096),
      photo("photo-NE0goaBy4GGCgTkZVMNiwnHdvUhSnL.jpg", "Bracelet en perles personnalisé, variante 4", 1242, 2208),
      photo("photo-8bnPF2m60wlJ9MxdKgFEXfJH2R0n7c.jpg", "Bracelet en perles personnalisé, variante 5", 1242, 2208),
      photo("photo-2Posm6sWILT2dtNfOu34aUXI9i1Nf8.jpg", "Bracelet en perles personnalisé, variante 6", 1242, 2208),
      photo("photo-gBdynZMm9LFMzeLZqQcRV5ElXB3M6w.jpg", "Bracelet en perles personnalisé, variante 7", 1242, 2208),
      photo("photo-Rorco48kqk3oqFUO9b1wj9QCduImSY.jpg", "Bracelet en perles personnalisé, variante 8", 1242, 2208),
      photo("photo-Vb3t6YXvScMxRJfEvHt3s50FisTlql.jpg", "Bracelet en perles personnalisé, variante 9", 1242, 2208),
      photo("photo-Vebor5RdcCxoJEN70ZCA3EjG8HdYS8.jpg", "Bracelet en perles personnalisé, variante 10", 1242, 2208),
      photo("photo-5QVflXFiLVJE1ZUbqDEP3v30JzTHXe.jpg", "Bracelet en perles personnalisé, variante 11", 1242, 2208),
      photo("photo-HYymeADGnKJVpC0n5lryp2Y2QoSmkL.jpg", "Bracelet en perles personnalisé, variante 12", 1242, 2208),
    ],
    available: true,
    featured: true,
    leadTime: DELAI,
    variantId: "local-bracelet-perles",
    persoFields: [
      couleurs("Ex. : pastel, multicolore, tons marins, violet et blanc."),
      {
        type: "text",
        key: "texte",
        label: "Mot, prénom ou initiales",
        help: "Facultatif. Ex. : LOVE, MAMAN.",
        maxLength: 15,
      },
      {
        type: "text",
        key: "charms",
        label: "Charms et perles fantaisie",
        help: "Facultatif. Ex. : petites fleurs, cœurs 3D, smileys.",
        maxLength: 80,
      },
      messageLibre,
    ],
  },
  {
    id: "p-criterium",
    handle: "criterium-perles",
    title: "Critérium en perles",
    excerpt: "Rechargeable, à paillettes, avec le mot de votre choix.",
    description: [
      "Un critérium rechargeable entièrement confectionné à la main et personnalisable selon vos envies. Pratique, confortable et stylé avec son corps à paillettes et son grip ergonomique, il est parfait pour l'école, le bureau ou la maison.",
      "Mots doux et prénoms : ajoutez un mot tendre — J'AIME MAMAN, J'AIME PAPA, MAÎTRESSE —, un prénom ou un message spécial.",
      "Une perle 3D centrale au choix : animaux (chat, renard, ours, vache Highland) ou thèmes (moto, soucoupe volante, autisme et inclusion, école, livres, cœur).",
      "Un assortiment de perles coordonnées — rondes, hexagones, pailletées ou perlées — pour un rendu visuel harmonieux.",
      "Mécanisme pratique et ergonomique : poussoir sur le haut, grip antidérapant et mines rechargeables. Une recharge est fournie avec le critérium.",
    ].join("\n"),
    priceCents: 400,
    currency: "EUR",
    collection: "perles",
    images: [
      photo("photo-9LkRVH9HeuZTHKRnUF8qXivPYhDR9W.jpg", "Critérium en perles personnalisé", 960, 1280),
      photo("photo-yJ72nlqneptLOJg3YulPrW1zvduF2A.jpg", "Critérium en perles personnalisé, variante 1", 3072, 4096),
      photo("photo-RFbu2bYubY1ImgboDpn3rZ6Ji54ffD.jpg", "Critérium en perles personnalisé, variante 2", 3072, 4096),
      photo("photo-oEhWurIRelmUKxjqFhldtJeFFKcUcJ.jpg", "Critérium en perles personnalisé, variante 3", 960, 1280),
      photo("photo-mpUMORGWVu7jrsearoGFNk8dqeZClo.jpg", "Critérium en perles personnalisé, variante 4", 1836, 3256),
      photo("photo-YOtpUXIBlKQ7xY9WAFx8yfSlNrDPTZ.jpg", "Critérium en perles personnalisé, variante 5", 1836, 3256),
      photo("photo-fhydz4RHfExDaLCCQSBT7cByrYpjdy.jpg", "Critérium en perles personnalisé, variante 6", 1836, 3256),
      photo("photo-ihLLlcz8ighGLNtxvF6JawHjjjFWft.jpg", "Critérium en perles personnalisé, variante 7", 1080, 1920),
      photo("photo-M8g1XjmQ4d0VKVCkwvSwTX6Hou2nHb.jpg", "Critérium en perles personnalisé, variante 8", 415, 1278),
      photo("photo-m4ML2z7MdXwKkJmzIbP2pSntHhunTS.jpg", "Critérium en perles personnalisé, variante 9", 343, 1280),
      photo("photo-xDONt5Sua8w2YMgM8XiNxq50hQWwe3.jpg", "Critérium en perles personnalisé, variante 10", 815, 3958),
    ],
    available: true,
    featured: true,
    leadTime: DELAI,
    variantId: "local-criterium-perles",
    persoFields: [
      {
        type: "text",
        key: "texte",
        label: "Mot doux ou prénom",
        help: "Facultatif. Ex. : J'AIME MAMAN, MAÎTRESSE.",
        maxLength: 15,
      },
      perle3D("chat, renard, ours, vache Highland, moto, livres, cœur"),
      couleurs("Ex. : rondes, hexagones, pailletées, dans vos teintes."),
      messageLibre,
    ],
  },
  {
    id: "p-coffret-bar",
    handle: "coffret-bar-perles",
    title: "Coffret bar perlé",
    excerpt: "Tire-bouchon, bouchon et décapsuleur habillés de perles.",
    description: [
      "Alliez l'utile à l'élégance avec ces accessoires de table uniques, confectionnés à la main et à la demande.",
      "Pour offrir lors d'un événement spécial — fête des pères, fête des mères, anniversaire, crémaillère — ou simplement pour apporter du style à vos apéritifs, ces ustensiles en métal habillés de perles harmonieuses et de motifs 3D feront sensation sur votre table.",
      "Le lot complet des trois pièces, à 15 €, réunit le tire-bouchon, solide et ergonomique ; le bouchon de bouteille hermétique, avec son embout chromé et ses joints en silicone qui conservent les arômes ; et le décapsuleur, l'allié des soirées apéro.",
      "Les pièces sont aussi disponibles à l'unité : tire-bouchon 7 €, bouchon hermétique 6 €, décapsuleur 6 €. Écrivez-nous pour une commande à l'unité.",
    ].join("\n"),
    priceCents: 1500,
    currency: "EUR",
    collection: "perles",
    images: [
      photo("photo-AKgL04sewij2hqna2yIC3lYtKV4rQO.jpg", "Accessoires de bar perlés", 3072, 4096),
      photo("photo-MUP6MnJgLhWMjGywjLuPvauw7R8c2R.jpg", "Accessoires de bar perlés, variante 1", 616, 1279),
      photo("photo-B8WGOaO3EzHw2dEam8jRxABxuszr3x.jpg", "Accessoires de bar perlés, variante 2", 720, 1280),
    ],
    available: true,
    leadTime: DELAI,
    variantId: "local-coffret-bar",
    persoFields: [
      couleurs("Ex. : tons bois et doré, bleu marine, rouge et noir."),
      {
        type: "text",
        key: "texte",
        label: "Prénom ou mot à composer",
        help: "Facultatif. Ex. : PAPA.",
        maxLength: 12,
      },
      {
        type: "text",
        key: "motif",
        label: "Motif 3D souhaité",
        help: "Facultatif. Ex. : grappe de raisin, tonneau, cœur.",
        maxLength: 80,
      },
      messageLibre,
    ],
  },
  {
    id: "p-pinceaux",
    handle: "pinceaux-maquillage-perles",
    title: "Lot de 5 pinceaux de maquillage",
    excerpt: "Cinq pinceaux à tige perlée, dans votre couleur.",
    description: [
      "Sublimez vos pinceaux grâce à une personnalisation unique en perles. Confectionnés à la main et à la demande, ils sont équipés de poils synthétiques ultra doux et d'une tige à perler permettant d'inscrire des mots doux, des prénoms ou d'assortir les perles à vos couleurs préférées.",
      "Pinceaux teint et poudre : larges et denses, parfaits pour la poudre, le blush, le bronzer ou l'enlumineur.",
      "Pinceaux yeux et précision : idéaux pour appliquer et estomper vos fards à paupières, réaliser des tracés ou corriger le teint.",
      "Pinceaux soin et masque, à embouts spécifiques : parfaits pour appliquer vos soins du visage de manière hygiénique et uniforme.",
    ].join("\n"),
    priceCents: 1000,
    currency: "EUR",
    collection: "perles",
    images: [
      photo("photo-XjocW05WF8QAHLjCccGHFpmHqli76n.jpg", "Pinceaux de maquillage perlés", 3072, 4096),
    ],
    available: true,
    leadTime: DELAI,
    variantId: "local-pinceaux-maquillage",
    persoFields: [
      {
        type: "select",
        key: "coloris",
        label: "Coloris du lot",
        required: true,
        options: ["Violet", "Rose", "Argent"],
      },
      {
        type: "text",
        key: "texte",
        label: "Mot doux ou prénom sur la tige",
        help: "Facultatif.",
        maxLength: 15,
      },
      couleurs("Ex. : assorties au coloris, ou dans vos teintes."),
      messageLibre,
    ],
  },
  {
    id: "p-cutter",
    handle: "cutter-de-precision",
    title: "Cutter de précision",
    excerpt: "Lame type scalpel pour le scrapbooking et les découpes fines.",
    description: [
      "L'outil indispensable pour le scrapbooking détaillé, la carterie, la maquette et les découpes complexes.",
      "Grâce à sa prise en main type stylo et à sa lame ultra affûtée, ce scalpel offre un contrôle total pour suivre les contours les plus complexes sur le papier, le carton fin, le vinyle ou la feuille de mousse.",
      "Précision extrême : idéal pour les motifs détaillés, les angles droits parfaits et les évidages délicats. Ergonomie confort : manche léger, pour une utilisation prolongée sans fatigue.",
      "Caractéristiques : manche en aluminium léger avec grip antidérapant, lame fine pointue de type scalpel, biseautée, interchangeable.",
    ].join("\n"),
    priceCents: 500,
    currency: "EUR",
    collection: "perles",
    images: [
      photo("photo-EwRCCSaQGKKE1penA1cUzL1Jqxs4ir.jpg", "Cutter de précision", 960, 1280),
      photo("photo-lQBXC1ELSgLlO9Sc8pQRHjLN3b9JDr.jpg", "Cutter de précision, variante 1", 1836, 3256),
    ],
    available: true,
    leadTime: DELAI,
    variantId: "local-cutter-precision",
    // Seul article non personnalisé du catalogue : il est revendu tel quel.
    persoFields: [messageLibre],
  },

  /* ------------------------------------------------------------------ */
  /* Univers non couverts par le brief                                   */
  /*                                                                     */
  /* Les quatre fiches qui suivent datent de la maquette. Les visuels des */
  /* ours sont de vraies photos de la créatrice ; en revanche leurs prix, */
  /* leurs délais et leurs descriptions sont indicatifs et n'ont pas été  */
  /* confirmés. À faire valider avant toute mise en vente.                */
  /* ------------------------------------------------------------------ */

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
      photoLocale("ours-bleu", "Ours en fleurs bleu et blanc", 942, 1670),
      photoLocale("ours-rouge", "Ours en fleurs rouge", 941, 1671),
    ],
    available: true,
    featured: true,
    leadTime: "5 à 7 jours",
    variantId: "local-ours-bleu",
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
      photoLocale("ours-rouge", "Ours en roses rouges", 941, 1671),
      photoLocale("ours-bleu", "Ours en fleurs, autre coloris", 942, 1670),
    ],
    available: true,
    leadTime: "5 à 7 jours",
    variantId: "local-ours-rouge",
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
    variantId: "local-porte-cles-sublimation",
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
    variantId: "local-marque-page",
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
