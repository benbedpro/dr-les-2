"use client";

import { useState } from "react";
import { Media } from "@/components/ui/media";
import type { ProductImage } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-card bg-shell">
        <Media
          image={current}
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
        />
      </div>

      {images.length > 1 && (
        <div className="flex gap-3" role="tablist" aria-label="Visuels du produit">
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Visuel ${index + 1}`}
              onClick={() => setActive(index)}
              className={cn(
                "relative aspect-square w-20 overflow-hidden rounded-xl border-2 transition-colors",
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
