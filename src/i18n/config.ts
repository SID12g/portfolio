export const locales = ["ko", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ko";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localizePath(lang: Locale, path: string): string {
  if (lang === "en") return path === "/" ? "/en" : `/en${path}`;
  return path;
}
