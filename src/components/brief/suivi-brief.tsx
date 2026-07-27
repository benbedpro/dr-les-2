"use client";

import { useEffect, useState } from "react";
import type { Brouillon } from "@/lib/brief-types";

/**
 * Vue de suivi du brief, côté développeur.
 *
 * Interrogation régulière plutôt que temps réel poussé : le brief est écrit au
 * plus une fois par seconde par une seule personne, une connexion permanente
 * (SSE, WebSocket) coûterait plus qu'elle ne rapporterait.
 */

const PERIODE_MS = 5000;

type Etat =
  | { statut: "chargement" }
  | { statut: "ok"; brouillon: Brouillon | null; recuLe: number }
  | { statut: "erreur" };

export function SuiviBrief({ cle }: { cle: string }) {
  const [etat, setEtat] = useState<Etat>({ statut: "chargement" });

  useEffect(() => {
    let annule = false;

    async function rafraichir() {
      try {
        const r = await fetch(`/api/brief?cle=${encodeURIComponent(cle)}`, {
          cache: "no-store",
        });
        if (!r.ok) throw new Error(String(r.status));
        const data = (await r.json()) as { brouillon: Brouillon | null };
        if (!annule) {
          setEtat({
            statut: "ok",
            brouillon: data.brouillon,
            recuLe: Date.now(),
          });
        }
      } catch {
        if (!annule) setEtat({ statut: "erreur" });
      }
    }

    void rafraichir();
    const minuteur = setInterval(() => void rafraichir(), PERIODE_MS);

    return () => {
      annule = true;
      clearInterval(minuteur);
    };
  }, [cle]);

  if (etat.statut === "chargement") {
    return <p className="text-sm text-ink-soft">Chargement…</p>;
  }

  if (etat.statut === "erreur") {
    return (
      <p className="text-sm text-clay">
        Lecture impossible. La page réessaie toutes les {PERIODE_MS / 1000}{" "}
        secondes.
      </p>
    );
  }

  const { brouillon } = etat;

  if (!brouillon) {
    return (
      <div className="rounded-card border border-sand bg-shell p-6">
        <p className="text-sm text-ink">
          Aucune saisie pour le moment. Dès qu&apos;elle écrit quelque chose,
          ça apparaît ici automatiquement.
        </p>
      </div>
    );
  }

  const produitsRemplis = brouillon.produits.filter(
    (p) => p.nom.trim() || p.prix.trim() || p.description.trim(),
  );
  const avisRemplis = brouillon.avis.filter(
    (a) => a.prenom.trim() || a.message.trim(),
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3 rounded-card border border-sage bg-shell px-5 py-4">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-clay opacity-60" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-clay" />
        </span>
        <p className="text-sm text-ink">
          Dernière écriture de sa part :{" "}
          <strong>{ilYA(brouillon.enregistreLe)}</strong>
        </p>
        <span className="text-xs text-ink-soft">
          (page actualisée toutes les {PERIODE_MS / 1000} s)
        </span>
      </div>

      <section>
        <h2 className="font-display text-xl text-ink">
          Produits ({produitsRemplis.length})
        </h2>
        <div className="mt-4 space-y-4">
          {produitsRemplis.length === 0 && (
            <p className="text-sm text-ink-soft">Rien de saisi.</p>
          )}
          {produitsRemplis.map((p) => (
            <article
              key={p.id}
              className="rounded-card border border-sand bg-cream p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium text-ink">
                  {p.nom || "(sans nom)"}
                </h3>
                <span className="text-sm text-clay">
                  {p.prix ? `${p.prix} €` : "prix non saisi"}
                </span>
              </div>
              <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft">
                {p.categorie}
                {p.stock ? ` · stock : ${p.stock}` : ""}
              </p>
              {p.description && (
                <p className="mt-3 whitespace-pre-wrap text-sm text-ink-soft">
                  {p.description}
                </p>
              )}
              {p.variantes && (
                <p className="mt-2 text-sm text-ink-soft">
                  <span className="text-ink">Variantes :</span> {p.variantes}
                </p>
              )}
              {p.photos.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.photos
                    .filter((ph) => ph.url)
                    .map((ph) => (
                      <a
                        key={ph.id}
                        href={ph.url}
                        target="_blank"
                        rel="noreferrer"
                        className="block"
                      >
                        {/* Photos hébergées sur Blob, hors config next/image :
                            une balise native évite d'ajouter un domaine distant
                            à la configuration pour une page interne. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={ph.url}
                          alt={ph.nom}
                          className="h-20 w-20 rounded-lg border border-sand object-cover"
                        />
                      </a>
                    ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl text-ink">Infos légales</h2>
        <dl className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          <Ligne label="Raison sociale" valeur={brouillon.legal.raisonSociale} />
          <Ligne label="SIRET" valeur={brouillon.legal.siret} />
          <Ligne label="Adresse" valeur={brouillon.legal.adresse} />
          <Ligne label="E-mail" valeur={brouillon.legal.email} />
          <Ligne label="Téléphone" valeur={brouillon.legal.telephone} />
          <Ligne label="Mode d'envoi" valeur={brouillon.legal.envoi} />
          <Ligne label="Frais de port" valeur={brouillon.legal.fraisPort} />
          <Ligne label="Délai" valeur={brouillon.legal.delai} />
          <Ligne label="Retours" valeur={brouillon.legal.retours} />
        </dl>
      </section>

      <section>
        <h2 className="font-display text-xl text-ink">
          Avis ({avisRemplis.length})
        </h2>
        <div className="mt-4 space-y-3">
          {avisRemplis.length === 0 && (
            <p className="text-sm text-ink-soft">Rien de saisi.</p>
          )}
          {avisRemplis.map((a, i) => (
            <blockquote
              key={i}
              className="rounded-card border border-sand bg-cream p-4 text-sm"
            >
              <p className="text-ink-soft">{a.message}</p>
              <footer className="mt-2 text-xs text-clay">
                — {a.prenom || "(anonyme)"}
              </footer>
            </blockquote>
          ))}
          {brouillon.avisLibre && (
            <div className="rounded-card border border-sand bg-cream p-4">
              <p className="text-xs uppercase tracking-wide text-ink-soft">
                Autres avis
              </p>
              <p className="mt-1 whitespace-pre-wrap text-sm text-ink-soft">
                {brouillon.avisLibre}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function Ligne({ label, valeur }: { label: string; valeur: string }) {
  return (
    <div className="flex gap-2 border-b border-sand/60 py-1.5">
      <dt className="min-w-32 text-sm text-ink-soft">{label}</dt>
      <dd
        className={
          valeur ? "text-sm text-ink" : "text-sm italic text-ink-soft/60"
        }
      >
        {valeur || "à compléter"}
      </dd>
    </div>
  );
}

function ilYA(ts: number): string {
  const secondes = Math.max(0, Math.round((Date.now() - ts) / 1000));
  if (secondes < 60) return `il y a ${secondes} s`;
  const minutes = Math.round(secondes / 60);
  if (minutes < 60) return `il y a ${minutes} min`;
  const heures = Math.round(minutes / 60);
  if (heures < 24) return `il y a ${heures} h`;
  return new Date(ts).toLocaleString("fr-FR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}
