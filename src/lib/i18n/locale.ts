export const LOCALES = ["zh", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "zh";

export const LOCALE_COOKIE = "locale";

export const LOCALE_HEADER = "x-locale";

export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const htmlLang: Record<Locale, string> = {
  zh: "zh-CN",
  en: "en",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "zh" || value === "en";
}

type LanguageTag = {
  code: string;
  quality: number;
  index: number;
};

function parseAcceptLanguage(header: string): LanguageTag[] {
  const tags: LanguageTag[] = [];

  header.split(",").forEach((part, index) => {
    const [rawTag, ...params] = part.trim().split(";");
    const code = rawTag?.trim().toLowerCase();
    if (!code) return;

    let quality = 1;
    for (const param of params) {
      const [key, value] = param.trim().split("=");
      if (key === "q" && value) {
        const parsed = Number.parseFloat(value);
        if (Number.isFinite(parsed)) quality = parsed;
      }
    }

    tags.push({ code, quality, index });
  });

  return tags.sort((a, b) => b.quality - a.quality || a.index - b.index);
}

function localeFromTag(tag: string): Locale | null {
  if (tag === "*") return null;
  const primary = tag.split("-")[0];
  if (primary === "zh") return "zh";
  if (primary === "en") return "en";
  return null;
}

export function detectLocale(
  acceptLanguage?: string | null,
  cookieValue?: string | null
): Locale {
  if (isLocale(cookieValue)) return cookieValue;

  if (!acceptLanguage) return DEFAULT_LOCALE;

  for (const tag of parseAcceptLanguage(acceptLanguage)) {
    const match = localeFromTag(tag.code);
    if (match) return match;
  }

  return DEFAULT_LOCALE;
}
