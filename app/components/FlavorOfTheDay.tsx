"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ACCENTS,
  DEFAULT_FLAVORS,
  drawFlavor,
  inStock,
  todayKey,
} from "../lib/flavors";
import { useDailyPick, useFlavors, useHydrated, useLocale } from "../lib/store";
import LanguageToggle from "./LanguageToggle";
import StockManager from "./StockManager";

const ROLL_MS = 1100;
const ROLL_TICK_MS = 70;

export default function FlavorOfTheDay() {
  const hydrated = useHydrated();
  const [locale, t, setLocale] = useLocale();
  const [flavors, updateFlavors] = useFlavors();
  const [pick, setPick] = useDailyPick();
  const [rollingName, setRollingName] = useState<string | null>(null);
  const [managerOpen, setManagerOpen] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const running = timers.current;
    return () => {
      // Les méthodes de `window` doivent garder leur receveur : les passer en
      // référence à forEach lève « Illegal invocation ».
      running.forEach((id) => {
        window.clearTimeout(id);
        window.clearInterval(id);
      });
      running.length = 0;
    };
  }, []);

  const pickedId = pick && pick.date === todayKey() ? pick.flavorId : null;
  const available = useMemo(() => inStock(flavors), [flavors]);
  const picked = useMemo(
    () => flavors.find((f) => f.id === pickedId) ?? null,
    [flavors, pickedId],
  );
  const totalServings = useMemo(
    () => flavors.reduce((sum, f) => sum + f.servings, 0),
    [flavors],
  );

  const roll = useCallback(() => {
    if (rollingName !== null || available.length === 0) return;
    const result = drawFlavor(flavors, pickedId ?? undefined);
    if (!result) return;

    const spin = window.setInterval(() => {
      const teaser = available[Math.floor(Math.random() * available.length)];
      setRollingName(teaser.name);
    }, ROLL_TICK_MS);
    timers.current.push(spin);

    const stop = window.setTimeout(() => {
      window.clearInterval(spin);
      setRollingName(null);
      setPick({ date: todayKey(), flavorId: result.id });
    }, ROLL_MS);
    timers.current.push(stop);
    setRollingName(result.name);
  }, [available, flavors, pickedId, rollingName, setPick]);

  const drink = useCallback(() => {
    if (!picked) return;
    updateFlavors(
      flavors.map((f) =>
        f.id === picked.id ? { ...f, servings: Math.max(0, f.servings - 1) } : f,
      ),
    );
  }, [flavors, picked, updateFlavors]);

  const heroAccent = picked ? ACCENTS[picked.accent] : "var(--holy-yellow)";
  const isRolling = rollingName !== null;
  // Rien à tirer : l'alerte remplace l'invite et le bouton de tirage.
  const stockEmpty = hydrated && available.length === 0;

  return (
    <main className="flex flex-1 flex-col">
      <header className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/holy-logo.png"
            alt="HOLY"
            width={120}
            height={69}
            priority
            className="h-11 w-auto"
          />
          <span className="holy-display holy-slant hidden text-xl sm:block">
            {t.tagline}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <LanguageToggle locale={locale} messages={t} onChange={setLocale} />
          <button
            type="button"
            onClick={() => setManagerOpen(true)}
            className="holy-btn holy-display bg-white px-5 py-2.5 text-sm sm:text-base"
          >
            {t.stockButton(totalServings)}
          </button>
        </div>
      </header>

      <div className="overflow-hidden border-y-[3px] border-holy-black bg-holy-black py-1.5">
        <div className="holy-marquee flex w-max gap-8 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, block) => (
            <span key={block} className="flex gap-8">
              {Array.from({ length: 8 }).map((__, i) => (
                <span
                  key={i}
                  className="holy-display text-sm text-holy-yellow sm:text-base"
                >
                  {t.marquee}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center gap-8 px-5 py-10 sm:px-8">
        {!stockEmpty || picked ? (
          <div
            className="holy-card w-full px-6 py-10 text-center sm:px-10 sm:py-14"
            style={{ background: heroAccent }}
          >
            <p className="holy-display text-xs tracking-[0.3em] opacity-70 sm:text-sm">
              {isRolling ? t.drawing : picked ? t.pickOfTheDay : t.noDrawYet}
            </p>

            <p
              key={picked?.id ?? rollingName ?? "idle"}
              className={`holy-display holy-slant mt-4 text-4xl leading-[0.95] break-words sm:text-6xl ${
                !isRolling && picked ? "holy-pop" : ""
              }`}
            >
              {rollingName ?? picked?.name ?? t.idlePrompt}
            </p>

            {picked && !isRolling ? (
              <p className="holy-display mt-4 inline-block rounded-full border-[3px] border-holy-black bg-white px-4 py-1 text-xs sm:text-sm">
                {picked.range} · {t.servingsLeft(picked.servings)}
              </p>
            ) : null}
          </div>
        ) : null}

        {!stockEmpty || (picked && !isRolling) ? (
          <div className="flex flex-wrap items-center justify-center gap-4">
            {!stockEmpty ? (
              <button
                type="button"
                onClick={roll}
                disabled={isRolling}
                className="holy-btn holy-display bg-holy-yellow px-9 py-4 text-xl sm:text-2xl"
              >
                {picked && !isRolling ? t.drawAgain : t.draw}
              </button>
            ) : null}
            {picked && !isRolling ? (
              <button
                type="button"
                onClick={drink}
                disabled={picked.servings === 0}
                className="holy-btn holy-display bg-white px-6 py-4 text-base sm:text-lg"
              >
                {t.drank}
              </button>
            ) : null}
          </div>
        ) : null}

        {stockEmpty ? (
          <div
            role="status"
            className="holy-alert flex w-full max-w-md flex-col items-center gap-3 px-6 py-6 text-center"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
              className="h-8 w-8 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v6M12 16.5v.01" />
            </svg>
            <p className="holy-display holy-slant text-2xl leading-none">
              {t.emptyStockTitle}
            </p>
            <p className="max-w-sm text-sm">{t.emptyStock}</p>
            <button
              type="button"
              onClick={() => updateFlavors(DEFAULT_FLAVORS)}
              className="holy-btn holy-display mt-1 bg-white px-5 py-2.5 text-sm text-holy-black"
            >
              {t.reloadStarter}
            </button>
          </div>
        ) : null}

        {flavors.length > 0 ? (
          <div className="w-full">
            <h2 className="holy-display holy-slant mb-4 text-2xl">{t.myStock}</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {flavors.map((flavor) => (
                <li
                  key={flavor.id}
                  className={`holy-card flex flex-col justify-between gap-2 p-3 ${
                    flavor.servings === 0 ? "opacity-45" : ""
                  } ${flavor.id === pickedId ? "ring-4 ring-holy-black/20" : ""}`}
                  style={{ background: ACCENTS[flavor.accent] }}
                >
                  <span className="holy-display text-sm leading-tight sm:text-base">
                    {flavor.name}
                  </span>
                  <span className="flex items-center justify-between text-xs">
                    <span className="opacity-70">{flavor.range}</span>
                    <span className="holy-display flex items-center gap-0.5 rounded-full border-2 border-holy-black bg-white px-2 py-0.5">
                      <span className="text-xl leading-none">×</span>
                      {flavor.servings}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <footer className="px-5 py-6 text-center text-xs text-holy-grey sm:px-8">
        {t.footer}
      </footer>

      {managerOpen ? (
        <StockManager
          flavors={flavors}
          onChange={updateFlavors}
          onClose={() => setManagerOpen(false)}
        />
      ) : null}
    </main>
  );
}
