import translations from "@/content/zh-Hant/common.json";

const chinese: Record<string, string> = translations;

export function localized(locale: Locale, ja: string, en: string): string;
export function localized(locale: Locale, ja: readonly string[], en: readonly string[]): readonly string[];
export function localized(locale: Locale, ja: string | readonly string[], en: string | readonly string[]) {
  if (locale === "en") return en;
  if (locale === "ja") return ja;
  const translate = (value: string) => chinese[value] ?? value;
  return typeof ja === "string" ? translate(ja) : ja.map(translate);
}

export const locales = ["ja", "en", "zh-Hant"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ja";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

/** Prefix path for the active locale. Japanese (default) has no prefix. */
export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean || "/";
  if (clean === "/") return `/${locale}`;
  return `/${locale}${clean}`;
}

/** Detect locale from a browser pathname (`/en/...` → en, else ja). */
export function localeFromPathname(pathname: string): Locale {
  if (pathname === "/zh-Hant" || pathname.startsWith("/zh-Hant/")) return "zh-Hant";
  if (pathname === "/en" || pathname.startsWith("/en/")) return "en";
  return "ja";
}

/** Strip locale prefix to get the language-neutral path. */
export function stripLocalePrefix(pathname: string): string {
  for (const locale of locales) {
    const prefix = "/" + locale;
    if (pathname === prefix || pathname.startsWith(prefix + "/")) {
      return pathname.slice(prefix.length) || "/";
    }
  }
  return pathname || "/";
}

/** Same page in another locale. */
export function switchLocalePath(pathname: string, next: Locale): string {
  return localePath(next, stripLocalePrefix(pathname));
}

/** Pick En/Ja field from a bilingual content object. */
export function pickLocalized<T extends Record<string, unknown>>(
  item: T,
  locale: Locale,
  base: string,
): string {
  const ja = item[base + "Ja"];
  const en = item[base + "En"];
  return localized(locale, typeof ja === "string" ? ja : "", typeof en === "string" ? en : "");
}
