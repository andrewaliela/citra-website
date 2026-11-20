import { dictionary } from "@/lib/dictionaries";
import { localePath } from "@/lib/site";
import { locales, localeNames, type Locale } from "@/lib/i18n";

const BOOT_LINKS = {
  source: "https://github.com/andrewaliela/citra-os",
  live: "https://citra.andrewaliela.com",
} as const;

const sectionLabel =
  "font-mono text-sm text-zinc-500 [&_span]:text-emerald-500";
const sectionHeading =
  "mt-4 font-mono text-3xl font-bold text-zinc-100 sm:text-4xl";
const sectionBody =
  "mt-6 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base";

function PromptIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 text-emerald-500"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 5l7 7-7 7" />
    </svg>
  );
}

function BootLog({ lines, label }: { lines: ReturnType<typeof dictionary>["bootLog"]; label: string }) {
  const tone = {
    prompt: "text-yellow-500",
    ok: "text-zinc-400",
    ready: "text-emerald-500",
  } as const;

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-800 bg-[#0d0d0d] shadow-[0_0_40px_rgba(34,197,94,0.08)]">
      <div className="flex items-center gap-2 border-b border-zinc-800/80 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-zinc-700" />
        <span className="h-3 w-3 rounded-full bg-zinc-700" />
        <span className="h-3 w-3 rounded-full bg-zinc-700" />
        <span className="ml-3 font-mono text-xs text-zinc-500">{label}</span>
      </div>
      <div className="space-y-1.5 px-5 py-4 font-mono text-[13px] leading-relaxed">
        {lines.map((entry) => (
          <p key={entry.text} className={tone[entry.kind]}>
            {entry.kind === "ok" ? (
              <>
                <span className="text-emerald-500">[ok]</span> {entry.text}
              </>
            ) : (
              entry.text
            )}
          </p>
        ))}
      </div>
    </div>
  );
}

/** Static, server-rendered showcase of the public welcome surface. */
export function Welcome({ locale }: { locale: Locale }) {
  const d = dictionary(locale);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-200 selection:bg-emerald-500/30 selection:text-emerald-100">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/60 bg-[#0a0a0a]/80 backdrop-blur">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6"
        >
          <a
            href={localePath(locale)}
            className="font-mono text-sm font-semibold text-zinc-100 hover:text-emerald-400"
          >
            <span className="text-emerald-500">$</span> {d.brand}
          </a>
          <nav aria-label="Languages" className="flex flex-wrap items-center justify-end gap-3 text-xs">
            {locales.map((l) => (
              <a
                key={l}
                href={localePath(l)}
                lang={l}
                hrefLang={l}
                className={
                  l === locale
                    ? "font-semibold text-emerald-400"
                    : "text-zinc-500 hover:text-zinc-200"
                }
              >
                {localeNames[l]}
              </a>
            ))}
          </nav>
        </nav>
      </header>

      {d.placeholderNotice ? (
        <p
          role="note"
          className="border-b border-amber-900/60 bg-amber-950/40 px-6 py-2 text-center font-mono text-xs text-amber-300"
        >
          {d.placeholderNotice}
        </p>
      ) : null}

      <main>
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="hero-grid pointer-events-none absolute inset-0"
          />
          <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 pt-24 pb-20 text-center">
            <p className="font-mono text-sm text-emerald-500">{d.heroEyebrow}</p>
            <h1 className="mt-6 font-mono text-5xl font-bold tracking-tight text-zinc-100 sm:text-7xl lg:text-8xl">
              {d.heroTitle} <span className="text-emerald-500">{d.heroTitleAccent}</span>
              <span
                aria-hidden="true"
                className="ml-3 inline-block h-[0.85em] w-[0.5em] translate-y-[0.06em] bg-yellow-500"
              />
            </h1>
            <p className="mt-6 font-mono text-base text-zinc-300 sm:text-lg">
              {d.heroTagline}
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {d.heroBody}
            </p>
            <div className="mt-14 w-full max-w-2xl text-left">
              <BootLog lines={d.bootLog} label={d.terminalLabel} />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <p className={sectionLabel}>
            <span>{"//"}</span> {d.aboutLabel}
          </p>
          <h2 className={sectionHeading}>{d.aboutHeading}</h2>
          <p className={sectionBody}>{d.aboutBody1}</p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {d.aboutBody2}
          </p>

          <div className="mt-12 overflow-hidden rounded-lg border border-zinc-800 bg-[#0d0d0d]">
            <div className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-3">
              <span className="font-mono text-xs text-zinc-500">{d.configLabel}</span>
              <span className="font-mono text-xs text-emerald-500">{d.configArch}</span>
            </div>
            <pre className="overflow-x-auto px-5 py-4 font-mono text-[13px] leading-relaxed text-zinc-300">
              {d.config}
            </pre>
          </div>
        </section>

        <section className="border-t border-zinc-900 bg-[#0c0c0c]">
          <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
            <p className={sectionLabel}>
              <span>{"//"}</span> {d.featuresLabel}
            </p>
            <h2 className={sectionHeading}>{d.featuresHeading}</h2>
            <p className={sectionBody}>{d.featuresBody}</p>

            <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {d.features.map((feature, index) => (
                <article
                  key={feature.title}
                  className="rounded-lg border border-zinc-800/80 bg-[#0d0d0d] p-5 lg:p-6"
                >
                  <div className="flex items-center justify-between">
                    <PromptIcon />
                    <span className="font-mono text-xs text-zinc-600">
                      [{String(index + 1).padStart(2, "0")}]
                    </span>
                  </div>
                  <h3 className="mt-5 font-mono text-sm font-semibold text-zinc-100 lg:text-base">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-zinc-400 lg:text-sm">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <p className={sectionLabel}>
            <span>{"//"}</span> {d.specsLabel}
          </p>
          <h2 className={sectionHeading}>{d.specsHeading}</h2>

          <div className="mt-12 overflow-hidden rounded-lg border border-zinc-800 bg-[#0d0d0d]">
            {d.specs.map((spec, index) => (
              <div
                key={spec.key}
                className={`flex items-center justify-between gap-4 px-5 py-4 font-mono text-sm ${
                  index !== 0 ? "border-t border-zinc-800/60" : ""
                }`}
              >
                <span className="text-zinc-500">{spec.key}</span>
                <span className="text-right text-zinc-200">{spec.value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-900 bg-[#0c0c0c]">
          <div className="relative mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
            <p className={sectionLabel}>
              <span>{"//"}</span> {d.ctaLabel}
            </p>
            <h2 className={sectionHeading}>{d.ctaHeading}</h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {d.ctaBody}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={BOOT_LINKS.source}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-6 py-3 font-mono text-sm font-semibold text-[#0a0a0a] hover:bg-emerald-400"
              >
                {d.ctaPrimary} <span aria-hidden="true">↗</span>
              </a>
              <a
                href={BOOT_LINKS.live}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-6 py-3 font-mono text-sm text-zinc-200 hover:border-emerald-500/60 hover:text-emerald-400"
              >
                {d.ctaSecondary} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-900">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <p className="font-mono text-xs text-zinc-500">{d.footerLeft}</p>
          <p className="font-mono text-xs text-zinc-500">{d.footerRight}</p>
        </div>
      </footer>
    </div>
  );
}
