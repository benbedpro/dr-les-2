/**
 * Types partagés du brief cliente.
 *
 * Isolés du formulaire et du magasin Blob pour que la page de suivi puisse les
 * réutiliser sans embarquer de code client ni de dépendance serveur.
 */

export type PhotoBrief = {
  id: number;
  nom: string;
  statut: "envoi" | "ok" | "erreur";
  url?: string;
  erreur?: string;
};

export type ProduitBrief = {
  id: number;
  nom: string;
  prix: string;
  categorie: string;
  description: string;
  variantes: string;
  stock: string;
  photos: PhotoBrief[];
};

export type LegalBrief = {
  raisonSociale: string;
  adresse: string;
  siret: string;
  email: string;
  telephone: string;
  envoi: string;
  fraisPort: string;
  delai: string;
  retours: string;
};

export type AvisBrief = { prenom: string; message: string };

/** Contenu saisi, sans métadonnée d'enregistrement. */
export type ContenuBrief = {
  produits: ProduitBrief[];
  legal: LegalBrief;
  avis: AvisBrief[];
  avisLibre: string;
};

/** Contenu tel qu'il est stocké, horodaté. */
export type Brouillon = ContenuBrief & {
  enregistreLe: number;
};

/**
 * Valide une charge utile reçue du navigateur.
 *
 * La route d'écriture est ouverte à toute personne détenant le lien : on ne fait
 * confiance à rien de ce qui arrive, et on ne recopie que les champs connus.
 */
export function normaliserContenu(brut: unknown): ContenuBrief | null {
  if (typeof brut !== "object" || brut === null) return null;
  const o = brut as Record<string, unknown>;

  if (!Array.isArray(o.produits) || !o.legal) return null;
  if (typeof o.legal !== "object") return null;

  const texte = (v: unknown): string => (typeof v === "string" ? v : "");
  const legalBrut = o.legal as Record<string, unknown>;

  return {
    produits: o.produits.slice(0, 200).map((p): ProduitBrief => {
      const pr = (p ?? {}) as Record<string, unknown>;
      return {
        id: typeof pr.id === "number" ? pr.id : 0,
        nom: texte(pr.nom),
        prix: texte(pr.prix),
        categorie: texte(pr.categorie),
        description: texte(pr.description),
        variantes: texte(pr.variantes),
        stock: texte(pr.stock),
        photos: Array.isArray(pr.photos)
          ? pr.photos.slice(0, 20).map((ph): PhotoBrief => {
              const p2 = (ph ?? {}) as Record<string, unknown>;
              return {
                id: typeof p2.id === "number" ? p2.id : 0,
                nom: texte(p2.nom),
                // Seul « ok » est conservé : une photo encore en cours d'envoi
                // au moment de la sauvegarde n'existe nulle part.
                statut: "ok",
                url: typeof p2.url === "string" ? p2.url : undefined,
              };
            })
          : [],
      };
    }),
    legal: {
      raisonSociale: texte(legalBrut.raisonSociale),
      adresse: texte(legalBrut.adresse),
      siret: texte(legalBrut.siret),
      email: texte(legalBrut.email),
      telephone: texte(legalBrut.telephone),
      envoi: texte(legalBrut.envoi),
      fraisPort: texte(legalBrut.fraisPort),
      delai: texte(legalBrut.delai),
      retours: texte(legalBrut.retours),
    },
    avis: Array.isArray(o.avis)
      ? o.avis.slice(0, 20).map((a): AvisBrief => {
          const av = (a ?? {}) as Record<string, unknown>;
          return { prenom: texte(av.prenom), message: texte(av.message) };
        })
      : [],
    avisLibre: texte(o.avisLibre),
  };
}
