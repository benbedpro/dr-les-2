# Drôles D'Accessoires

Boutique en ligne de créations personnalisées faites main.
Next.js 16 + Tailwind v4, déployé sur Vercel, catalogue et paiement gérés par Shopify en headless.

## Démarrer

```bash
npm install
npm run dev
```

Le site tourne **sans aucune configuration**. Tant que les identifiants Shopify
sont absents, il sert le jeu de données de démonstration (`src/lib/mock-data.ts`) :
8 produits répartis dans les 3 univers, avec leurs champs de personnalisation.

## Architecture

```
src/
├── app/
│   ├── actions/          Server Actions (checkout Shopify, formulaires)
│   ├── api/upload/       Réception des photos clients (Vercel Blob)
│   ├── boutique/         Catalogue + pages par univers
│   └── produit/[handle]/ Fiche produit
├── components/
│   ├── cart/             Store du panier + tiroir latéral
│   ├── forms/            Formulaire de contact et de devis
│   ├── layout/           En-tête, pied de page
│   ├── product/          Carte, galerie, moteur de personnalisation
│   └── ui/               Primitives (bouton, image, mise en forme de texte)
└── lib/
    ├── products.ts       Point d'accès unique aux produits (Shopify ou mock)
    ├── shopify/          Client Storefront + requêtes GraphQL
    ├── site.ts           Constantes de marque et navigation
    └── types.ts          Types métier, indépendants de Shopify
```

Le point clé : **aucun composant ne connaît Shopify**. Tout passe par
`lib/products.ts`, qui bascule seul entre l'API et les données de démonstration.

## Le moteur de personnalisation

Les champs affichés sur une fiche produit ne sont pas codés en dur. Ils viennent
d'un metafield Shopify `custom.perso_fields` contenant du JSON :

```json
[
  { "type": "text", "key": "prenom", "label": "Prénom", "required": true, "maxLength": 12 },
  { "type": "color", "key": "couleur", "label": "Couleur",
    "options": [{ "name": "Rose poudré", "hex": "#E8B4A8" }] },
  { "type": "select", "key": "taille", "label": "Taille", "options": ["Moyen", "Grand"] },
  { "type": "file", "key": "photo", "label": "Votre photo" }
]
```

Types disponibles : `text`, `textarea`, `select`, `color`, `file`.

Ajouter une option à un produit ne demande **aucun déploiement** : la cliente
édite le metafield depuis l'admin Shopify. Un JSON invalide n'affiche simplement
aucun champ au lieu de casser la fiche.

Les valeurs saisies partent en `attributes` sur la ligne de commande Shopify et
apparaissent telles quelles dans l'admin, avec le lien vers la photo envoyée.

## Configuration

Copier `.env.example` en `.env.local`. Aucune variable n'est obligatoire en local.

| Variable | Rôle |
|---|---|
| `SHOPIFY_STORE_DOMAIN` | Domaine `xxx.myshopify.com` |
| `SHOPIFY_STOREFRONT_ACCESS_TOKEN` | Jeton Storefront (catalogue + panier) — n'expire pas |
| `SHOPIFY_CLIENT_ID` / `SHOPIFY_CLIENT_SECRET` | Scripts de configuration uniquement |
| `BLOB_READ_WRITE_TOKEN` | Envoi des photos clients |
| `RESEND_API_KEY` / `CONTACT_FROM_EMAIL` | Formulaires de contact |
| `NEXT_PUBLIC_SITE_URL` | URL publique (sitemap, métadonnées de partage) |

### Authentification Shopify (modèle 2026)

Shopify a supprimé les jetons Admin statiques au 1er janvier 2026. Le script de
configuration échange `SHOPIFY_CLIENT_ID` + `SHOPIFY_CLIENT_SECRET` contre un
jeton valable 24 h à chaque exécution.

Le **site**, lui, n'utilise que le jeton Storefront, qui n'expire pas : il n'a
donc aucun renouvellement à gérer. Ce jeton a été créé via l'API Admin
(`storefrontAccessTokenCreate`) et n'a pas besoin d'être régénéré.

## Sécurité de l'upload

`src/app/api/upload/route.ts` applique une liste blanche stricte de formats
(JPG, PNG, WebP, HEIC) et un plafond de 10 Mo. Le SVG est **volontairement
exclu** : c'est un format exécutable, et servir un SVG envoyé par un inconnu
depuis notre domaine ouvrirait une faille XSS.

## Commandes

```bash
npm run dev     # développement
npm run build   # build de production
npm run start   # servir le build
npx eslint .    # lint
```

## Peupler la boutique Shopify

`scripts/shopify-setup.mts` crée les collections, les produits et leurs champs
de personnalisation à partir de `src/lib/mock-data.ts`, pour éviter une longue
saisie manuelle dans l'admin.

```bash
npm run shopify:setup             # simulation : affiche ce qui serait créé
npm run shopify:setup -- --apply  # applique réellement
```

Trois garde-fous :

- **rien n'est écrit sans `--apply`** ;
- les produits sont créés **en brouillon** — la cliente décide de les publier ;
- le script est **idempotent** : relancé, il ignore ce qui existe déjà au lieu
  de créer des doublons.

### Publication : l'étape qui ne s'automatise pas

Créer un produit ne le rend **pas** visible du site. Shopify distingue trois
états, et les trois sont nécessaires :

1. le produit doit être **actif** (pas brouillon) ;
2. le produit doit être **publié sur un canal de vente** ;
3. sa **collection** doit elle aussi être publiée sur ce canal.

Publier via l'API demande le droit `write_publications`, non accordé à l'app.
Cela se fait donc dans l'admin : *Produits* (ou *Collections*) → tout
sélectionner → **Inclure dans les canaux de vente** → **Boutique en ligne**.

### Metafields et API Storefront

Un metafield n'est lisible par le site que s'il possède une **définition** dont
l'accès Storefront est `PUBLIC_READ`. Les deux définitions (`custom.perso_fields`
et `custom.lead_time`) sont déjà configurées ainsi. Toute nouvelle définition
devra l'être également, sinon la valeur remontera `null` côté site — sans
erreur, ce qui rend le symptôme difficile à diagnostiquer.

Comptez quelques dizaines de secondes de propagation après un changement
d'accès.

## Reste à faire avant la mise en ligne

- [ ] Créer la boutique Shopify et renseigner les deux jetons
- [ ] Créer les 3 collections : `perles`, `sublimation`, `fleurs-deco`
- [ ] Saisir les vrais produits avec leurs metafields `perso_fields`
- [ ] Remplacer les placeholders de `public/placeholders/` par les vraies photos
- [ ] Compléter tous les blocs « À compléter » des pages légales (SIRET, adresse,
      transporteur, médiateur de la consommation)
- [ ] Remplacer les constantes de `src/lib/site.ts` (e-mail, réseaux, domaine)
- [ ] Brancher Vercel Blob et Resend
- [ ] Faire une commande test de bout en bout
