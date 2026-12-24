"use client";

import { useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "user-font-zoom";
const DEFAULT_ZOOM = 1.1; // 110 %, équivalent à un A+ depuis 100 %

// Le choix vit hors de React : lu une fois dans le navigateur, puis partagé par abonnement.
let storedZoom: number | null = null;
const listeners = new Set<() => void>();

function readZoom(): number {
  if (storedZoom === null) {
    storedZoom = DEFAULT_ZOOM;
    try {
      const saved = parseFloat(localStorage.getItem(STORAGE_KEY) ?? "");
      if (Number.isFinite(saved)) storedZoom = saved;
    } catch {
      // Stockage bloqué par le navigateur : on garde la taille par défaut.
    }
  }
  return storedZoom;
}

function saveZoom(zoom: number): void {
  storedZoom = zoom;
  try {
    localStorage.setItem(STORAGE_KEY, zoom.toString());
  } catch {
    // Stockage bloqué : le choix vaut pour cette page seulement.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void): () => void {
  listeners.add(notify);
  return () => listeners.delete(notify);
}

export default function AccessibilityControls() {
  // null côté serveur : rien n'est affiché avant l'hydratation.
  const currentZoom = useSyncExternalStore<number | null>(subscribe, readZoom, () => null);

  useEffect(() => {
    // On touche à l'élément racine <html> pour que les 'rem' de Tailwind s'adaptent
    if (currentZoom !== null) document.documentElement.style.fontSize = `${100 * currentZoom}%`;
  }, [currentZoom]);

  if (currentZoom === null) return null;

  const increaseText = () => {
    if (currentZoom < 1.3) { // Max 130%
      // On utilise toFixed pour éviter les problèmes de virgule flottante (0.1 + 0.2 != 0.3)
      const newVal = parseFloat((currentZoom + 0.1).toFixed(1));
      saveZoom(newVal);
    }
  };

  const decreaseText = () => {
    if (currentZoom > 0.9) { // Min 90%
      const newVal = parseFloat((currentZoom - 0.1).toFixed(1));
      saveZoom(newVal);
    }
  };

  const resetText = () => {
    saveZoom(DEFAULT_ZOOM);
  };

  return (
    <div className="flex items-center gap-1 sm:gap-2" id="accessibility-controls">
      <span className="hidden sm:inline mr-2">Taille du texte</span>
      <button
        onClick={decreaseText}
        className="hover:text-white font-bold min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded transition-colors"
        aria-label="A- : diminuer la taille du texte"
        title="Réduire le texte"
      >
        A-
      </button>
      <button
        onClick={resetText}
        className="hover:text-white font-bold min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded transition-colors"
        aria-label="A : taille du texte par défaut"
        title="Taille par défaut"
      >
        A
      </button>
      <button
        onClick={increaseText}
        className="hover:text-white font-bold min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded transition-colors"
        aria-label="A+ : augmenter la taille du texte"
        title="Agrandir le texte"
      >
        A+
      </button>
    </div>
  );
}
