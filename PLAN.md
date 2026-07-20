# Drôles D'Accessoires — Plan de build

Boutique en ligne pour créations personnalisées sur demande.
Trois univers : **Perles**, **Sublimation**, **Ours en fleurs & décorations**.

---

## 1. Contraintes qui pilotent l'architecture

| Contrainte | Conséquence |
|---|---|
| Vraie boutique (panier + paiement) | Il faut un moteur e-commerce, pas un formulaire de devis |
| Options de perso dans le panier (couleur, texte, **upload photo**) | Champs dynamiques par produit + stockage de fichiers |
| La cliente gère seule produits / stocks / commandes | Back-office prêt à l'emploi obligatoire — pas de CMS à câbler à la main |
| Déploiement Vercel | Front Next.js sur Vercel, moteur e-commerce en SaaS (headless) |
| Contenus partiels | Structure + design d'abord, placeholders remplaçables sans toucher au code |

La contrainte la plus lourde est la 3e : **"gère seule"** élimine les solutions où il faudrait
construire nous-mêmes la gestion des commandes, des paiements, des taxes, des frais de port,
des e-mails de confirmation et des remboursements.

---

## 2. Stack recommandée

**Next.js (App Router) sur Vercel + Shopify en headless (Storefront API).**

- **Front** : Next.js 15, TypeScript, Tailwind, déployé sur Vercel. Design 100 % sur mesure.
- **Moteur e-commerce** : Shopify. La cliente utilise l'admin Shopify (web + app mobile) pour
  ajouter des produits, voir les commandes, imprimer les étiquettes, gérer les stocks.
- **Paiement** : Shopify Checkout (CB, Apple Pay, Google Pay, PayPal). Hébergé par Shopify —
  aucune donnée bancaire ne transite par notre code, conformité PCI incluse.
- **Personnalisation** : `line item properties` Shopify — les champs custom (couleur, texte,
  URL de la photo) sont attachés à la ligne de commande et **visibles dans l'admin**, donc la
  cliente voit directement ce que le client final a demandé.
- **Upload photo** : Vercel Blob. Le client uploade, on récupère une URL, on la range dans une
  line item property. La cliente clique le lien depuis sa commande.

### Pourquoi pas autre chose

- **Stripe + CMS (Sanity/Payload)** : moins cher (pas d'abonnement Shopify), mais il faudrait
  développer *nous-mêmes* le back-office commandes, les e-mails transactionnels, les remboursements,
  la TVA et les frais de port. Ça double le temps de dev et la cliente hérite d'un outil fragile.
- **Shopify avec un thème classique** (sans Vercel) : c'est l'option la moins chère et la plus rapide.
  On perd le design sur mesure et l'hébergement Vercel. **À garder en tête si le budget est serré** —
  je peux détailler cette variante si tu veux comparer.
- **Medusa / WooCommerce auto-hébergés** : nécessitent un serveur et une base de données à maintenir,
  hors périmètre Vercel.

### ⚠️ Point à valider avant de coder

Shopify est un **abonnement mensuel** (~30–40 €/mois selon la formule et l'engagement — à vérifier
sur les tarifs en vigueur), plus une commission sur les transactions. C'est le seul vrai coût récurrent
du projet et **c'est une décision de la cliente, pas une décision technique**. Si elle refuse
l'abonnement, on bascule sur la variante Stripe + CMS et le périmètre change nettement.

---

## 3. Modèle de données produit

Trois collections Shopify, une par univers :

- `perles` — stylos, porte-clés, bijoux de téléphone, attaches-tétines
- `sublimation` — porte-clés, marque-pages
- `fleurs-deco` — ours en fleurs, arceaux de naissance, décorations

Chaque produit porte ses options de personnalisation via un **metafield** `custom.perso_fields`
(JSON), lu par le front pour générer le formulaire :

```json
[
  { "type": "text",   "label": "Prénom à graver", "maxLength": 12, "required": true },
  { "type": "color",  "label": "Couleur des perles", "options": ["Rose", "Bleu", "Beige"] },
  { "type": "file",   "label": "Votre photo", "accept": "image/*", "required": false },
  { "type": "select", "label": "Longueur du cordon", "options": ["Court", "Long"] }
]
```

Avantage : ajouter un nouveau type de personnalisation ne demande **aucun déploiement** — la cliente
édite le metafield depuis l'admin. Je lui fournirai un mémo avec les modèles à copier-coller.

---

## 4. Pages

| Page | Contenu |
|---|---|
| `/` | Hero, les 3 univers, sélection de créations, réassurance (fait main, délais), avis |
| `/boutique` | Catalogue complet, filtres par univers / prix / disponibilité |
| `/boutique/[collection]` | Une page par univers, avec son propre visuel d'intro |
| `/produit/[handle]` | Galerie photos, description, **formulaire de personnalisation**, ajout au panier |
| `/panier` | Récapitulatif avec les options choisies affichées, puis redirection vers le checkout Shopify |
| `/sur-mesure` | Demande de devis pour les projets hors catalogue (arceaux, grosses commandes) |
| `/a-propos` | Histoire de la créatrice, atelier |
| `/contact` | Formulaire + réseaux sociaux |
| `/faq`, `/cgv`, `/mentions-legales`, `/livraison-retours` | Obligatoires pour vendre en ligne (France) |

---

## 5. Étapes de réalisation

1. **Setup** — Next.js + TypeScript + Tailwind, repo Git, projet Vercel connecté.
2. **Design system** — palette, typographies, composants de base (boutons, cartes produit, formulaires).
   Direction artistique douce et artisanale, cohérente avec l'univers de la marque.
3. **Compte Shopify** — création, plan choisi, 3 collections, 5–6 produits de test avec metafields.
4. **Intégration Storefront API** — client GraphQL, récupération produits/collections, cache Next.js.
5. **Pages catalogue** — accueil, boutique, collections, fiche produit.
6. **Moteur de personnalisation** — rendu dynamique du formulaire depuis le metafield, validation,
   upload Vercel Blob, aperçu du récapitulatif.
7. **Panier & checkout** — Shopify Cart API, affichage des options, passage au checkout hébergé.
8. **Pages annexes** — sur-mesure, à propos, contact, pages légales.
9. **SEO & perf** — métadonnées, sitemap, données structurées produit, optimisation images, Lighthouse.
10. **Recette & formation** — commande test de bout en bout, puis mémo + session avec la cliente
    pour qu'elle sache ajouter un produit et traiter une commande.

Les étapes 1–2 et 3 peuvent avancer en parallèle : je construis le design pendant que le compte
Shopify se met en place.

---

## 6. Ce dont j'ai besoin de ta part

**Bloquant pour démarrer :**
- Validation (ou non) de l'abonnement Shopify — voir §2
- Accès admin Shopify une fois le compte créé, ou l'autorisation de le créer

**Bloquant plus tard, pas tout de suite :**
- Logo (vectoriel si possible) et éventuelle charte graphique existante
- Photos des créations — le nerf de la guerre sur ce type de boutique ; qualité et fond homogène
  comptent plus que la quantité
- Textes : présentation de la créatrice, descriptions produits, délais de fabrication
- Infos légales : statut juridique, SIRET, adresse, conditions de livraison et de retour
- Coordonnées de contact et liens réseaux sociaux

En attendant, je travaille avec des placeholders remplaçables sans intervention sur le code.
