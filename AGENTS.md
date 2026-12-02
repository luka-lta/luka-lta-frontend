# AGENTS.md

Leitfaden für Codex in diesem Repo. Gesamtsystem-Überblick: ../luka-lta-api/CLAUDE.md

## Zweck

Öffentliches Portfolio ("Luka Dev Studio") für **potenzielle Kunden**. Jede Änderung wird daran
gemessen: lädt sie schnell, ist sie indexierbar, ist sie bedienbar, sieht sie sauber aus.
Das Repo heißt `luka-lta-frontend`, das Verzeichnis `luka-lta`.

## Befehle

```bash
bun run dev       # Next.js-Dev-Server (Port 3000), lädt .env.development
bun run build     # next build: Type-Check + Prerender → .next/
bun run lint      # ESLint (eslint-config-next)
bun run start     # Produktions-Build lokal servieren
bun test          # Unit-Tests (eingebauter Bun-Runner): src/lib/contact
```

Tests gibt es nur für reine Logik (Kontakt-Parsing). UI wird über `bun run build`
(Type-Check) + `bun run lint` + Blick in den Browser verifiziert.
Nicht behaupten, etwas sei getestet, was nur gebaut wurde. CI (`.github/workflows/ci.yml`) führt
lint, test und build bei jedem PR aus. Paketmanager ist ausschließlich `bun` (`bun.lock`).

## Versionierung & Release

Die Version steht in `package.json`, wird über `next.config.ts` als `process.env.APP_VERSION`
eingesetzt und im Footer angezeigt. **Jeder PR erhöht die Version von Hand** in `package.json` —
die CI lehnt PRs ab, deren Version nicht höher ist als auf master. Nach dem Merge legt
`.github/workflows/release.yml` zur neuen Version den Tag und ein GitHub Release an. Die Notes
generiert GitHub aus den gemergten PRs (Titel + Link), gruppiert nach Label (`.github/release.yml`):
PR-Titel aussagekräftig formulieren und `enhancement` / `bug` / `documentation` setzen, sonst
landet er unter „Weitere Änderungen“.

| Änderung | Version |
|---|---|
| kleiner Fix, Abhängigkeiten, Doku, Refactoring | Patch, letzte Stelle (`1.5.1` → `1.5.2`) |
| größere Änderung, neues Feature | Minor, mittlere Stelle (`1.5.1` → `1.6.0`) |
| Breaking Change, Neuauflage | Major, erste Stelle (`1.5.1` → `2.0.0`) |

- Mehrere Änderungen in einem PR: die größte entscheidet, nur einmal erhöhen.
- Tags nie von Hand setzen — das macht der Workflow aus der `package.json`-Version.

## Architektur-Eigenheiten

- **Next.js App Router** (Next 16). Vor Next-spezifischem Code die passende Doku in
  `node_modules/next/dist/docs/` lesen — APIs weichen von älteren Versionen ab (z.B. `proxy.ts`
  statt `middleware.ts`, async `params`).
- Struktur nach Next-Konvention (Colocation): `src/app/[lang]/` enthält alle Seiten, `[lang]` ist
  `de` oder `en` und zugleich das Root-Layout. Was nur eine Route braucht, liegt in deren privaten
  Ordnern `_components/` und `_lib/` (Unterstrich = keine Route), z.B.
  `src/app/[lang]/project/[slug]/_components/Project.tsx`. Die Startseiten-Sektionen liegen in
  `src/app/[lang]/_components/`. Geteiltes: `src/components/` (`layout/` Header/Footer, `theme/`,
  `ui/` = shadcn/Radix-Primitives, generiert, nicht händisch umbauen), `src/lib/` (API-Zugriff
  `lib/projects/`, Metadata, Kontakt-Parsing), `src/i18n/`.
- Die `page.tsx`-Dateien sind dünn: Metadata bauen, ggf. Daten laden, dann die Client-Komponente
  aus `./_components/` rendern (relativer Import im eigenen Routen-Ordner, sonst `@/`).
- Server/Client-Grenze: Die Seiten-Komponenten sind Client Components (`"use client"`, Framer Motion,
  react-query, i18next-Hooks), werden aber serverseitig vorgerendert. Kein `window`/`localStorage`
  während des Renderns — nur in Effects oder Event-Handlern.
- `src/proxy.ts` leitet Pfade ohne Sprach-Präfix um: `/` per 307 nach Cookie `i18n-lang` bzw.
  `Accept-Language`, alte URLs (`/privacy`, `/project/x`, `/redirect/x`) per 308 auf `/de/...`.
  Dateien mit Endung (`app-ads.txt`, `robots.txt`, `sitemap.xml`) und `/api/*` lässt er durch.
  **`/app-ads.txt` muss erreichbar bleiben** (wird für andere Projekte gebraucht).
- Portfolio-Projekte kommen aus der API (`GET /api/v1/projects`). Startseite und
  `/[lang]/project/[slug]` laden sie serverseitig mit ISR (`revalidate = 3600`, neue Slugs werden
  beim ersten Aufruf gerendert). Ohne erreichbare API (CI-Build) lädt die Startseite die Liste im
  Client nach; `fetchProjects` wirft sofort, wenn `VITE_API_URL` fehlt.
- 404: `src/app/global-not-found.tsx` für URLs ohne Route (zweisprachig,
  `experimental.globalNotFound`), `src/app/[lang]/not-found.tsx` für `notFound()` aus Seiten
  (z.B. unbekannter Projekt-Slug; rendert mit Status 404, die UI erscheint aber erst im Client).
