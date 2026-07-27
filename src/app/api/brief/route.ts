import { NextResponse } from "next/server";
import {
  cleValide,
  enregistrerBrouillon,
  lireBrouillon,
  stockageConfigure,
} from "@/lib/brief-store";
import { normaliserContenu } from "@/lib/brief-types";

/**
 * Enregistrement serveur du brief cliente.
 *
 * POST : la créatrice sauvegarde son brouillon. Autorisé par la clé du lien
 *        qu'on lui a transmis (`?k=`), pour qu'elle n'ait aucun compte à créer.
 * GET  : consultation par le développeur depuis la page de suivi, autorisée par
 *        une clé distincte — savoir écrire ne doit pas donner le droit de lire
 *        les données personnelles déjà saisies.
 */

// Le brief est du texte : quelques dizaines de Ko au plus. Ce plafond évite
// qu'une requête forgée ne remplisse le magasin.
const MAX_OCTETS = 512 * 1024;

function refusStockage() {
  return NextResponse.json(
    { error: "L'enregistrement en ligne n'est pas configuré." },
    { status: 503 },
  );
}

export async function POST(request: Request) {
  if (!stockageConfigure()) return refusStockage();

  const cle = new URL(request.url).searchParams.get("k");
  if (!cleValide(cle, process.env.BRIEF_WRITE_KEY)) {
    return NextResponse.json({ error: "Lien invalide." }, { status: 403 });
  }

  const brut = await request.text();
  if (brut.length > MAX_OCTETS) {
    return NextResponse.json({ error: "Brief trop volumineux." }, { status: 413 });
  }

  let contenu;
  try {
    contenu = normaliserContenu(JSON.parse(brut));
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }
  if (!contenu) {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  try {
    const enregistreLe = await enregistrerBrouillon(contenu);
    return NextResponse.json({ enregistreLe });
  } catch (error) {
    console.error("[brief] échec de l'enregistrement", error);
    return NextResponse.json(
      { error: "L'enregistrement a échoué." },
      { status: 500 },
    );
  }
}

export async function GET(request: Request) {
  if (!stockageConfigure()) return refusStockage();

  const params = new URL(request.url).searchParams;

  // Deux entrées : la page de suivi (`cle`), et la créatrice elle-même (`k`),
  // qui doit pouvoir récupérer sa saisie en changeant d'appareil. Lui accorder
  // la lecture n'ouvre rien : c'est elle qui a écrit ces données, et sa clé lui
  // permet déjà de les écraser.
  const autorise =
    cleValide(params.get("cle"), process.env.BRIEF_ADMIN_KEY) ||
    cleValide(params.get("k"), process.env.BRIEF_WRITE_KEY);

  if (!autorise) {
    // 404 plutôt que 403 : rien ne confirme l'existence d'un brief à qui tâtonne.
    return NextResponse.json({ error: "Introuvable." }, { status: 404 });
  }

  try {
    const brouillon = await lireBrouillon();
    return NextResponse.json(
      { brouillon },
      { headers: { "cache-control": "no-store" } },
    );
  } catch (error) {
    console.error("[brief] échec de la lecture", error);
    return NextResponse.json({ error: "Lecture impossible." }, { status: 500 });
  }
}
