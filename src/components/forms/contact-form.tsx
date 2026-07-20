"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { sendContactMessage, type ContactState } from "@/app/actions/contact";
import { cn } from "@/lib/utils";

const initialState: ContactState = { status: "idle" };

export function ContactForm({
  sujets,
  messageLabel = "Votre message",
  messagePlaceholder,
}: {
  /** Liste de sujets proposés ; absente, le champ n'apparaît pas. */
  sujets?: string[];
  messageLabel?: string;
  messagePlaceholder?: string;
}) {
  const [state, formAction] = useActionState(sendContactMessage, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-card border border-sage bg-shell p-8 text-center">
        <p className="font-display text-xl text-ink">Merci !</p>
        <p className="mt-3 text-sm text-ink-soft">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      {/* Piège à robots : masqué visuellement et retiré du parcours clavier. */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label htmlFor="site_web">Ne pas remplir</label>
        <input id="site_web" name="site_web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          name="nom"
          label="Votre nom"
          required
          autoComplete="name"
          error={state.fieldErrors?.nom}
        />
        <TextField
          name="email"
          label="Votre e-mail"
          type="email"
          required
          autoComplete="email"
          error={state.fieldErrors?.email}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          name="telephone"
          label="Téléphone (facultatif)"
          type="tel"
          autoComplete="tel"
        />
        {sujets && (
          <div className="space-y-2">
            <label htmlFor="sujet" className="block text-sm font-medium text-ink">
              Type de projet
            </label>
            <select
              id="sujet"
              name="sujet"
              className="w-full rounded-xl border border-sand bg-cream px-4 py-3 text-sm text-ink focus:border-clay"
            >
              {sujets.map((sujet) => (
                <option key={sujet} value={sujet}>
                  {sujet}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block text-sm font-medium text-ink">
          {messageLabel} <span className="text-clay">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={3000}
          placeholder={messagePlaceholder}
          aria-invalid={Boolean(state.fieldErrors?.message)}
          aria-describedby={
            state.fieldErrors?.message ? "message-erreur" : undefined
          }
          className={cn(
            "w-full resize-y rounded-xl border bg-cream px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60",
            state.fieldErrors?.message
              ? "border-clay"
              : "border-sand focus:border-clay",
          )}
        />
        {state.fieldErrors?.message && (
          <p id="message-erreur" role="alert" className="text-xs text-clay-dark">
            {state.fieldErrors.message}
          </p>
        )}
      </div>

      {state.status === "error" && !state.fieldErrors && (
        <p
          role="alert"
          className="rounded-xl bg-blush/40 px-4 py-3 text-sm text-ink"
        >
          {state.message}
        </p>
      )}

      <SubmitButton />

      <p className="text-xs leading-relaxed text-ink-soft">
        Vos coordonnées servent uniquement à répondre à votre demande. Elles ne
        sont ni revendues ni utilisées à des fins publicitaires.
      </p>
    </form>
  );
}

function TextField({
  name,
  label,
  type = "text",
  required,
  autoComplete,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  error?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-ink">
        {label} {required && <span className="text-clay">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-erreur` : undefined}
        className={cn(
          "w-full rounded-xl border bg-cream px-4 py-3 text-sm text-ink",
          error ? "border-clay" : "border-sand focus:border-clay",
        )}
      />
      {error && (
        <p id={`${name}-erreur`} role="alert" className="text-xs text-clay-dark">
          {error}
        </p>
      )}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-pill bg-clay px-8 py-3.5 text-sm font-medium text-cream shadow-soft transition-all hover:bg-clay-dark hover:shadow-lift disabled:opacity-60"
    >
      {pending ? "Envoi en cours…" : "Envoyer ma demande"}
    </button>
  );
}
