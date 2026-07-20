import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/lib/types";

/**
 * Affiche une image produit.
 *
 * Les placeholders temporaires sont des SVG : l'optimiseur d'images de Next.js
 * refuse de les traiter sans activer `dangerouslyAllowSVG`, un réglage global
 * qu'on évite puisque les clients pourront un jour envoyer leurs propres
 * fichiers. On les sert donc tels quels, ce qui est de toute façon optimal
 * pour un SVG.
 */
export function Media({
  image,
  sizes,
  priority,
  className,
  fill = true,
}: {
  image: ProductImage;
  sizes: string;
  priority?: boolean;
  className?: string;
  fill?: boolean;
}) {
  const isVector = image.url.endsWith(".svg");

  if (!fill) {
    return (
      <Image
        src={image.url}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        unoptimized={isVector}
        className={className}
      />
    );
  }

  return (
    <Image
      src={image.url}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={isVector}
      className={cn("object-cover", className)}
    />
  );
}
