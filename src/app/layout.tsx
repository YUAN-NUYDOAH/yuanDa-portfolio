import type { Metadata } from "next";
import { Suspense } from "react";
import { Noto_Sans_SC, Space_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";

import Script from "next/script";
import SiteFrame from "@/components/site-frame";
import GitHubStars from "@/components/header/github-stars";
import { Providers } from "@/components/providers";
import { GoogleAnalytics } from "@next/third-parties/google";
import { UMAMI_SRC } from "@/lib/umami";
import { DEFAULT_LOCALE, getDictionary, htmlLang } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/get-locale";

/* Body/base font — Space Grotesk, bound to --font-sans (applied as `font-sans`
 * on <html>). Everything that isn't a heading inherits this. */
const spaceGroteskSans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/* Heading font — Unbounded, bound to --font-display and applied to h1–h6. */
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-cjk",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = getDictionary(locale);

  return {
    // metadataBase follows config.site (local default is http://localhost:3000)
    metadataBase: new URL(config.site),
    alternates: { canonical: "./" },
    title: t.meta.title,
    description: t.meta.description,
    keywords: [...t.meta.keywords],
    authors: [{ name: t.name }],
    openGraph: {
      title: t.meta.title,
      description: t.meta.descriptionShort,
      url: config.site,
      locale: locale === "en" ? "en_US" : "zh_CN",
      images: [
        {
          url: config.ogImg,
          width: 800,
          height: 600,
          alt: t.meta.ogAlt,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.descriptionShort,
      images: [config.ogImg],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

async function LocalizedApp({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();

  return (
    <Providers locale={locale}>
      <SiteFrame
        githubStars={
          config.showGithubRepoStars ? <GitHubStars className="mr-4" /> : undefined
        }
      >
        {children}
      </SiteFrame>
    </Providers>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={htmlLang[DEFAULT_LOCALE]}
      className={[
        spaceGroteskSans.variable,
        unbounded.variable,
        notoSansSC.variable,
        "font-sans",
      ].join(" ")}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        {process.env.UMAMI_SITE_ID && (
          <Script
            defer
            src={UMAMI_SRC}
            data-website-id={process.env.UMAMI_SITE_ID}
          />
        )}
      </head>
      <body>
        <Suspense>
          <LocalizedApp>{children}</LocalizedApp>
        </Suspense>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
