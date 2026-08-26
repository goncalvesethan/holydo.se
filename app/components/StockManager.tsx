"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ACCENTS,
  CATALOG_BY_ID,
  DEFAULT_FLAVORS,
  missingFromStock,
  type CatalogFlavor,
  type Flavor,
} from "../lib/flavors";
import { useLocale } from "../lib/store";
import CatalogPicker from "./CatalogPicker";
import ServingsField from "./ServingsField";

type Props = {
  flavors: Flavor[];
  onChange: (flavors: Flavor[]) => void;
  onClose: () => void;
};

type Draft = {
  /** Identifiant catalogue : garantit qu'on ne stocke que des parfums existants. */
  id: string;
  servings: number;
};

export default function StockManager({ flavors, onChange, onClose }: Props) {
  const [, t] = useLocale();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const addable = useMemo(() => missingFromStock(flavors), [flavors]);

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
    setConfirmingId(null);
    setEditingId(flavor.id);
    setDraft({ id: flavor.id, servings: flavor.servings });
  };

  const startAdd = () => {
    const first = addable[0];
    if (!first) return;
    setEditingId(null);
    setConfirmingId(null);
    setDraft({ id: first.id, servings: 1 });
  };

  const cancelForm = () => {
    setEditingId(null);
    setDraft(null);
  };

  const submitForm = () => {
    if (!draft) return;
    const entry = CATALOG_BY_ID.get(draft.id);
    if (!entry) return;
    const servings = Math.max(0, Math.round(draft.servings) || 0);
    if (editingId) {
      // La couleur de tuile vient du catalogue, elle n'est pas modifiable.
      onChange(
        flavors.map((f) => (f.id === editingId ? { ...entry, servings } : f)),
      );
    } else if (!flavors.some((f) => f.id === entry.id)) {
      onChange([...flavors, { ...entry, servings }]);
    }
    cancelForm();
  };

  const setServings = (id: string, servings: number) => {
    onChange(
      flavors.map((f) => (f.id === id ? { ...f, servings: Math.max(0, servings) } : f)),
    );
  };

  const remove = (id: string) => {
    onChange(flavors.filter((f) => f.id !== id));
    setConfirmingId(null);
    if (editingId === id) cancelForm();
  };

  const selectFromCatalog = (id: string) => {
    const entry = CATALOG_BY_ID.get(id);
    if (!entry || !draft) return;
    setDraft({ ...draft, id: entry.id });
  };

  const draftEntry: CatalogFlavor | null = draft
    ? (CATALOG_BY_ID.get(draft.id) ?? null)
    : null;

  const form =
    draft && draftEntry ? (
      <div className="holy-card bg-white p-4">
        <p className="holy-display holy-slant mb-3 text-lg">
          {editingId ? t.editTitle : t.addTitle}
        </p>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1 text-xs">
            <span className="holy-display">{t.flavourLabel}</span>
            {editingId ? (
              <span className="holy-display rounded-xl border-[3px] border-holy-black bg-holy-cream px-3 py-2 text-base">
                {draftEntry.name}{" "}
                <span className="opacity-60">· {draftEntry.range}</span>
              </span>
            ) : (
              <CatalogPicker
                options={addable}
                value={draft.id}
                onSelect={selectFromCatalog}
              />
            )}
          </div>

          <div className="flex flex-col gap-1 text-xs">
            <span className="holy-display">{t.servingsLabel}</span>
            <ServingsField
              value={draft.servings}
              onChange={(servings) => setDraft({ ...draft, servings })}
              onEnter={submitForm}
              label={draftEntry.name}
            />
          </div>

          <div className="mt-1 flex gap-3">
            <button
              type="button"
              onClick={submitForm}
              className="holy-btn holy-display bg-holy-yellow px-5 py-2.5"
            >
              {editingId ? t.save : t.add}
            </button>
            <button
              type="button"
              onClick={cancelForm}
              className="holy-btn holy-display bg-white px-5 py-2.5"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      </div>
    ) : null;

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
        aria-label={t.manageAria}
        tabIndex={-1}
        className="holy-card flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-b-none bg-holy-cream outline-none sm:rounded-b-[1.25rem]"
      >
        <div className="flex items-center justify-between gap-3 border-b-[3px] border-holy-black bg-holy-yellow px-5 py-4">
          <h2 className="holy-display holy-slant text-2xl">{t.modalTitle}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="holy-btn flex h-9 w-9 shrink-0 items-center justify-center bg-white p-0"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={3.5}
              strokeLinecap="round"
            >
              <path d="M5 5 19 19M19 5 5 19" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-4 overflow-y-auto px-5 py-5">
          {form}

          {!form ? (
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={startAdd}
                disabled={addable.length === 0}
                className="holy-btn holy-display flex items-center gap-2 bg-holy-yellow px-5 py-2.5"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                  className="h-6 w-6 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
                {t.addFlavour}
              </button>
              {flavors.length === 0 ? (
                <button
                  type="button"
                  onClick={() => onChange(DEFAULT_FLAVORS)}
                  className="holy-btn holy-display bg-white px-5 py-2.5"
                >
                  {t.loadStarter}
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

                <ServingsField
                  value={flavor.servings}
                  onChange={(servings) => setServings(flavor.id, servings)}
                  label={flavor.name}
                />

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(flavor)}
                    className="holy-btn holy-display bg-white px-3 py-1.5 text-sm"
                  >
                    {t.edit}
                  </button>
                  {confirmingId === flavor.id ? (
                    <button
                      type="button"
                      onClick={() => remove(flavor.id)}
                      className="holy-btn holy-display bg-holy-black px-3 py-1.5 text-sm text-holy-yellow"
                    >
                      {t.confirm}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmingId(flavor.id)}
                      className="holy-btn holy-display bg-white px-3 py-1.5 text-sm"
                    >
                      {t.remove}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {flavors.length === 0 ? (
            <p className="holy-display py-6 text-center text-sm text-holy-grey">
              {t.noFlavourSaved}
            </p>
          ) : null}
          {addable.length === 0 && flavors.length > 0 ? (
            <p className="holy-display pb-2 text-center text-xs text-holy-grey">
              {t.catalogueComplete}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
