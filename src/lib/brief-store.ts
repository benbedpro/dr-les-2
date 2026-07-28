import { del, list, put } from "@vercel/blob";
import type { Brouillon, ContenuBrief } from "./brief-types";

/**
 * Magasin serveur du brief cliente, sur Vercel Blob.
 *
 * Pourquoi Blob et pas une base : c'est la seule brique déjà provisionnée sur ce
 * projet, et le brief est un document unique réécrit en entier — il n'y a rien à
 * requêter. Si le besoin grandit (plusieurs clientes, historique), ce module est
 * le seul à remplacer.
 *
 * ⚠️ Un blob est lisible par quiconque connaît son URL. Le brief contient des
 * données personnelles (SIRET, adresse, téléphone) : son chemin est donc dérivé
 * de `BRIEF_BLOB_PATH`, un secret qui ne quitte jamais le serveur et n'apparaît
 * dans aucun lien remis à la cliente. Les clés qui circulent (écriture, suivi)
 * sont distinctes et ne permettent pas de reconstituer l'URL.
 */

/**
 * Chaque enregistrement crée un fichier horodaté, aucun n'est jamais réécrit.
 *
 * Réécrire un chemin fixe ne fonctionne pas ici : le CDN de Vercel Blob impose
 * `max-age=60` (le minimum autorisé) et ignore les paramètres de requête, donc
 * une URL déjà lue continue de servir l'ancien contenu pendant une minute —
 * mesuré, pas supposé. Une URL neuve à chaque écriture n'a, elle, aucun cache
 * à contourner. Les versions précédentes sont supprimées juste après.
 */
function prefixeBlob(): string | null {
  // `trim` pour la même raison que dans `cleValide` : un retour chariot résiduel
  // se retrouverait dans le chemin du fichier et le rendrait introuvable.
  const secret = process.env.BRIEF_BLOB_PATH?.trim();
  if (!secret) return null;
  return `brief/${secret}/`;
}

/** Nombre de versions conservées, pour ne pas laisser le magasin gonfler. */
const VERSIONS_GARDEES = 3;

export function stockageConfigure(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN && prefixeBlob());
}

/**
 * Compare deux secrets sans court-circuit sur la première différence.
 *
 * Une comparaison `===` renvoie d'autant plus vite que le préfixe est faux, ce
 * qui permet de deviner la clé caractère par caractère.
 */
export function cleValide(fournie: string | null, attendue?: string): boolean {
  // Les valeurs sont systématiquement nettoyées : une variable d'environnement
  // saisie depuis un terminal Windows arrive avec un `\r\n` final, et un copier-
  // coller depuis le dashboard traîne souvent une espace. Sans ça, la clé est
  // rejetée sans le moindre message, ce qui est très long à diagnostiquer.
  const a = attendue?.trim();
  const f = fournie?.trim();
  if (!a || !f) return false;
  if (f.length !== a.length) return false;
  let ecart = 0;
  for (let i = 0; i < f.length; i += 1) {
    ecart |= f.charCodeAt(i) ^ a.charCodeAt(i);
  }
  return ecart === 0;
}

export async function enregistrerBrouillon(
  contenu: ContenuBrief,
): Promise<number> {
  const prefixe = prefixeBlob();
  if (!prefixe) throw new Error("BRIEF_BLOB_PATH manquant");

  const enregistreLe = Date.now();
  await put(
    `${prefixe}${enregistreLe}.json`,
    JSON.stringify({ ...contenu, enregistreLe }),
    {
      access: "public",
      // Le nom porte déjà l'horodatage : pas de suffixe aléatoire, sinon on ne
      // saurait plus reconstituer l'URL, et pas d'écrasement possible.
      addRandomSuffix: false,
      contentType: "application/json",
    },
  );

  void purger(prefixe);
  return enregistreLe;
}

/** Supprime les versions les plus anciennes, sans bloquer l'enregistrement. */
async function purger(prefixe: string): Promise<void> {
  try {
    const { blobs } = await list({ prefix: prefixe });
    const obsoletes = blobs
      .sort((a, b) => horodatage(b.pathname) - horodatage(a.pathname))
      .slice(VERSIONS_GARDEES);
    if (obsoletes.length > 0) {
      await del(obsoletes.map((b) => b.url));
    }
  } catch (error) {
    // Le ménage n'est pas critique : une version de trop ne casse rien.
    console.error("[brief] purge des anciennes versions impossible", error);
  }
}

function horodatage(pathname: string): number {
  const nom = pathname.split("/").pop() ?? "";
  return Number.parseInt(nom, 10) || 0;
}

export async function lireBrouillon(): Promise<Brouillon | null> {
  const prefixe = prefixeBlob();
  if (!prefixe) return null;

  // `list` interroge l'API, pas le CDN : le résultat reflète les écritures
  // récentes. On prend le fichier au nom le plus élevé, donc le plus récent.
  const { blobs } = await list({ prefix: prefixe });
  if (blobs.length === 0) return null;

  const dernier = blobs.reduce((a, b) =>
    horodatage(b.pathname) > horodatage(a.pathname) ? b : a,
  );

  const reponse = await fetch(dernier.url, { cache: "no-store" });
  if (!reponse.ok) return null;

  try {
    return (await reponse.json()) as Brouillon;
  } catch {
    return null;
  }
}
