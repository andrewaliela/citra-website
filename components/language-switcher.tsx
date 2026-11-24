"use client";

import { useEffect, useRef, useState } from "react";
import { locales, localeNames, type Locale } from "@/lib/i18n";
import { LOCALE_STORAGE_KEY } from "@/lib/locale-preference";
import { localePath } from "@/lib/site";

/**
 * Compact language control. The seven locale links live in a closed menu, so
 * the visible navigation shows only the current language. Links remain real
 * anchors for crawlers and for visitors without JavaScript.
 */
export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuId = "language-menu";

  // The static HTML is labelled "en" for every route; align it with the
  // locale actually being rendered once the client takes over.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (!open) return;

    menuRef.current
      ?.querySelector<HTMLAnchorElement>('a[role="menuitem"]')
      ?.focus();

    const items = () =>
      Array.from(
        menuRef.current?.querySelectorAll<HTMLAnchorElement>('a[role="menuitem"]') ??
          [],
      );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const list = items();
      if (list.length === 0) return;
      const index = list.indexOf(document.activeElement as HTMLAnchorElement);
      const next =
        event.key === "ArrowDown"
          ? (index + 1) % list.length
          : index <= 0
            ? list.length - 1
            : index - 1;
      list[next]?.focus();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  function choose(target: Locale) {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, target);
    } catch {
      // Storage may be disabled; navigation still works without persistence.
    }
    setOpen(false);
    if (target !== locale) window.location.assign(localePath(target));
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${label}: ${localeNames[locale]}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-2 rounded-md border border-zinc-800 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-zinc-700 hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-emerald-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
        <span>{localeNames[locale]}</span>
        <svg
          viewBox="0 0 24 24"
          className={`h-3 w-3 text-zinc-500 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open ? (
        <ul
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={label}
          className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-md border border-zinc-800 bg-[#0d0d0d] p-1 shadow-xl shadow-black/40"
        >
          {locales.map((l) => (
            <li key={l} role="none">
              <a
                role="menuitem"
                href={localePath(l)}
                lang={l}
                hrefLang={l}
                aria-current={l === locale ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  choose(l);
                }}
                className={`block rounded px-3 py-2 font-mono text-xs focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-500 ${
                  l === locale
                    ? "font-semibold text-emerald-400"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
                }`}
              >
                {localeNames[l]}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
