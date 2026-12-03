"use client";

import { cn } from "@/lib/utils";
import { useLocale } from "./locale-provider";

export default function LanguageSwitcher({
  className,
}: {
  className?: string;
}) {
  const { locale, t, setLocale } = useLocale();
  const next = locale === "zh" ? "en" : "zh";

  return (
    <button
      type="button"
      onClick={() => setLocale(next)}
      aria-label={
        next === "en" ? t.footer.switchToEnglishAria : t.footer.switchToChineseAria
      }
      className={cn(
        "px-1 text-xs text-muted-foreground transition-colors hover:text-foreground",
        className
      )}
    >
      {next === "en" ? t.footer.switchToEnglish : t.footer.switchToChinese}
    </button>
  );
}
