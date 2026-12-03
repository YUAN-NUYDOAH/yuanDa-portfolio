import { en } from "./en";
import type { Locale } from "./locale";
import { zh, type Dictionary } from "./zh";

const dictionaries: Record<Locale, Dictionary> = { zh, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? zh;
}

export type { Dictionary };
