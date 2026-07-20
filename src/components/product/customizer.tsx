"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/cart-context";
import { Button } from "@/components/ui/button";
import type { PersoField, Product } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

/**
 * Formulaire de personnalisation.
 *
 * Rien n'est codé en dur : les champs proviennent du metafield du produit,
 * donc la cliente peut ajouter une option depuis l'admin Shopify sans qu'on
 * redéploie le site.
 */
export function Customizer({ product }: { product: Product }) {
  const { addLine } = useCart();
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [uploading, setUploading] = useState<string | null>(null);

  const setValue = (key: string, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    // On efface l'erreur dès que le client corrige, plutôt que d'attendre
    // une nouvelle soumission.
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const validate = (): boolean => {
    const found: Record<string, string> = {};

    for (const field of product.persoFields) {
      const value = values[field.key]?.trim() ?? "";

      if (field.required && !value) {
        found[field.key] = "Ce choix est nécessaire pour lancer la fabrication.";
        continue;
      }

      if (
        (field.type === "text" || field.type === "textarea") &&
        field.maxLength &&
        value.length > field.maxLength
      ) {
        found[field.key] = `${field.maxLength} caractères maximum.`;
      }
    }

    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) {
      // Amène le client au premier champ fautif plutôt que de le laisser
      // chercher pourquoi rien ne se passe.
      const firstError = document.querySelector<HTMLElement>("[data-field-error]");
      firstError?.scrollIntoView({ block: "center", behavior: "smooth" });
      firstError?.focus();
      return;
    }

    addLine({
      productId: product.id,
      handle: product.handle,
      title: product.title,
      priceCents: product.priceCents,
      image: product.images[0],
      quantity,
      variantId: product.variantId,
      customizations: Object.fromEntries(
        Object.entries(values).filter(([, value]) => value.trim()),
      ),
    });
  };

  if (!product.available) {
    return (
      <div className="rounded-card border border-sand bg-shell p-6">
        <p className="text-sm text-ink">
          Cette création est momentanément épuisée.
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          Écrivez-nous pour connaître la date de retour en boutique.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      {product.persoFields.map((field) => (
        <Field
          key={field.key}
          field={field}
          value={values[field.key] ?? ""}
          error={errors[field.key]}
          uploading={uploading === field.key}
          onChange={(value) => setValue(field.key, value)}
          onUploadStart={() => setUploading(field.key)}
          onUploadEnd={() => setUploading(null)}
          onUploadError={(message) =>
            setErrors((current) => ({ ...current, [field.key]: message }))
          }
        />
      ))}

      <div className="flex items-center gap-4 border-t border-sand pt-6">
        <div className="flex items-center rounded-pill border border-sand">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3.5 py-2.5 text-ink-soft transition-colors hover:text-clay"
            aria-label="Diminuer la quantité"
          >
            −
          </button>
          <span className="min-w-8 text-center text-sm" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            className="px-3.5 py-2.5 text-ink-soft transition-colors hover:text-clay"
            aria-label="Augmenter la quantité"
          >
            +
          </button>
        </div>

        <Button
          type="submit"
          size="lg"
          className="flex-1"
          disabled={uploading !== null}
        >
          {uploading
            ? "Envoi de la photo…"
            : `Ajouter au panier — ${formatPrice(product.priceCents * quantity)}`}
        </Button>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Rendu d'un champ selon son type                                     */
/* ------------------------------------------------------------------ */

type FieldProps = {
  field: PersoField;
  value: string;
  error?: string;
  uploading: boolean;
  onChange: (value: string) => void;
  onUploadStart: () => void;
  onUploadEnd: () => void;
  onUploadError: (message: string) => void;
};

function Field(props: FieldProps) {
  const { field, error } = props;
  const errorId = error ? `${field.key}-erreur` : undefined;

  return (
    <fieldset className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-3">
        <legend className="text-sm font-medium text-ink">
          {field.label}
          {field.required && (
            <span className="ml-1 text-clay" aria-hidden="true">
              *
            </span>
          )}
        </legend>
        <CharacterCount field={field} value={props.value} />
      </div>

      {field.help && <p className="text-xs text-ink-soft">{field.help}</p>}

      <FieldControl {...props} errorId={errorId} />

      {error && (
        <p id={errorId} role="alert" className="text-xs text-clay-dark">
          {error}
        </p>
      )}
    </fieldset>
  );
}

function CharacterCount({ field, value }: { field: PersoField; value: string }) {
  if (field.type !== "text" && field.type !== "textarea") return null;
  if (!field.maxLength) return null;

  const remaining = field.maxLength - value.length;
  return (
    <span
      className={cn(
        "text-xs tabular-nums",
        remaining < 0 ? "text-clay-dark" : "text-ink-soft",
      )}
    >
      {value.length}/{field.maxLength}
    </span>
  );
}

function FieldControl({
  field,
  value,
  error,
  errorId,
  uploading,
  onChange,
  onUploadStart,
  onUploadEnd,
  onUploadError,
}: FieldProps & { errorId?: string }) {
  const inputClass = cn(
    "w-full rounded-xl border bg-cream px-4 py-3 text-sm text-ink transition-colors placeholder:text-ink-soft/60",
    error ? "border-clay" : "border-sand focus:border-clay",
  );

  switch (field.type) {
    case "text":
      return (
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          data-field-error={error ? "" : undefined}
          className={inputClass}
        />
      );

    case "textarea":
      return (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.placeholder}
          maxLength={field.maxLength}
          rows={3}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          data-field-error={error ? "" : undefined}
          className={cn(inputClass, "resize-y")}
        />
      );

    case "select":
      return (
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
          data-field-error={error ? "" : undefined}
          className={inputClass}
        >
          <option value="">Choisir…</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );

    case "color":
      return (
        <div
          role="radiogroup"
          aria-label={field.label}
          aria-describedby={errorId}
          className="flex flex-wrap gap-2.5"
        >
          {field.options.map((option, index) => {
            const selected = value === option.name;
            return (
              <button
                key={option.name}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onChange(option.name)}
                data-field-error={error && index === 0 ? "" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-pill border py-1.5 pl-1.5 pr-3.5 text-xs transition-colors",
                  selected
                    ? "border-clay bg-cream text-ink"
                    : "border-sand bg-cream text-ink-soft hover:border-clay",
                )}
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: option.hex }}
                  className="h-6 w-6 rounded-full border border-ink/10"
                />
                {option.name}
              </button>
            );
          })}
        </div>
      );

    case "file":
      return (
        <FileField
          value={value}
          error={error}
          errorId={errorId}
          uploading={uploading}
          onChange={onChange}
          onUploadStart={onUploadStart}
          onUploadEnd={onUploadEnd}
          onUploadError={onUploadError}
        />
      );
  }
}

