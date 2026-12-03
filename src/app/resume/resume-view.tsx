"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { EXPERIENCE, AWARDS, PRESENT } from "@/data/constants";
import { config } from "@/data/config";
import { useLocale } from "@/components/i18n/locale-provider";
import { pick } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

export default function ResumeView() {
  const { locale, t } = useLocale();
  const exp = EXPERIENCE[0];

  return (
    <div className="pointer-events-auto mx-auto max-w-3xl px-4 py-16 md:py-24 print:py-8">
      <div className="mb-8 flex flex-wrap gap-3 print:hidden">
        <Button asChild variant="outline" size="sm">
          <a href={config.resumePdf} download>
            {t.hero.resumeDownload}
          </a>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/">{t.resume.backHome}</Link>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => window.print()}
        >
          {t.resume.print}
        </Button>
      </div>

      <header className="mb-10 border-b border-border pb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
          {t.name}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">{t.hero.subtitle}</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          {config.social.github && (
            <a
              href={config.social.github}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              GitHub
            </a>
          )}
          <Link href="/#contact" className="underline underline-offset-4">
            {t.hero.contact}
          </Link>
        </div>
      </header>

      <section className="mb-10 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          {t.about.title}
        </h2>
        {t.about.body.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed text-foreground/90">
            {paragraph}
          </p>
        ))}
      </section>

      {exp && (
        <section className="mb-10 space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            {t.experience.title}
          </h2>
          <div>
            <p className="font-medium">{pick(exp.title, locale)}</p>
            <p className="text-muted-foreground">{exp.company}</p>
            <p className="font-mono text-xs text-muted-foreground">
              {exp.periods
                .map((p) => `${p.start} – ${p.end === PRESENT ? t.experience.present : p.end}`)
                .join(" · ")}
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {exp.description.map((line) => (
                <li key={line.zh}>{pick(line, locale)}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="mb-10 space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          {t.awards.title}
        </h2>
        <ul className="space-y-2 text-sm">
          {AWARDS.slice(0, 3).map((award) => (
            <li key={award.id}>
              <span className="font-medium">{pick(award.title, locale)}</span>
              {award.detail ? (
                <span className="text-muted-foreground">
                  {" "}
                  — {pick(award.detail, locale)}
                </span>
              ) : null}
              <span className="font-mono text-xs text-muted-foreground"> ({award.year})</span>
            </li>
          ))}
        </ul>
      </section>

      <p className="text-xs text-muted-foreground print:hidden">{t.footer.craftedWith}</p>
    </div>
  );
}