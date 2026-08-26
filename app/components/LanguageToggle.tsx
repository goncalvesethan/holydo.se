"use client";

import { LOCALE_LABELS, type Locale, type Messages } from "../lib/i18n";

type Props = {
  locale: Locale;
  messages: Messages;
  onChange: (locale: Locale) => void;
};

export default function LanguageToggle({ locale, messages, onChange }: Props) {
  const next: Locale = locale === "en" ? "fr" : "en";

  return (
    <button
      type="button"
      onClick={() => onChange(next)}
      aria-label={messages.switchLanguage}
      title={messages.switchLanguage}
      className="holy-btn holy-display flex items-center gap-1.5 bg-white px-4 py-2.5 text-sm sm:text-base"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        className="h-4 w-4 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3.5 9h17M3.5 15h17" />
      </svg>
      {LOCALE_LABELS[next]}
    </button>
  );
}
