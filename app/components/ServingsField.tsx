"use client";

import { useState } from "react";

type Props = {
  value: number;
  onChange: (servings: number) => void;
  /** Complément de libellé pour les lecteurs d'écran, ex. « de Kola Koala ». */
  label: string;
  /** Validation clavier depuis le champ, quand le parent a un formulaire. */
  onEnter?: () => void;
};

function clean(raw: string): number {
  const parsed = Math.round(Number(raw));
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

export default function ServingsField({
  value,
  onChange,
  label,
  onEnter,
}: Props) {
  const [text, setText] = useState(String(value));
  const [synced, setSynced] = useState(value);

  // Resynchronise la saisie quand la valeur change ailleurs (boutons, reset…).
  if (value !== synced) {
    setSynced(value);
    setText(String(value));
  }

  const step = (delta: number) => onChange(Math.max(0, value + delta));

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label={`Retirer une dose ${label}`}
        onClick={() => step(-1)}
        disabled={value === 0}
        className="holy-btn holy-display flex h-9 w-9 shrink-0 items-center justify-center bg-white p-0 text-2xl leading-none"
      >
        {/* Anton pose ses signes sous le centre de la boîte de ligne : on remonte. */}
        <span className="block -translate-y-[2px]">−</span>
      </button>

      <input
        type="number"
        min={0}
        inputMode="numeric"
        aria-label={`Doses ${label}`}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          if (event.target.value.trim() !== "") onChange(clean(event.target.value));
        }}
        onBlur={() => {
          const next = text.trim() === "" ? 0 : clean(text);
          setText(String(next));
          onChange(next);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" && onEnter) {
            event.preventDefault();
            onEnter();
          }
        }}
        className="w-16 rounded-xl border-[3px] border-holy-black bg-white px-2 py-1.5 text-center text-base outline-none focus:bg-holy-yellow/25 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />

      <button
        type="button"
        aria-label={`Ajouter une dose ${label}`}
        onClick={() => step(1)}
        className="holy-btn holy-display flex h-9 w-9 shrink-0 items-center justify-center bg-white p-0 text-2xl leading-none"
      >
        <span className="block -translate-y-[2px]">+</span>
      </button>
    </div>
  );
}
