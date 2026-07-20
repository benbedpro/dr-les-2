/**
 * Types métier du site.
 *
 * Ils sont volontairement indépendants du schéma Shopify : la couche
 * `lib/shopify` traduit les réponses de l'API vers ces types, ce qui permet
 * de changer de moteur e-commerce sans toucher aux composants.
 */

/** Un champ de personnalisation proposé sur une fiche produit. */
export type PersoField =
  | {
      type: "text";
      /** Identifiant technique, sert de clé dans la commande. */
      key: string;
      label: string;
      help?: string;
      required?: boolean;
      maxLength?: number;
      placeholder?: string;
    }
  | {
      type: "textarea";
      key: string;
      label: string;
      help?: string;
      required?: boolean;
      maxLength?: number;
      placeholder?: string;
    }
  | {
      type: "select";
      key: string;
      label: string;
      help?: string;
      required?: boolean;
      options: string[];
    }
  | {
      type: "color";
      key: string;
      label: string;
      help?: string;
      required?: boolean;
      /** Nom lisible + valeur CSS, pour afficher de vraies pastilles. */
      options: { name: string; hex: string }[];
    }
  | {
      type: "file";
      key: string;
      label: string;
      help?: string;
      required?: boolean;
    };

export type ProductImage = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type CollectionHandle = "perles" | "sublimation" | "fleurs-deco";

export type Product = {
  id: string;
  /** Identifiant URL, ex. "stylo-perles-prenom". */
  handle: string;
  title: string;
  /** Résumé court affiché dans les grilles. */
  excerpt: string;
  /** Description longue, affichée sur la fiche produit. */
  description: string;
  /** Prix en centimes, pour éviter toute erreur d'arrondi. */
  priceCents: number;
  /** Prix barré éventuel, en centimes. */
  compareAtPriceCents?: number;
  currency: "EUR";
  collection: CollectionHandle;
  images: ProductImage[];
  available: boolean;
  /** Mis en avant sur la page d'accueil. */
  featured?: boolean;
  /** Délai de fabrication annoncé, ex. "3 à 5 jours". */
  leadTime?: string;
  /** Identifiant de variante Shopify, requis pour l'ajout au panier. */
  variantId: string;
  /** Champs de personnalisation, pilotés depuis l'admin Shopify. */
  persoFields: PersoField[];
};

export type Collection = {
  handle: CollectionHandle;
  title: string;
  /** Titre court pour la navigation. */
  navLabel: string;
  tagline: string;
  description: string;
  image: ProductImage;
};

/** Une ligne du panier : un produit + les choix de personnalisation. */
export type CartLine = {
  /** Identifiant de ligne : deux fois le même produit avec des options
   *  différentes doivent former deux lignes distinctes. */
  lineId: string;
  productId: string;
  handle: string;
  title: string;
  priceCents: number;
  image: ProductImage;
  quantity: number;
  variantId: string;
  /** Valeurs saisies par le client, indexées par `PersoField.key`. */
  customizations: Record<string, string>;
};