function FileField({
  value,
  error,
  errorId,
  uploading,
  onChange,
  onUploadStart,
  onUploadEnd,
  onUploadError,
}: {
  value: string;
  error?: string;
  errorId?: string;
  uploading: boolean;
  onChange: (value: string) => void;
  onUploadStart: () => void;
  onUploadEnd: () => void;
  onUploadError: (message: string) => void;
}) {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    onUploadStart();

    try {
      const body = new FormData();
      body.append("file", file);

      const response = await fetch("/api/upload", { method: "POST", body });
      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !data.url) {
        onUploadError(data.error ?? "L'envoi a échoué.");
        setFileName(null);
        return;
      }

      onChange(data.url);
    } catch {
      onUploadError("L'envoi a échoué. Vérifiez votre connexion.");
      setFileName(null);
    } finally {
      onUploadEnd();
    }
  };

  if (value) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-sage bg-cream px-4 py-3">
        <span className="truncate text-sm text-ink">
          ✓ {fileName ?? "Photo envoyée"}
        </span>
        <button
          type="button"
          onClick={() => {
            onChange("");
            setFileName(null);
          }}
          className="shrink-0 text-xs text-ink-soft underline underline-offset-4 hover:text-clay"
        >
          Changer
        </button>
      </div>
    );
  }

  return (
    <label
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed px-4 py-7 text-center transition-colors",
        error ? "border-clay" : "border-sand hover:border-clay",
      )}
      data-field-error={error ? "" : undefined}
    >
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
        onChange={handleChange}
        disabled={uploading}
        aria-describedby={errorId}
        className="sr-only"
      />
      <span className="text-sm text-ink">
        {uploading ? "Envoi en cours…" : "Choisir une photo"}
      </span>
      <span className="text-xs text-ink-soft">JPG ou PNG, 10 Mo maximum</span>
    </label>
  );
}
