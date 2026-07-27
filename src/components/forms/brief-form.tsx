"use client";

import {
  useEffect,
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type {
  AvisBrief as Avis,
  Brouillon,
  LegalBrief as Legal,
  PhotoBrief as Photo,
  ProduitBrief as Produit,
} from "@/lib/brief-types";
import { cn } from "@/lib/utils";

/**
 * Formulaire de brief cliente — 100 % côté client, sans back-end.
 *
 * Choix assumé : tant que l'envoi de mail serveur (Resend) n'est pas configuré,
 * on ne fait pas semblant. À la validation, le formulaire assemble un
 * récapitulatif lisible, proposé à la copie (fiable partout, sans limite de
 * taille) et via un e-mail pré-rédigé (pratique sur mobile). La créatrice
 * choisit son canal ; rien ne part sans son geste.
 */

// Destinataire = le développeur du site (moi), pas l'adresse publique de la
// boutique : ce brief est un échange interne.
const DEV_EMAIL = "Benbedpro@gmail.com";

const CATEGORIES = ["Perles", "Sublimation", "Ours en roses", "Autre"] as const;

let compteur = 0;
function produitVide(): Produit {
  compteur += 1;
  return {
    id: compteur,
    nom: "",
    prix: "",
    categorie: CATEGORIES[0],
    description: "",
    variantes: "",
    stock: "",
    photos: [],
  };
}

let compteurPhoto = 0;

/** Envoie un fichier vers /api/upload et renvoie l'URL publique ou une erreur. */
async function envoyerPhoto(
  file: File,
): Promise<{ url?: string; erreur?: string }> {
  const data = new FormData();
  data.append("file", file);
  try {
    const res = await fetch("/api/upload", { method: "POST", body: data });
    const json = (await res.json()) as { url?: string; error?: string };
    if (!res.ok || !json.url) {
      return { erreur: json.error ?? "L'envoi a échoué." };
    }
    return { url: json.url };
  } catch {
    return { erreur: "Connexion interrompue, réessaie." };
  }
}

/**
 * Sauvegarde locale du brief.
 *
 * La créatrice remplit ce formulaire en plusieurs fois, sur son téléphone, entre
 * deux commandes : sans persistance, un onglet fermé lui faisait tout reperdre.
 * Le navigateur garde donc une copie en permanence — elle sert aussi de filet
 * quand le réseau tombe, l'enregistrement serveur reprenant à la frappe suivante.
 */
const CLE_BROUILLON = "brief-droles-v1";

function lireBrouillon(): Brouillon | null {
  if (typeof window === "undefined") return null;
  try {
    const brut = window.localStorage.getItem(CLE_BROUILLON);
    if (!brut) return null;
    const data = JSON.parse(brut) as Partial<Brouillon>;
    if (!Array.isArray(data.produits) || !data.legal) return null;
    return data as Brouillon;
  } catch {
    // Brouillon illisible (format changé, stockage corrompu) : on repart à zéro
    // plutôt que de casser la page.
    return null;
  }
}

/** Écrit le brouillon et renvoie l'heure retenue, ou `null` si l'écriture échoue. */
function ecrireBrouillon(
  donnees: Omit<Brouillon, "enregistreLe">,
): number | null {
  const quand = Date.now();
  try {
    window.localStorage.setItem(
      CLE_BROUILLON,
      JSON.stringify({ ...donnees, enregistreLe: quand } satisfies Brouillon),
    );
    return quand;
  } catch {
    // Quota dépassé ou stockage refusé (navigation privée) : on ne bloque pas la
    // saisie, l'indicateur cesse simplement de se mettre à jour.
    return null;
  }
}

function legalVide(): Legal {
  return {
    raisonSociale: "",
    adresse: "",
    siret: "10195888200017",
    email: "",
    telephone: "",
    envoi: "",
    fraisPort: "",
    delai: "",
    retours: "",
  };
}

function avisVides(): Avis[] {
  return [
    { prenom: "", message: "" },
    { prenom: "", message: "" },
    { prenom: "", message: "" },
  ];
}

/**
 * Reprend les produits du brouillon en repositionnant les compteurs d'id.
 *
 * `compteur` et `compteurPhoto` sont des variables de module, remises à zéro à
 * chaque chargement de page : sans ce recalage, un produit ajouté après une
 * restauration réutiliserait un id déjà pris.
 */
function produitsRestaures(brouillon: Brouillon): Produit[] {
  const liste = brouillon.produits.map((p) => ({
    ...p,
    // Une photo interrompue en plein envoi n'a pas d'URL : elle n'existe nulle
    // part et resterait bloquée sur « envoi… ». On ne garde que les réussites.
    photos: (p.photos ?? []).filter((ph) => ph.url),
  }));

  for (const p of liste) {
    compteur = Math.max(compteur, p.id);
    for (const ph of p.photos) {
      compteurPhoto = Math.max(compteurPhoto, ph.id);
    }
  }

  return liste.length > 0 ? liste : [produitVide()];
}

const nePasSAbonner = () => () => {};

/** Clé d'écriture passée dans le lien remis à la créatrice (`/brief?k=…`). */
function cleDuLien(): string | null {
  return new URLSearchParams(window.location.search).get("k");
}

type EtatServeur = "inactif" | "attente" | "ok" | "erreur";

/**
 * Le formulaire tire son état initial de localStorage, inaccessible au rendu
 * serveur. On ne monte donc le vrai formulaire qu'une fois côté client : le
 * brouillon est lu dès le premier rendu, sans écart d'hydratation ni effet de
 * restauration qui déclencherait un second rendu.
 */
export function BriefForm() {
  const estClient = useSyncExternalStore(
    nePasSAbonner,
    () => true,
    () => false,
  );

  if (!estClient) {
    return (
      <div
        className="h-64 animate-pulse rounded-card border border-sand bg-shell"
        aria-hidden
      />
    );
  }

  return <BriefFormClient />;
}

function BriefFormClient() {
  const [brouillon, setBrouillon] = useState(lireBrouillon);

  const [produits, setProduits] = useState<Produit[]>(() =>
    brouillon ? produitsRestaures(brouillon) : [produitVide()],
  );
  const [legal, setLegal] = useState<Legal>(
    () => brouillon?.legal ?? legalVide(),
  );
  const [avis, setAvis] = useState<Avis[]>(() =>
    Array.isArray(brouillon?.avis) ? brouillon.avis : avisVides(),
  );
  const [avisLibre, setAvisLibre] = useState(() => brouillon?.avisLibre ?? "");

  const [recap, setRecap] = useState<string | null>(null);
  const [copie, setCopie] = useState(false);

  const [enregistreLe, setEnregistreLe] = useState<number | null>(
    () => brouillon?.enregistreLe ?? null,
  );

  const [cle] = useState(cleDuLien);
  const [etatServeur, setEtatServeur] = useState<EtatServeur>(
    cle ? "attente" : "inactif",
  );

  // Reprise sur un autre appareil : le navigateur local peut n'avoir aucun
  // brouillon, ou un brouillon plus ancien que celui du serveur. On adopte le
  // plus récent des deux, jamais l'inverse — écraser une saisie récente par une
  // ancienne serait le pire des comportements.
  useEffect(() => {
    if (!cle) return;
    let annule = false;

    fetch(`/api/brief?k=${encodeURIComponent(cle)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { brouillon?: Brouillon | null } | null) => {
        if (annule) return;
        const distant = data?.brouillon;
        if (!distant) return;

        setEnregistreLe((localLe) => {
          if (localLe !== null && localLe >= distant.enregistreLe) {
            return localLe;
          }
          setProduits(produitsRestaures(distant));
          setLegal(distant.legal);
          setAvis(Array.isArray(distant.avis) ? distant.avis : avisVides());
          setAvisLibre(distant.avisLibre ?? "");
          setBrouillon(distant);
          return distant.enregistreLe;
        });
      })
      .catch(() => {
        // Hors ligne ou serveur indisponible : la saisie continue en local.
      });

    return () => {
      annule = true;
    };
  }, [cle]);

  useEffect(() => {
    const donnees = { produits, legal, avis, avisLibre };
    const corps = JSON.stringify(donnees);

    // Écriture différée : inutile de sérialiser tout le brief à chaque touche
    // frappée, on attend une petite pause dans la saisie.
    const minuteur = setTimeout(() => {
      const quand = ecrireBrouillon(donnees);
      if (quand !== null) setEnregistreLe(quand);

      if (!cle) return;
      setEtatServeur("attente");
      fetch(`/api/brief?k=${encodeURIComponent(cle)}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: corps,
      })
        .then((r) => {
          setEtatServeur(r.ok ? "ok" : "erreur");
        })
        .catch(() => {
          // Le local a déjà la donnée : une coupure réseau n'est pas une perte,
          // la prochaine frappe retentera l'envoi.
          setEtatServeur("erreur");
        });
      // Chaque enregistrement serveur crée une version : on attend une vraie
      // pause dans la saisie, la copie locale ayant déjà sécurisé la frappe.
    }, 2500);

    // Filet de sécurité : onglet fermé ou mis en arrière-plan pendant le délai,
    // on écrit immédiatement. `pagehide` est le seul évènement fiable sur iOS,
    // où la cliente remplit le formulaire.
    const ecrireMaintenant = () => {
      ecrireBrouillon(donnees);
      // `sendBeacon` est le seul envoi que le navigateur mène à terme après la
      // fermeture de l'onglet : un `fetch` classique serait annulé.
      if (cle) {
        navigator.sendBeacon(
          `/api/brief?k=${encodeURIComponent(cle)}`,
          new Blob([corps], { type: "application/json" }),
        );
      }
    };
    window.addEventListener("pagehide", ecrireMaintenant);

    return () => {
      clearTimeout(minuteur);
      window.removeEventListener("pagehide", ecrireMaintenant);
    };
  }, [produits, legal, avis, avisLibre, cle]);

  function toutEffacer() {
    if (
      !window.confirm(
        "Effacer tout ce que tu as saisi sur cet appareil ? Cette action est définitive.",
      )
    ) {
      return;
    }
    window.localStorage.removeItem(CLE_BROUILLON);
    setProduits([produitVide()]);
    setLegal(legalVide());
    setAvis(avisVides());
    setAvisLibre("");
    setEnregistreLe(null);
    setBrouillon(null);
  }

  function majProduit(id: number, champ: keyof Produit, valeur: string) {
    setProduits((liste) =>
      liste.map((p) => (p.id === id ? { ...p, [champ]: valeur } : p)),
    );
  }

  function ajouterProduit() {
    setProduits((liste) => [...liste, produitVide()]);
  }

  function retirerProduit(id: number) {
    setProduits((liste) =>
      liste.length > 1 ? liste.filter((p) => p.id !== id) : liste,
    );
  }

  function majPhoto(produitId: number, photoId: number, patch: Partial<Photo>) {
    setProduits((liste) =>
      liste.map((p) =>
        p.id === produitId
          ? {
              ...p,
              photos: p.photos.map((ph) =>
                ph.id === photoId ? { ...ph, ...patch } : ph,
              ),
            }
          : p,
      ),
    );
  }

  async function ajouterPhotos(produitId: number, fichiers: FileList | null) {
    if (!fichiers || fichiers.length === 0) return;

    for (const file of Array.from(fichiers)) {
      compteurPhoto += 1;
      const photoId = compteurPhoto;
      // Affiche tout de suite la ligne « envoi… », puis lance le transfert.
      setProduits((liste) =>
        liste.map((p) =>
          p.id === produitId
            ? {
                ...p,
                photos: [
                  ...p.photos,
                  { id: photoId, nom: file.name, statut: "envoi" },
                ],
              }
            : p,
        ),
      );

      const { url, erreur } = await envoyerPhoto(file);
      majPhoto(produitId, photoId, {
        statut: url ? "ok" : "erreur",
        url,
        erreur,
      });
    }
  }

  function retirerPhoto(produitId: number, photoId: number) {
    setProduits((liste) =>
      liste.map((p) =>
        p.id === produitId
          ? { ...p, photos: p.photos.filter((ph) => ph.id !== photoId) }
          : p,
      ),
    );
  }

  const envoiEnCours = produits.some((p) =>
    p.photos.some((ph) => ph.statut === "envoi"),
  );

  function majAvis(index: number, champ: keyof Avis, valeur: string) {
    setAvis((liste) =>
      liste.map((a, i) => (i === index ? { ...a, [champ]: valeur } : a)),
    );
  }

  function construireRecap(): string {
    const lignes: string[] = [];
    lignes.push("BRIEF — DRÔLES D'ACCESSOIRES");
    lignes.push("");

    lignes.push("=== PRODUITS ===");
    produits.forEach((p, i) => {
      if (!p.nom.trim() && !p.prix.trim() && !p.description.trim()) return;
      lignes.push("");
      lignes.push(`Produit ${i + 1} : ${p.nom || "(sans nom)"}`);
      lignes.push(`  Prix : ${p.prix || "—"} €`);
      lignes.push(`  Catégorie : ${p.categorie}`);
      if (p.description.trim()) lignes.push(`  Description : ${p.description}`);
      if (p.variantes.trim()) lignes.push(`  Variantes : ${p.variantes}`);
      if (p.stock.trim()) lignes.push(`  Stock : ${p.stock}`);
      const urls = p.photos.filter((ph) => ph.url).map((ph) => ph.url);
      urls.forEach((u, k) => lignes.push(`  Photo ${k + 1} : ${u}`));
    });

    lignes.push("");
    lignes.push("=== INFOS LÉGALES ===");
    lignes.push(`Raison sociale : ${legal.raisonSociale || "—"}`);
    lignes.push(`Adresse : ${legal.adresse || "—"}`);
    lignes.push(`SIRET : ${legal.siret || "—"}`);
    lignes.push(`E-mail de contact : ${legal.email || "—"}`);
    lignes.push(`Téléphone : ${legal.telephone || "—"}`);
    lignes.push(`Mode d'envoi : ${legal.envoi || "—"}`);
    lignes.push(`Frais de port : ${legal.fraisPort || "—"}`);
    lignes.push(`Délai de préparation : ${legal.delai || "—"}`);
    lignes.push(`Retours / échanges : ${legal.retours || "—"}`);

    const avisRemplis = avis.filter((a) => a.prenom.trim() || a.message.trim());
    if (avisRemplis.length > 0 || avisLibre.trim()) {
      lignes.push("");
      lignes.push("=== AVIS CLIENTS ===");
      avisRemplis.forEach((a) => {
        lignes.push(`- ${a.prenom || "(anonyme)"} : ${a.message}`);
      });
      if (avisLibre.trim()) {
        lignes.push("");
        lignes.push(`Autres avis : ${avisLibre}`);
      }
    }

    return lignes.join("\n");
  }

  function validerBrief(e: React.FormEvent) {
    e.preventDefault();
    setRecap(construireRecap());
    setCopie(false);
    // Remonte en haut du récap pour qu'il soit visible.
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  const mailtoHref = useMemo(() => {
    if (!recap) return "#";
    const sujet = encodeURIComponent("Brief Drôles d'Accessoires");
    const corps = encodeURIComponent(recap);
    return `mailto:${DEV_EMAIL}?subject=${sujet}&body=${corps}`;
  }, [recap]);

  async function copier() {
    if (!recap) return;
    try {
      await navigator.clipboard.writeText(recap);
      setCopie(true);
      setTimeout(() => setCopie(false), 2500);
    } catch {
      setCopie(false);
    }
  }

  // ---- Écran de récapitulatif ----
  if (recap) {
    return (
      <div className="space-y-6">
        <div className="rounded-card border border-sage bg-shell p-6 md:p-8">
          <p className="font-display text-2xl text-ink">
            C&apos;est prêt à m&apos;envoyer 🎉
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Choisis un des deux boutons ci-dessous. Le plus simple sur téléphone :
            « Envoyer par mail ». Sinon, « Copier » puis colle le texte dans un
            message (WhatsApp, SMS…).
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={mailtoHref}
              className="rounded-pill bg-clay px-7 py-3.5 text-sm font-medium text-cream shadow-soft transition-all hover:bg-clay-dark hover:shadow-lift"
            >
              Envoyer par mail
            </a>
            <button
              type="button"
              onClick={copier}
              className="rounded-pill border border-clay px-7 py-3.5 text-sm font-medium text-clay transition-all hover:bg-clay hover:text-cream"
            >
              {copie ? "Copié ✔" : "Copier le récapitulatif"}
            </button>
            <button
              type="button"
              onClick={() => setRecap(null)}
              className="rounded-pill px-5 py-3.5 text-sm font-medium text-ink-soft underline underline-offset-4 hover:text-ink"
            >
              Revenir au formulaire
            </button>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-clay">
            Aperçu de ce qui sera envoyé
          </p>
          <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap rounded-card border border-sand bg-cream p-5 text-xs leading-relaxed text-ink">
            {recap}
          </pre>
        </div>
      </div>
    );
  }

  // ---- Formulaire ----
  return (
    <form onSubmit={validerBrief} className="space-y-12">
      {/* Sauvegarde locale : rassure sur le fait qu'on peut partir et revenir. */}
      <div className="rounded-card border border-sage bg-shell px-5 py-4">
        {brouillon ? (
          <p className="text-sm leading-relaxed text-ink">
            ✅ <strong>J&apos;ai retrouvé ce que tu avais commencé.</strong> Tu
            peux continuer là où tu t&apos;étais arrêtée.
          </p>
        ) : (
          <p className="text-sm leading-relaxed text-ink">
            💾 <strong>Tout est enregistré au fur et à mesure.</strong> Tu peux
            fermer la page et revenir quand tu veux, tes réponses seront
            toujours là.
          </p>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          {enregistreLe !== null && (
            <span className="text-xs text-ink-soft">
              Dernier enregistrement à {formaterHeure(enregistreLe)}
            </span>
          )}
          {etatServeur === "ok" && (
            <span className="text-xs text-ink-soft">☁️ Sauvegardé en ligne</span>
          )}
          {etatServeur === "erreur" && (
            <span className="text-xs text-clay">
              ⚠️ Sauvegarde en ligne indisponible — gardé sur cet appareil, ça
              repartira tout seul
            </span>
          )}
          <button
            type="button"
            onClick={toutEffacer}
            className="text-xs text-ink-soft underline underline-offset-4 hover:text-ink"
          >
            Tout effacer et recommencer
          </button>
        </div>
        {etatServeur === "inactif" && (
          <p className="mt-2 text-xs leading-relaxed text-ink-soft">
            Attention : sans le lien que je t&apos;ai envoyé, l&apos;enregistrement
            se fait sur ce téléphone/ordinateur uniquement.
          </p>
        )}
      </div>

      {/* Produits */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl text-ink">1. Tes créations</h2>
          <p className="mt-1 text-sm text-ink-soft">
            Ajoute-les une par une, avec leur vrai prix. Tu peux en ajouter
            autant que tu veux.
          </p>
        </div>

        {produits.map((p, i) => (
          <div
            key={p.id}
            className="space-y-4 rounded-card border border-sand bg-shell p-5 md:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-clay">
                Création {i + 1}
              </span>
              {produits.length > 1 && (
                <button
                  type="button"
                  onClick={() => retirerProduit(p.id)}
                  className="text-xs text-ink-soft underline underline-offset-4 hover:text-clay-dark"
                >
                  Retirer
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Champ
                label="Nom de la création"
                value={p.nom}
                onChange={(v) => majProduit(p.id, "nom", v)}
                placeholder="Bracelet perles cœur…"
              />
              <Champ
                label="Prix de vente (€)"
                value={p.prix}
                onChange={(v) => majProduit(p.id, "prix", v)}
                placeholder="18"
                inputMode="decimal"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-ink">
                Catégorie
              </label>
              <select
                value={p.categorie}
                onChange={(e) => majProduit(p.id, "categorie", e.target.value)}
                className="w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm text-ink focus:border-clay"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <ChampZone
              label="Description"
              value={p.description}
              onChange={(v) => majProduit(p.id, "description", v)}
              placeholder="Matière, taille, occasion… comme si tu en parlais à une cliente."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Champ
                label="Variantes (couleurs, tailles…)"
                value={p.variantes}
                onChange={(v) => majProduit(p.id, "variantes", v)}
                placeholder="Rouge, bleu, blanc — facultatif"
              />
              <Champ
                label="Quantité disponible"
                value={p.stock}
                onChange={(v) => majProduit(p.id, "stock", v)}
                placeholder="Un chiffre, ou « sur commande »"
              />
            </div>

            {/* Photos de la création */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-ink">
                Photos de la création
              </label>

              {p.photos.length > 0 && (
                <ul className="space-y-2">
                  {p.photos.map((ph) => (
                    <li
                      key={ph.id}
                      className="flex items-center gap-3 rounded-xl border border-sand bg-cream px-3 py-2 text-xs"
                    >
                      {ph.statut === "ok" && ph.url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={ph.url}
                          alt=""
                          className="h-10 w-10 shrink-0 rounded-lg object-cover"
                        />
                      ) : (
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sand text-ink-soft">
                          {ph.statut === "envoi" ? "…" : "!"}
                        </span>
                      )}
                      <span className="min-w-0 flex-1 truncate text-ink">
                        {ph.nom}
                      </span>
                      <span
                        className={cn(
                          "shrink-0",
                          ph.statut === "ok" && "text-sage",
                          ph.statut === "envoi" && "text-ink-soft",
                          ph.statut === "erreur" && "text-clay-dark",
                        )}
                      >
                        {ph.statut === "ok" && "Envoyée ✔"}
                        {ph.statut === "envoi" && "Envoi…"}
                        {ph.statut === "erreur" && (ph.erreur ?? "Échec")}
                      </span>
                      <button
                        type="button"
                        onClick={() => retirerPhoto(p.id, ph.id)}
                        className="shrink-0 text-ink-soft underline underline-offset-2 hover:text-clay-dark"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <label className="inline-flex cursor-pointer items-center rounded-pill border border-clay px-5 py-2.5 text-sm font-medium text-clay transition-all hover:bg-clay hover:text-cream">
                + Ajouter des photos
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                  multiple
                  className="sr-only"
                  onChange={(e) => {
                    void ajouterPhotos(p.id, e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
              <p className="text-xs leading-relaxed text-ink-soft">
                JPG ou PNG, 10 Mo max par photo. Idéalement sur fond neutre et en
                lumière du jour douce (pas de plein soleil).
              </p>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={ajouterProduit}
          className="rounded-pill border border-clay px-6 py-3 text-sm font-medium text-clay transition-all hover:bg-clay hover:text-cream"
        >
          + Ajouter une création
        </button>

        <p className="rounded-xl bg-blush/40 px-4 py-3 text-xs leading-relaxed text-ink">
          📸 Ajoute les photos directement dans chaque création ci-dessus : elles
          sont envoyées en sécurité et je les récupère avec le reste. Pas besoin
          de me les transmettre autrement.
        </p>
      </section>

      {/* Infos légales */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl text-ink">
            2. Infos de la boutique
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            Obligatoire pour vendre légalement et rassurer tes clientes.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Champ
            label="Nom / raison sociale"
            value={legal.raisonSociale}
            onChange={(v) => setLegal({ ...legal, raisonSociale: v })}
          />
          <Champ
            label="Numéro SIRET"
            value={legal.siret}
            onChange={(v) => setLegal({ ...legal, siret: v })}
            hint="Déjà pré-rempli — vérifie qu'il est bon."
          />
        </div>

        <ChampZone
          label="Adresse complète"
          value={legal.adresse}
          onChange={(v) => setLegal({ ...legal, adresse: v })}
          placeholder="Adresse déclarée de l'activité (peut être ton adresse perso)."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Champ
            label="E-mail de contact affiché sur le site"
            value={legal.email}
            onChange={(v) => setLegal({ ...legal, email: v })}
            type="email"
          />
          <Champ
            label="Téléphone (facultatif)"
            value={legal.telephone}
            onChange={(v) => setLegal({ ...legal, telephone: v })}
            type="tel"
          />
        </div>

        <Champ
          label="Comment envoies-tu les commandes ?"
          value={legal.envoi}
          onChange={(v) => setLegal({ ...legal, envoi: v })}
          placeholder="La Poste / Colissimo, Mondial Relay, main propre…"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Champ
            label="Frais de port"
            value={legal.fraisPort}
            onChange={(v) => setLegal({ ...legal, fraisPort: v })}
            placeholder="5 €, offert dès 50 €…"
          />
          <Champ
            label="Délai de préparation"
            value={legal.delai}
            onChange={(v) => setLegal({ ...legal, delai: v })}
            placeholder="3 à 5 jours"
          />
        </div>

        <ChampZone
          label="Politique de retour / échange"
          value={legal.retours}
          onChange={(v) => setLegal({ ...legal, retours: v })}
          placeholder="Ex. : pas de retour sur les créations personnalisées, échange sous 14 jours sinon…"
        />
      </section>

      {/* Avis */}
      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl text-ink">3. Avis clients</h2>
          <p className="mt-1 text-sm text-ink-soft">
            De vrais retours (avec l&apos;accord des clientes) pour remplacer les
            avis fictifs actuels. Même 2-3 suffisent.
          </p>
        </div>

        {avis.map((a, i) => (
          <div
            key={i}
            className="space-y-4 rounded-card border border-sand bg-shell p-5"
          >
            <Champ
              label={`Avis ${i + 1} — prénom`}
              value={a.prenom}
              onChange={(v) => majAvis(i, "prenom", v)}
            />
            <ChampZone
              label="Son message"
              value={a.message}
              onChange={(v) => majAvis(i, "message", v)}
              rows={3}
            />
          </div>
        ))}

        <ChampZone
          label="D'autres avis ? Colle-les ici"
          value={avisLibre}
          onChange={setAvisLibre}
          rows={3}
        />
      </section>

      <div className="border-t border-sand pt-8">
        <button
          type="submit"
          disabled={envoiEnCours}
          className="rounded-pill bg-clay px-8 py-4 text-sm font-medium text-cream shadow-soft transition-all hover:bg-clay-dark hover:shadow-lift disabled:opacity-60"
        >
          {envoiEnCours ? "Envoi des photos en cours…" : "Préparer mon récapitulatif"}
        </button>
        <p className="mt-3 text-xs leading-relaxed text-ink-soft">
          Rien n&apos;est envoyé automatiquement : l&apos;étape suivante te montre
          le texte et te laisse me l&apos;envoyer par mail ou par message.
        </p>
      </div>
    </form>
  );
}

/* -------------------------------------------------------------------------- */

function formaterHeure(ts: number): string {
  return new Date(ts).toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Champ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  inputMode,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  inputMode?: "text" | "decimal" | "tel" | "email";
  hint?: string;
}) {
  // Sans `htmlFor`/`id`, le libellé n'est rattaché à aucun champ : un lecteur
  // d'écran annonce « zone de saisie » sans dire laquelle, et cliquer sur le
  // texte ne place pas le curseur.
  const id = useId();
  const idAide = `${id}-aide`;

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        value={value}
        placeholder={placeholder}
        aria-describedby={hint ? idAide : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-clay",
        )}
      />
      {hint && (
        <p id={idAide} className="text-xs text-ink-soft">
          {hint}
        </p>
      )}
    </div>
  );
}

function ChampZone({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  const id = useId();

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full resize-y rounded-xl border border-sand bg-cream px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:border-clay"
      />
    </div>
  );
}
