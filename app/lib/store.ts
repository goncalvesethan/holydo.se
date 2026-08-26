"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  DEFAULT_FLAVORS,
  FLAVORS_KEY,
  PICK_KEY,
  loadFlavors,
  loadPick,
  saveFlavors,
  savePick,
  type DailyPick,
  type Flavor,
} from "./flavors";
import {
  DEFAULT_LOCALE,
  LOCALE_KEY,
  MESSAGES,
  isLocale,
  type Locale,
  type Messages,
} from "./i18n";

/**
 * localStorage exposé via useSyncExternalStore : pas de setState dans un effet,
 * et le snapshot serveur sert de valeur de rendu pendant l'hydratation.
 */

const listeners = new Set<() => void>();

let flavorsCache: Flavor[] = DEFAULT_FLAVORS;
let flavorsRaw: string | null = null;
let pickCache: DailyPick | null = null;
let pickRaw: string | null = null;

function emit() {
  listeners.forEach((listener) => listener());
}

const WATCHED_KEYS = [FLAVORS_KEY, PICK_KEY, LOCALE_KEY];

function onStorage(event: StorageEvent) {
  if (event.key === null || WATCHED_KEYS.includes(event.key)) emit();
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

/** Un snapshot ne doit jamais lever : sinon le rendu client casse entièrement. */
function readRaw(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function getFlavorsSnapshot(): Flavor[] {
  const raw = readRaw(FLAVORS_KEY);
  if (raw !== flavorsRaw) {
    flavorsRaw = raw;
    flavorsCache = loadFlavors();
  }
  return flavorsCache;
}

function getFlavorsServerSnapshot(): Flavor[] {
  return DEFAULT_FLAVORS;
}

function getPickSnapshot(): DailyPick | null {
  const raw = readRaw(PICK_KEY);
  if (raw !== pickRaw) {
    pickRaw = raw;
    pickCache = loadPick();
  }
  return pickCache;
}

function getPickServerSnapshot(): DailyPick | null {
  return null;
}

export function useFlavors(): [Flavor[], (next: Flavor[]) => void] {
  const flavors = useSyncExternalStore(
    subscribe,
    getFlavorsSnapshot,
    getFlavorsServerSnapshot,
  );
  const setFlavors = useCallback((next: Flavor[]) => {
    saveFlavors(next);
    flavorsRaw = JSON.stringify(next);
    flavorsCache = next;
    emit();
  }, []);
  return [flavors, setFlavors];
}

export function useDailyPick(): [DailyPick | null, (next: DailyPick | null) => void] {
  const pick = useSyncExternalStore(
    subscribe,
    getPickSnapshot,
    getPickServerSnapshot,
  );
  const setPick = useCallback((next: DailyPick | null) => {
    savePick(next);
    pickRaw = next ? JSON.stringify(next) : null;
    pickCache = next;
    emit();
  }, []);
  return [pick, setPick];
}

function getLocaleSnapshot(): Locale {
  const stored = readRaw(LOCALE_KEY);
  return isLocale(stored) ? stored : DEFAULT_LOCALE;
}

function getLocaleServerSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

export function useLocale(): [Locale, Messages, (next: Locale) => void] {
  const locale = useSyncExternalStore(
    subscribe,
    getLocaleSnapshot,
    getLocaleServerSnapshot,
  );
  const setLocale = useCallback((next: Locale) => {
    try {
      localStorage.setItem(LOCALE_KEY, next);
    } catch {
      /* storage bloqué : la langue ne survivra pas au rechargement */
    }
    emit();
  }, []);
  return [locale, MESSAGES[locale], setLocale];
}

/** false pendant le rendu serveur et l'hydratation, true ensuite. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
