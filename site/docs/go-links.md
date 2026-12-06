# /go short links

Every QR code, share image and share text for a factory app points at one URL:

```
https://appfactory.sg/go/<slug>/<source>
```

- `<slug>` is the app's registry slug (`src/content/<file>.ts`, `slug:`) or its `host:` label, case-insensitive. Otter Harbor answers on both `/go/otter-harbor/...` and `/go/cannon-cubes/...`.
  An app can also list extra labels in `goAliases:` (the app's own name when it differs from the slug): TiltFree answers on `/go/thinking-poker/...`, which is what the Thinking Poker app prints. The `utm_campaign` stays the slug (`tiltfree`).
  It stays the internal id after a rebrand (LingoWonders is still `tracesheet`).
- `<source>` names the surface the link came from, e.g. `share-hand`, `wrapped`,
  `qr`, `ig-reels`. Use `[a-z0-9-]`, up to 40 characters. Anything else, or
  no source at all, is recorded as `go`.
- The link works on every host (`appfactory.sg`, any `*.appfactory.sg`, own
  domains). Responses are `Cache-Control: no-store`, so a destination can be
  changed later without reprinting anything.

Code: `src/lib/go-link.ts` (pure resolver), `src/middleware.ts` (wiring;
its matcher sends every `/go/*` path through, dots included). Tests:
`scripts/go-link.test.mts` (resolver), `scripts/middleware-matcher.test.mts`
(which paths reach the middleware), both in `npm test`; and
`scripts/go-http.e2e.mts`, real HTTP against `next start`
(`npm run build && npm run test:http`).

## Where a visitor lands

| Visitor | Destination |
|---|---|
| iPhone / iPad (UA has `iPhone`, `iPad` or `iPod`) | App Store: `https://apps.apple.com/app/apple-store/id<appStoreId>?pt=119559267&ct=<source>&mt=8`. No App Store id yet → landing page. |
| Mac or iPadOS Safari in desktop mode (UA has `Macintosh`) | A tiny no-store HTML page that checks `navigator.maxTouchPoints > 1`: touch screen (an iPad) → App Store as above, otherwise → landing page. Without JavaScript the `<noscript>` refresh goes to the landing page. Apps without an App Store id skip this and 302 straight to the landing page. |
| WeChat's in-app browser (UA has `MicroMessenger`), iOS or Android | Landing page, which carries the App Store and Google Play buttons (the store hand-off is blocked inside WeChat). Checked before the iOS and Android rows. |
| Android (UA has `Android`) | Google Play (`playGoUrl`, else `playStoreUrl`; skipped when the app's `playGo` flag is `false`) with `&referrer=utm_source%3D<source>%26utm_medium%3Dgo%26utm_campaign%3D<slug>` when the app has one; otherwise the landing page. |
| Everything else (Windows, Linux, unknown) | Landing page. |
| Link-preview bots and crawlers (iMessage, Slack, WhatsApp, Facebook, …) | Landing page, so the preview shows the app's OG card, never the detect page. |
| Unknown slug | `https://appfactory.sg/` |

The **landing page** is, in order: the app's `externalUrls.en` (TiltFree →
pokertools.ai), its own `domain` (LingoWonders → lingowonders.com), else
`https://<host or slug>.appfactory.sg/`. The resolver sets
`utm_source=<source>&utm_medium=go&utm_campaign=<slug>` on it, replacing any
utm params already in the URL, so GA4 sees the same source the App Store sees
as `ct=`.

**On the landing page the source carries on to the App Store buttons.** Each
App Store button has its own placement ct (`site-hero`, `site-header`,
`site-price`, `site-guide`, …). When a visitor arrives with `utm_medium=go`,
the layout's `GoCt` component (`src/components/go-ct.tsx`, rules in
`src/lib/go-ct.ts`) sets `ct=<source>` on every App Store link **to that app**
(matched by the App Store id of `utm_campaign`). So an Android or desktop viewer
of `/go/poker-night/share-night` who later installs on an iPhone from the site
counts under `ct=share-night`, the same as an iPhone that went straight to the
store. The arrival is kept in `sessionStorage` for the rest of the visit
(guides, support). App Store links to other apps (cross-promo), links whose ct
is not a `site*` placement (the shared-list page's `ct=list`) and every non-go
visit keep their own ct. A source the middleware wouldn't have
produced is ignored, never defaulted. This happens in the browser after
hydration. The pages stay static, and the server-rendered HTML still shows
the placement ct.

Checking with curl: an iPhone, Android or Windows UA gets a `302` with a
`Location`; a Mac UA gets `200` with the detect page (`var I=` is the App Store
URL, `var O=` the landing page).

## Adding an app or a store

Fill in `appStoreId` and `playStoreUrl` in the app's registry file; `/go`
picks them up. Add or update the app's row in `REGISTRY` in
`scripts/go-link.test.mts` (a test fails until you do).

### Play routing flag (`playGo`)

`playGoUrl` + `playGo` route /go to Google Play without touching the landing page's store badge (which follows `playStoreUrl`). Use them only while a Play release is not public. Poker Night is public, so it sets `playStoreUrl` alone (badge and /go). There is no `/link/` route; only `/go/` exists.
