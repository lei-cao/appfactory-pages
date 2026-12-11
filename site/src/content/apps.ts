// App registry — the single place a new app is added to appear on the hub
// and get its own <slug>.appfactory.sg site. `scripts/add-app.mjs` handles
// the matching DNS + Vercel domain setup.

import type { Locale } from "@/lib/i18n";

export type AppStatus = "building" | "testflight" | "in-review" | "live";

/** Which shelf the hub puts an app on. */
export type AppCategory = "app" | "game";

export interface Screenshot {
  src: string;
  alt: string;
}

export interface PrivacySection {
  heading: string;
  /** Paragraphs; a string[] item renders as a bullet list. */
  body: (string | string[])[];
}

/** Music + sound credits a game's landing page must show (licence terms). */
export interface AppCredits {
  /** Verbatim composer credit line, e.g. "Music: … — MOMIZizm MUSiC https://…". */
  musicLine: string;
  musicUrl: string;
  tracks: { title: string; style: string; url: string }[];
  sfx: { line: string; url: string; licence: string };
}

/** Locale-independent facts about an app. */
export interface AppBase {
  slug: string;
  /**
   * Public subdomain label when it differs from the slug (a rebrand). The slug
   * stays the internal id: routes, asset paths, /go/<slug> links, analytics.
   * TraceSheet became LingoWonders on 2026-10-18 → host "lingowonders".
   */
  host?: string;
  goAliases?: string[];
  /**
   * Own registrable domain (e.g. "lingowonders.com"). When set it is the
   * app's canonical host: every absolute URL uses it, and the appfactory.sg
   * labels (`slug`, `host`) 308 to it. Dev (`<label>.localhost`) is unaffected.
   */
  domain?: string;
  category: AppCategory;
  /** Sequential factory build number (order the apps left the line). */
  buildNumber: number;
  version: string;
  status: AppStatus;
  platforms: string[];
  appStoreUrl?: string;
  /** Numeric App Store id; emits the apple-itunes-app Smart App Banner. */
  appStoreId?: string;
  playStoreUrl?: string;
  /**
   * Google Play URL used only by the /go and /link smart links (Android
   * visitors), so an app can route there before its landing-page badge says
   * "Download". Falls back to `playStoreUrl`.
   */
  playGoUrl?: string;
  /** Per-app switch for Play routing in /go; `false` sends Android to the landing page. Default on. */
  playGo?: boolean;
  /** App icon; omit while the app has no artwork yet (a plain initial tile shows instead). */
  icon?: string;
  /** 1200×630 social card; falls back to the first screenshot. */
  ogImage?: string;
  /**
   * Who the privacy policy names as the developer ("{developer}" in the
   * dictionary intro). Set it to the App Store seller of the app's account;
   * defaults to DEFAULT_DEVELOPER (the individual account most apps are on).
   */
  developer?: string;
  /** Support contact for this app; defaults to the site-wide CONTACT_EMAIL. */
  contactEmail?: string;
  /** schema.org applicationCategory; defaults by category (Utilities / Game). */
  schemaCategory?: string;
  /** One-time in-app purchase listed as a second Offer in JSON-LD. */
  proOffer?: { name: string; price: string };
  /** Music & SFX credits; the generic landing renders them when set. */
  credits?: AppCredits;
  /**
   * When set, this app is hosted externally. The home-page card links to the
   * locale-appropriate URL and no subdomain site is generated.
   */
  externalUrls?: Partial<Record<Locale, string>>;
  /** Display hostname shown in the home card when externalUrls is set (e.g. "pokertools.ai"). */
  externalDomain?: string;
  /**
   * Optional cross-promo block rendered at the bottom of a sibling app's
   * generic landing page (e.g. Poker Night → TiltFree).
   */
  studioLink?: {
    urls: Partial<Record<Locale, string>>;
    text: Record<Locale, string>;
  };
}

/** Everything language-specific, provided once per locale. */
export interface AppLocalized {
  /** Short display name, e.g. "Poker Night". */
  name: string;
  /** Full store listing name. */
  storeName: string;
  /** Hero headline on the app's landing page. */
  tagline: string;
  /** Store subtitle — used on build records and meta descriptions. */
  subtitle: string;
  oneLiner: string;
  /** One honest sentence about where the app is right now. */
  statusNote: string;
  features: { title: string; body: string }[];
  screenshots: Screenshot[];
  /** Trust block rendered prominently on the landing page. */
  trust?: { title: string; body: string };
  faqs: { q: string; a: string }[];
  privacy: { updated: string; sections: PrivacySection[] };
  /** Optional Terms of Use — adds a /terms page and nav/footer links. */
  terms?: { updated: string; sections: PrivacySection[] };
  /** Optional SEO overrides for the landing page. */
  metaTitle?: string;
  metaDescription?: string;
}

export interface AppContent extends AppBase {
  i18n: Record<Locale, AppLocalized>;
}

import { pokerNight } from "./poker-night";
import { tiltFree } from "./tiltfree";
import { sushiSort } from "./sushi-sort";
import { tracesheet } from "./tracesheet";
import { emberDeck } from "./ember-deck";
import { courtyardArrows } from "./courtyard-arrows";
import { porcelainTrio } from "./porcelain-trio";
import { glossyBlocks } from "./glossy-blocks";
import { bottleGuess } from "./bottle-guess";
import { crowdSiege } from "./crowd-siege";
import { harvestTown } from "./harvest-town";
import { popline } from "./popline";
import { cannonCubes } from "./cannon-cubes";
import { thousandCuts } from "./thousand-cuts";
import { kitchenLife } from "./kitchen-life";

export const apps: AppContent[] = [
  pokerNight,
  tiltFree,
  sushiSort,
  tracesheet,
  emberDeck,
  courtyardArrows,
  porcelainTrio,
  glossyBlocks,
  bottleGuess,
  crowdSiege,
  harvestTown,
  popline,
  cannonCubes,
  thousandCuts,
  kitchenLife,
];

/** The developer name privacy policies use when an app sets none. */
export const DEFAULT_DEVELOPER = "lei cao";

export function getApp(slug: string): AppContent | undefined {
  return apps.find((a) => a.slug === slug);
}

/** Flattened per-locale view used by the pages. */
export function localized(app: AppContent, locale: Locale) {
  return { ...app, ...app.i18n[locale] };
}