- Dummy-Daten: Mit `VITE_USE_DUMMY_DATA=true` in `.env.development` kommen Projekte, Links, Klick-Weiterleitung und GitHub-Stats aus `src/lib/dummy/*.json` statt aus der API (keine Requests). Greift nur bei `NODE_ENV=development`, im Produktions-Build fällt der Zweig weg. Platzhalterbilder in `public/static/dummy/`. Die JSONs laufen durch dieselben Zod-Schemas — bei API-Änderungen mitziehen.
- `src/lib/fetchWrapper.ts` — HTTP-Client, setzt `X-Api-Key`. **Bug-Falle**: prüft
  `response.status > 400`, ein echter 400 rutscht als Erfolg durch und scheitert erst am Zod-Parse.
- `src/app/api/contact/route.ts` — Route Handler, versendet per nodemailer über SMTP. Läuft auch
  in `bun run dev` (dann echte SMTP-Daten nötig). Parsing und HTML-Escaping in `src/lib/contact/`.
- Env: Die Namen bleiben `VITE_*` (Vercel- und lokale Env-Dateien unverändert). `next.config.ts`
  reicht sie per `env` in den Client durch — jeder dort gelistete Wert landet im Bundle.
- `vercel.json` setzt nur `framework: nextjs`. `output: 'standalone'` ist für das Docker-Image
  (`docker/next/Dockerfile`, Node-Server auf Port 3000).
- Analytics: Trackspire-Embed-Script aus `VITE_SCRIPT_URL` (per `next/script` im Layout). Es zählt
  Seitenaufrufe und Klicks auf `data-trackspire-event`/`data-trackspire-prop-*` und legt
  `window.trackspire` an, das `track()` in `src/lib/analytics.ts` nutzt. Google-Tag ist entfernt.
  **Offene Baustelle**: Das Cookie-Consent in `src/components/blocks/cookie-consent` wird derzeit nicht
  gerendert, das Tracking lädt also ohne Einwilligung. Neues Tracking **immer** hinter Consent.
- Fonts (Sora, DM Mono) kommen über `next/font` (`src/app/fonts.ts`), selbst gehostet — keine
  Anfrage an Google.

## Konventionen

- **TypeScript strict, kein `any`** (aktuell null Vorkommen — so halten). Unbekannte Daten als
  `unknown` annehmen und mit Zod parsen (`src/lib/ApiSchema.ts`).
- Imports über `@/` (Alias auf `src/`), nicht relativ hochnavigieren.
- 2 Spaces, Semikolons, Imports ohne Datei-Endung bei neuen Dateien.
- Tailwind 4: Konfiguration steht in `src/app/globals.css` (`@theme`), es gibt keine
  `tailwind.config.js`. Farben über die CSS-Variablen dort. Dark/Light über `ThemeProvider` in
  `src/components/theme/`,
  Variante `dark` per `.dark`-Klasse; ein Inline-Script im `<head>` (`themeScript.ts`) setzt sie vor
  dem ersten Paint.
- `cn()` nutzt tailwind-merge 3: Eine übergebene Textgröße (`text-lg`) entfernt **kein** `leading-*`
  der Basis-Klassen mehr — Zeilenhöhe bei Bedarf explizit setzen (z.B. `CardTitle`, `Label`).

### SEO

- Jede `page.tsx` exportiert `generateMetadata` mit `buildPageMetadata()` (`src/lib/metadata.ts`):
  Title, Description, Canonical, hreflang (de/en/x-default), OG/Twitter. Neue Route ohne
  Metadata = unvollständig.
- `src/app/sitemap.ts` erzeugt die Sitemap (statische Seiten + Projekte aus der API, je Sprache).
  Neue öffentliche Route → dort in `staticPages` ergänzen; interne/technische Routen `noIndex: true`.
- `public/robots.txt` ist handgeschrieben. `BASE_URL` in `src/lib/metadata.ts` ist hardcodiert.

### i18n

- Sprache steckt in der URL (`/de/...`, `/en/...`), Default **de**, Fallback **en**. Der
  Sprachwechsel navigiert auf die andere URL und merkt die Wahl im Cookie `i18n-lang`.
- i18next mit einer Instanz pro Sprache (`createI18n` in `src/i18n/i18n.ts`) — serverseitig für
  Metadata, im Client über `I18nextProvider`. Interne Links immer mit `useLocalizedPath()`
  (`src/i18n/useLocale.ts`) bauen, nie fest `/privacy`.
- Neuer Text → Key in **beide** `src/i18n/locales/{de,en}/translation.json`. Keine Strings
  fest in Komponenten.

### Performance / Barrierefreiheit

- Framer Motion, zod und react-query sind die schweren Brocken im Client-Bundle.
  Neue schwere Abhängigkeit: lazy laden und Bundle-Auswirkung nennen. Icons immer einzeln
  importieren (nie `import * as`), sonst landet das ganze Icon-Set im Bundle.
- Animationen `prefers-reduced-motion` respektieren.
- Interaktive Elemente brauchen erreichbaren Fokus und Accessible Name; Radix-Primitives nutzen
  statt `div` mit `onClick`.
- Bilder in `public/static/` mit Dimensionen einbinden (kein Layout-Shift).

## Nicht tun

- Keine neuen Dependencies ohne Rückfrage — hier zählt jedes KB im Bundle.
- `.env*` nie anfassen; Keys/SMTP-Daten nie in Code, Doku oder Commit. Alles Client-seitige
  (`VITE_*`) ist im Bundle sichtbar — keine Geheimnisse dort ablegen.
- Keine `noIndex`-Flags oder Robots-Regeln auf öffentlichen Seiten setzen.
- `src/components/ui/`-Primitives nicht umschreiben; Varianten per `cva`/Wrapper ergänzen.
- Kein Tracking vor Consent, keine personenbezogenen Daten in Analytics-Props.
- `AGENTS.md` ist die Codex-Kopie dieser Datei — bei Änderungen hier mitziehen oder darauf verweisen.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
