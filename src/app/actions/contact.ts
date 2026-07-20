"use server";

import { site } from "@/lib/site";

/**
 * Envoi des demandes de contact et de devis sur mesure.
 *
 * L'envoi passe par Resend, appelé directement en HTTP pour éviter une
 * dépendance supplémentaire. Tant que la clé n'est pas configurée, le
 * formulaire le dit clairement au visiteur et lui donne l'adresse e-mail :
 * mieux vaut un message honnête qu'un formulaire qui fait semblant.
 */

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  /** Erreurs par champ, pour un affichage au bon endroit. */
  fieldErrors?: Record<string, string>;
};

const MAX_LENGTHS = {
  nom: 80,
  email: 120,
  telephone: 30,
  sujet: 120,
  message: 3000,
} as const;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export async function sendContactMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Champ piège, invisible pour un humain : s'il est rempli, c'est un robot.
  if (formData.get("site_web")) {
    return { status: "success", message: "Merci, votre message est bien parti." };
  }

  const nom = String(formData.get("nom") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const telephone = String(formData.get("telephone") ?? "").trim();
  const sujet = String(formData.get("sujet") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: Record<string, string> = {};

  if (!nom) fieldErrors.nom = "Merci d'indiquer votre nom.";
  else if (nom.length > MAX_LENGTHS.nom) fieldErrors.nom = "Nom trop long.";

  if (!email) fieldErrors.email = "Merci d'indiquer votre e-mail.";
  else if (!isValidEmail(email))
    fieldErrors.email = "Cette adresse e-mail semble incorrecte.";

  if (!message) fieldErrors.message = "Merci de décrire votre demande.";
  else if (message.length > MAX_LENGTHS.message)
    fieldErrors.message = "Message trop long (3000 caractères maximum).";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Merci de corriger les points signalés.",
      fieldErrors,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    return {
      status: "error",
      message: `Le formulaire n'est pas encore actif. En attendant, écrivez directement à ${site.email}.`,
    };
  }

  const corps = [
    `Nom : ${nom}`,
    `E-mail : ${email}`,
    telephone ? `Téléphone : ${telephone}` : null,
    sujet ? `Sujet : ${sujet}` : null,
    "",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: site.email,
        // Permet de répondre au client d'un simple « Répondre ».
        reply_to: email,
        subject: sujet ? `[Site] ${sujet}` : `[Site] Message de ${nom}`,
        text: corps,
      }),
    });

    if (!response.ok) {
      console.error("[contact] Resend a répondu", response.status);
      return {
        status: "error",
        message: `L'envoi a échoué. Écrivez-nous directement à ${site.email}.`,
      };
    }

    return {
      status: "success",
      message: "Message bien reçu ! Réponse sous 48 heures ouvrées.",
    };
  } catch (error) {
    console.error("[contact] échec de l'envoi", error);
    return {
      status: "error",
      message: `L'envoi a échoué. Écrivez-nous directement à ${site.email}.`,
    };
  }
}
