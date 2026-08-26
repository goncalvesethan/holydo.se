"use client";

import { useEffect, useRef, useState } from "react";
import {
  ACCENTS,
  ACCENT_KEYS,
  DEFAULT_FLAVORS,
  makeId,
  RANGES,
  type Accent,
  type Flavor,
  type Range,
} from "../lib/flavors";

type Props = {
  flavors: Flavor[];
  onChange: (flavors: Flavor[]) => void;
  onClose: () => void;
};

type Draft = {
  name: string;
  range: Range;
  accent: Accent;
  servings: number;
};

const EMPTY_DRAFT: Draft = {
  name: "",
  range: "Energy",
  accent: "yellow",
  servings: 1,
};

export default function StockManager({ flavors, onChange, onClose }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [adding, setAdding] = useState(false);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const startEdit = (flavor: Flavor) => {
    setAdding(false);
    setConfirmingId(null);
    setEditingId(flavor.id);
    setDraft({
      name: flavor.name,
      range: flavor.range,
      accent: flavor.accent,
      servings: flavor.servings,
    });
  };

  const startAdd = () => {
    setEditingId(null);
    setConfirmingId(null);
    setDraft(EMPTY_DRAFT);
    setAdding(true);
  };

  const cancelForm = () => {
    setAdding(false);
    setEditingId(null);
    setDraft(EMPTY_DRAFT);
  };

  const submitForm = () => {
    const name = draft.name.trim();
    if (!name) return;
    const servings = Math.max(0, Math.round(draft.servings) || 0);
    if (editingId) {
      onChange(
        flavors.map((f) =>
          f.id === editingId
            ? { ...f, name, range: draft.range, accent: draft.accent, servings }
            : f,
        ),
      );
    } else {
      onChange([
        ...flavors,
        { id: makeId(name), name, range: draft.range, accent: draft.accent, servings },
      ]);
    }
    cancelForm();
  };

  const bump = (id: string, delta: number) => {
    onChange(
      flavors.map((f) =>
        f.id === id ? { ...f, servings: Math.max(0, f.servings + delta) } : f,
      ),
    );
  };

  const remove = (id: string) => {
    onChange(flavors.filter((f) => f.id !== id));
    setConfirmingId(null);
    if (editingId === id) cancelForm();
  };

  const form = (
    <div className="holy-card bg-white p-4">
      <p className="holy-display holy-slant mb-3 text-lg">
        {editingId ? "Modifier le parfum" : "Nouveau parfum"}
      </p>
      <div className="flex flex-col gap-3">
        <label className="flex flex-col gap-1 text-xs">
          <span className="holy-display">Nom</span>
          <input
            autoFocus
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === "Enter") submitForm();
            }}
            placeholder="Raspberry Raptor"
            className="rounded-xl border-[3px] border-holy-black px-3 py-2 text-base outline-none focus:bg-holy-yellow/30"
          />
        </label>

        <div className="flex flex-wrap gap-3">
          <label className="flex flex-1 flex-col gap-1 text-xs">
            <span className="holy-display">Gamme</span>
            <select
              value={draft.range}
              onChange={(e) =>
                setDraft({ ...draft, range: e.target.value as Range })
              }
              className="rounded-xl border-[3px] border-holy-black bg-white px-3 py-2 text-base outline-none"
            >
              {RANGES.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </label>

          <label className="flex w-28 flex-col gap-1 text-xs">
            <span className="holy-display">Doses</span>
            <input
              type="number"
              min={0}
              value={draft.servings}
              onChange={(e) =>
                setDraft({ ...draft, servings: Number(e.target.value) })
              }
              className="rounded-xl border-[3px] border-holy-black px-3 py-2 text-base outline-none"
            />
          </label>
        </div>

        <div className="flex flex-col gap-1 text-xs">
          <span className="holy-display">Couleur</span>
          <div className="flex flex-wrap gap-2">
            {ACCENT_KEYS.map((accent) => (
              <button
                key={accent}
                type="button"
                aria-label={accent}
                aria-pressed={draft.accent === accent}
                onClick={() => setDraft({ ...draft, accent })}
                style={{ background: ACCENTS[accent] }}
                className={`h-9 w-9 rounded-full border-[3px] border-holy-black ${
                  draft.accent === accent ? "ring-4 ring-holy-black/30" : ""
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-1 flex gap-3">
          <button
            type="button"
            onClick={submitForm}
            disabled={!draft.name.trim()}
            className="holy-btn holy-display bg-holy-yellow px-5 py-2.5"
          >
            {editingId ? "Enregistrer" : "Ajouter"}
          </button>
          <button
            type="button"
            onClick={cancelForm}
            className="holy-btn holy-display bg-white px-5 py-2.5"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-holy-black/60 p-0 sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Gérer mes parfums"
        tabIndex={-1}
        className="holy-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-b-none bg-holy-cream outline-none sm:rounded-b-[1.25rem]"
      >
        <div className="flex items-center justify-between gap-3 border-b-[3px] border-holy-black bg-holy-yellow px-5 py-4">
          <h2 className="holy-display holy-slant text-2xl">Mes parfums</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="holy-btn holy-display bg-white px-4 py-1.5"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto px-5 py-5">
          {adding || editingId ? form : null}

          {!adding && !editingId ? (
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={startAdd}
                className="holy-btn holy-display bg-holy-yellow px-5 py-2.5"
              >
                + Ajouter un parfum
              </button>
              {flavors.length === 0 ? (
                <button
                  type="button"
                  onClick={() => onChange(DEFAULT_FLAVORS)}
                  className="holy-btn holy-display bg-white px-5 py-2.5"
                >
                  Charger le catalogue HOLY
                </button>
              ) : null}
            </div>
          ) : null}

          <ul className="flex flex-col gap-3">
            {flavors.map((flavor) => (
              <li
                key={flavor.id}
                className="holy-card flex flex-wrap items-center gap-3 p-3"
                style={{ background: ACCENTS[flavor.accent] }}
              >
                <div className="min-w-0 flex-1">
                  <p className="holy-display truncate text-lg leading-tight">
                    {flavor.name}
                  </p>
                  <p className="text-xs opacity-70">{flavor.range}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Retirer une dose de ${flavor.name}`}
                    onClick={() => bump(flavor.id, -1)}
                    disabled={flavor.servings === 0}
                    className="holy-btn holy-display h-9 w-9 bg-white"
                  >
                    −
                  </button>
                  <span className="holy-display w-10 text-center text-lg">
                    {flavor.servings}
                  </span>
                  <button
                    type="button"
                    aria-label={`Ajouter une dose de ${flavor.name}`}
                    onClick={() => bump(flavor.id, 1)}
                    className="holy-btn holy-display h-9 w-9 bg-white"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(flavor)}
                    className="holy-btn holy-display bg-white px-3 py-1.5 text-sm"
                  >
                    Éditer
                  </button>
                  {confirmingId === flavor.id ? (
                    <button
                      type="button"
                      onClick={() => remove(flavor.id)}
                      className="holy-btn holy-display bg-holy-black px-3 py-1.5 text-sm text-holy-yellow"
                    >
                      Confirmer
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmingId(flavor.id)}
                      className="holy-btn holy-display bg-white px-3 py-1.5 text-sm"
                    >
                      Suppr.
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {flavors.length === 0 ? (
            <p className="holy-display py-6 text-center text-sm text-holy-grey">
              Aucun parfum enregistré.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
