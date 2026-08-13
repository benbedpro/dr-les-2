"use client";

import Image from "next/image";
import { useState } from "react";
import { Media } from "@/components/ui/media";
import type { ProductImage } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Galerie de la fiche produit.
 *
 * Les photos viennent du téléphone de la créatrice : les formats vont du
 * bandeau très large à la bande très étroite, selon qu'elle photographie une
 * série posée ou un stylo dans la longueur. Le visuel principal est donc
 * affiché en entier (`object-contain`) sur un fond neutre, plutôt que recadré
 * en carré — un critérium au ratio 1:5 n'aurait sinon montré que son milieu.
 */
export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  if (!current) return null;

  return (
    <div className="space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-card bg-shell">
        <Image
          src={current.url}
          alt={current.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          className="object-contain"
        />
      </div>

      {images.length > 1 && (
        <div
          className="grid grid-cols-5 gap-2 sm:grid-cols-6"
          role="tablist"
          aria-label="Visuels du produit"
        >
          {images.map((image, index) => (
            <button
              key={image.url}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Visuel ${index + 1} sur ${images.length}`}
              onClick={() => setActive(index)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-xl border-2 transition-colors",
                index === active
                  ? "border-clay"
                  : "border-transparent hover:border-sand",
              )}
            >
              <Media image={image} sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
