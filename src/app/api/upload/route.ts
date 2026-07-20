import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

/**
 * Réception des photos envoyées par les clients pour la personnalisation.
 *
 * Le fichier part sur Vercel Blob et seule l'URL est conservée : elle est
 * ensuite jointe à la ligne de commande Shopify, où la cliente peut la
 * consulter d'un clic.
 */

const MAX_BYTES = 10 * 1024 * 1024; // 10 Mo

/**
 * Liste blanche stricte. Le SVG est volontairement exclu : c'est un format
 * exécutable, un fichier envoyé par un inconnu puis servi depuis notre domaine
 * ouvrirait une faille XSS.
 */
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/heif": "heif",
};

export async function POST(request: Request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      {
        error:
          "L'envoi de photos n'est pas encore actif. Vous pourrez nous transmettre votre image par message après la commande.",
      },
      { status: 503 },
    );
  }

  let file: File | null = null;

  try {
    const formData = await request.formData();
    const value = formData.get("file");
    if (value instanceof File) file = value;
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  if (!file) {
    return NextResponse.json({ error: "Aucun fichier reçu." }, { status: 400 });
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Fichier trop lourd : 10 Mo maximum." },
      { status: 413 },
    );
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Format non accepté. Envoyez une photo au format JPG ou PNG." },
      { status: 415 },
    );
  }

  try {
    // `addRandomSuffix` évite qu'un client écrase la photo d'un autre, et
    // l'extension est déduite du type MIME plutôt que du nom d'origine.
    const blob = await put(
      `personnalisation/photo.${EXTENSIONS[file.type]}`,
      file,
      {
        access: "public",
        addRandomSuffix: true,
        contentType: file.type,
      },
    );

    return NextResponse.json({ url: blob.url });
  } catch (error) {
    console.error("[upload] échec de l'envoi vers Vercel Blob", error);
    return NextResponse.json(
      { error: "L'envoi a échoué. Merci de réessayer." },
      { status: 500 },
    );
  }
}
