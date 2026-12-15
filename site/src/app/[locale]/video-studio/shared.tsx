import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { canonicalUrl, languageAlternates, localePrefix, type Locale } from "@/lib/i18n";
import { OG_LOCALE } from "@/lib/seo";
import { hubOrigin, SITE_NAME } from "@/lib/site";

/** Video Studio: App Factory's internal tool for its own YouTube channels. Pages are English in every locale. */
export const BASE = "/video-studio";
export const CONTACT = "lei@appfactory.sg";
export const OPERATOR = "APPFACTORY STUDIO PTE. LTD.";

export function localeList() {
  return (["en", "zh-cn", "zh-tw"] as const).map((locale) => ({ locale }));
}

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = canonicalUrl(hubOrigin(), locale, path);
  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description,
    alternates: { canonical: url, languages: languageAlternates(hubOrigin(), path) },
    openGraph: { title, description, url, siteName: SITE_NAME, type: "website", locale: OG_LOCALE[locale] },
  };
}

export function Shell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const prefix = localePrefix(locale);
  return (
    <main className="hub vstudio" id="top">
      <header className="bar">
        <div className="bar__left">
          <a href={prefix || "/"} className="mark">
            {SITE_NAME}
          </a>
        </div>
        <div className="bar__right">
          <LocaleSwitcher current={locale} separator={false} className="langs" linkClassName="" currentClassName="" />
        </div>
      </header>
      <article className="vstudio__doc" lang="en">
        {children}
      </article>
      <footer className="vstudio__foot">
        <a href={`${prefix}${BASE}`} className="link">
          Video Studio
        </a>
        <a href={`${prefix}${BASE}/privacy`} className="link">
          Privacy Policy
        </a>
        <a href={prefix || "/"} className="link">
          {SITE_NAME}
        </a>
      </footer>
    </main>
  );
}
