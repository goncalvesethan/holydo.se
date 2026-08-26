"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ACCENTS, RANGES, type CatalogFlavor, type Range } from "../lib/flavors";

type Props = {
  options: CatalogFlavor[];
  value: string;
  onSelect: (id: string) => void;
};

/** Recherche insensible à la casse et aux accents : « peche » trouve « Pêche ». */
function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function CatalogPicker({ options, value, onSelect }: Props) {
  const [query, setQuery] = useState("");
  const [range, setRange] = useState<Range | "all">("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    const needle = normalize(query.trim());
    return options.filter(
      (flavor) =>
        (range === "all" || flavor.range === range) &&
        (needle === "" || normalize(flavor.name).includes(needle)),
    );
  }, [options, query, range]);

  // Garde l'option active dans les bornes quand la recherche change.
  const boundedIndex = Math.min(activeIndex, Math.max(0, results.length - 1));

  useEffect(() => {
    const active = listRef.current?.children[boundedIndex];
    active?.scrollIntoView({ block: "nearest" });
  }, [boundedIndex, results.length]);

  const move = (delta: number) => {
    if (results.length === 0) return;
    setActiveIndex((index) => {
      const next = Math.min(index, results.length - 1) + delta;
      return (next + results.length) % results.length;
    });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = results[boundedIndex];
      if (target) onSelect(target.id);
    } else if (event.key === "Escape" && query !== "") {
      // Vide la recherche avant de laisser la modale se fermer.
      event.stopPropagation();
      setQuery("");
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <input
        autoFocus
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActiveIndex(0);
        }}
        onKeyDown={onKeyDown}
        placeholder="Rechercher un parfum…"
        aria-label="Rechercher un parfum"
        aria-controls="catalog-options"
        className="holy-field rounded-xl border-[3px] border-holy-black bg-white px-3 py-2 text-base outline-none focus:bg-holy-yellow/25 [&::-webkit-search-cancel-button]:appearance-none"
      />

      <div className="flex flex-wrap gap-1.5">
        {(["all", ...RANGES] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={range === option}
            onClick={() => {
              setRange(option);
              setActiveIndex(0);
            }}
            className={`holy-display rounded-full border-[3px] border-holy-black px-3 py-1 text-xs ${
              range === option
                ? "bg-holy-black text-holy-yellow"
                : "bg-white text-holy-black"
            }`}
          >
            {option === "all" ? "Toutes" : option}
          </button>
        ))}
      </div>

      <ul
        ref={listRef}
        id="catalog-options"
        role="listbox"
        aria-label="Parfums du catalogue"
        className="max-h-56 overflow-y-auto rounded-xl border-[3px] border-holy-black bg-holy-cream"
      >
        {results.map((flavor, index) => {
          const selected = flavor.id === value;
          return (
            <li key={flavor.id} role="option" aria-selected={selected}>
              <button
                type="button"
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => onSelect(flavor.id)}
                style={selected ? { background: ACCENTS[flavor.accent] } : undefined}
                className={`flex w-full items-center justify-between gap-3 border-b-2 border-holy-black/10 px-3 py-2 text-left last:border-b-0 ${
                  selected
                    ? "font-semibold"
                    : index === boundedIndex
                      ? "bg-holy-yellow/40"
                      : "bg-transparent"
                }`}
              >
                <span className="truncate text-sm">{flavor.name}</span>
                <span className="holy-display shrink-0 rounded-full border-2 border-holy-black bg-white px-2 py-0.5 text-[10px]">
                  {flavor.range}
                </span>
              </button>
            </li>
          );
        })}

        {results.length === 0 ? (
          <li className="holy-display px-3 py-6 text-center text-sm text-holy-grey">
            Aucun parfum ne correspond.
          </li>
        ) : null}
      </ul>

      <p className="text-[11px] text-holy-grey">
        {results.length} parfum{results.length > 1 ? "s" : ""} sur{" "}
        {options.length} disponible{options.length > 1 ? "s" : ""}
      </p>
    </div>
  );
}
