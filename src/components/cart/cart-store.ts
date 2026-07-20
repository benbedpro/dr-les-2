import type { CartLine } from "@/lib/types";

/**
 * Store du panier, volontairement hors de React.
 *
 * Le panier vit dans `localStorage`, une source de données externe : le lire
 * dans un `useEffect` puis appeler `setState` provoquerait un rendu en
 * cascade et un risque de décalage entre le HTML du serveur et celui du
 * navigateur. `useSyncExternalStore` est fait exactement pour ce cas — le
 * serveur rend un panier vide, le navigateur le remplit après hydratation.
 */

const STORAGE_KEY = "dda-panier-v1";

/** Référence stable : `useSyncExternalStore` compare les snapshots par identité. */
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function load() {
  loaded = true;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return;

    const parsed: unknown = JSON.parse(stored);
    if (Array.isArray(parsed)) {
      lines = parsed as CartLine[];
      emit();
    }
  } catch {
    // Panier corrompu ou stockage indisponible : on repart d'un panier vide
    // plutôt que d'empêcher la navigation.
  }
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Stockage saturé ou navigation privée : le panier reste valable pour
    // la session en cours.
  }
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  // Première lecture au premier abonnement, donc toujours côté navigateur.
  if (!loaded) load();
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): CartLine[] {
  return lines;
}

export function getServerSnapshot(): CartLine[] {
  return EMPTY;
}

function setLines(next: CartLine[]) {
  lines = next;
  persist();
  emit();
}

/**
 * Deux fois le même produit avec des personnalisations différentes doivent
 * former deux lignes distinctes : la clé intègre donc les options choisies.
 */
function lineKey(productId: string, customizations: Record<string, string>) {
  const options = Object.keys(customizations)
    .sort()
    .map((key) => `${key}=${customizations[key]}`)
    .join("|");
  return `${productId}::${options}`;
}

export function addLine(line: Omit<CartLine, "lineId">) {
  const lineId = lineKey(line.productId, line.customizations);
  const existing = lines.find((l) => l.lineId === lineId);

  setLines(
    existing
      ? lines.map((l) =>
          l.lineId === lineId ? { ...l, quantity: l.quantity + line.quantity } : l,
        )
      : [...lines, { ...line, lineId }],
  );
}

export function removeLine(lineId: string) {
  setLines(lines.filter((l) => l.lineId !== lineId));
}

export function setQuantity(lineId: string, quantity: number) {
  if (quantity < 1) {
    removeLine(lineId);
    return;
  }
  setLines(lines.map((l) => (l.lineId === lineId ? { ...l, quantity } : l)));
}

export function clear() {
  setLines(EMPTY);
}
