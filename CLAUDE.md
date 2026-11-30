# CLAUDE.md

Leitfaden für Claude Code in diesem Repo. Gesamtsystem-Überblick: @../luka-lta-api/CLAUDE.md

## Zweck

Öffentliches Portfolio ("Luka Dev Studio") für **potenzielle Kunden**. Jede Änderung wird daran
gemessen: lädt sie schnell, ist sie indexierbar, ist sie bedienbar, sieht sie sauber aus.
Das Repo heißt `luka-lta-frontend`, das Verzeichnis `luka-lta`.

## Befehle

```bash
bun run dev       # Vite-Dev-Server (Port 5173)
bun run build     # tsc -b (Type-Check) + vite build → dist/
bun run lint      # ESLint
bun run preview   # Produktions-Build lokal servieren
bun test          # Unit-Tests (eingebauter Bun-Runner): api/_contact, scripts/release
```

Tests gibt es nur für reine Logik (Kontakt-Function, Release-Skript). UI wird über `bun run build`
(Type-Check inkl. `api/` und `scripts/`) + `bun run lint` + Blick in den Browser verifiziert.
Nicht behaupten, etwas sei getestet, was nur gebaut wurde. CI (`.github/workflows/ci.yml`) führt
lint, test und build bei jedem PR aus. Paketmanager ist ausschließlich `bun` (`bun.lock`).

## Versionierung & Release

Die Version steht in `package.json`, wird beim Build als `__APP_VERSION__` eingesetzt und im Footer
angezeigt. **Bei jedem Merge auf master** erzeugt `.github/workflows/release.yml` automatisch eine
neue Version: `package.json` hochzählen, Commit `chore(release): x.y.z`, Tag, GitHub Release mit
den Commits seit dem letzten Tag (Logik in `scripts/release/`).

Jede Änderung erhöht also die Version — wie stark, bestimmt der **Commit-Typ** (Conventional Commits):

| Änderung | Commit | Version |
|---|---|---|
| kleiner Fix, Abhängigkeiten, Doku, Refactoring | `fix:`, `chore:`, `docs:`, `perf:`, `refactor:` … | Patch (letzte Stelle, `1.5.1` → `1.5.2`) |
| größere Änderung, neues Feature | `feat:` | Minor (mittlere Stelle, `1.5.1` → `1.6.0`) |
| Breaking Change, Neuauflage | `feat!:` / `fix!:` oder `BREAKING CHANGE:` im Body | Major (`1.5.1` → `2.0.0`) |

- Der höchste Typ seit dem letzten Release gewinnt.
- `package.json`-Version **nicht** von Hand ändern und keine Tags selbst setzen — das macht der Workflow.
- Commit-Typ bewusst wählen: Er ist die einzige Stellschraube für die Versionsnummer.

## Architektur-Eigenheiten

- `src/components/Landing/` — Sektionen der Startseite; `src/feature/<name>/` — in sich geschlossene
  Unterseiten; `src/components/ui/` — shadcn/Radix-Primitives (generiert, nicht händisch umbauen).
- Portfolio-Projekte kommen aus der API (`GET /api/v1/projects`, Hooks unter `src/api/projects/`).
- `src/lib/fetchWrapper.ts` — HTTP-Client, setzt `X-Api-Key`. **Bug-Falle**: prüft
  `response.status > 400`, ein echter 400 rutscht als Erfolg durch und scheitert erst am Zod-Parse.
- `api/contact.ts` — Vercel Serverless Function (Node), **nicht** Teil des Vite-Builds. Versendet
  per nodemailer über SMTP. Läuft nicht im `vite dev`-Server, nur auf Vercel bzw. `vercel dev`.
  Parsing und HTML-Escaping liegen in `api/_contact/` (Unterstrich = keine eigene Route; relative
  Imports dort mit `.js`-Endung).
- `vercel.json` rewritet alles außer `/api/*` auf `/` (SPA-Fallback). Neue serverlose Route →
  Rewrite prüfen.
- Analytics: `@trackspire/sdk` (Init in `src/App.tsx`, speichert eine Visitor-ID in `localStorage`)
  und Google-Tag über `vite-plugin-radar` (fest in `index.html`). **Offene Baustelle**: Das
  Cookie-Consent in `src/components/blocks/cookie-consent` wird derzeit nicht gerendert, beides lädt
  also ohne Einwilligung. Neues Tracking **immer** hinter Consent.
- Unterseiten werden in `src/AppRouter.tsx` per Route-`lazy` geladen; nur die Startseite liegt im
  Main-Chunk.

## Konventionen

- **TypeScript strict, kein `any`** (aktuell null Vorkommen — so halten). Unbekannte Daten als
  `unknown` annehmen und mit Zod parsen (`src/lib/ApiSchema.ts`).
- Imports über `@/` (Alias auf `src/`), nicht relativ hochnavigieren.
- 2 Spaces, Semikolons, Imports ohne Datei-Endung bei neuen Dateien.
- Tailwind 4: Konfiguration steht in `src/index.css` (`@theme`), es gibt keine `tailwind.config.js`.
  Farben über die CSS-Variablen dort. Dark/Light über `ThemeProvider` in `src/assets/providers/`,
  Variante `dark` per `.dark`-Klasse.
- `cn()` nutzt tailwind-merge 3: Eine übergebene Textgröße (`text-lg`) entfernt **kein** `leading-*`
  der Basis-Klassen mehr — Zeilenhöhe bei Bedarf explizit setzen (z.B. `CardTitle`, `Label`).

### SEO (manuell gepflegt — nichts generiert das)

- Jede Seite rendert `<SEO>` (`src/components/SEO.tsx`): Title, Description, Canonical, hreflang,
  OG/Twitter. Neue Route ohne `<SEO>` = unvollständig.
- `public/sitemap.xml` und `public/robots.txt` sind handgeschrieben. Neue öffentliche Route →
  Sitemap-Eintrag ergänzen; interne/technische Routen `noIndex` setzen.
- `BASE_URL` in `SEO.tsx` ist hardcodiert.

### i18n

- i18next, Default **de**, Fallback **en**, Sprache in `localStorage` (`i18n-lang`).
- Neuer Text → Key in **beide** `src/i18n/locales/{de,en}/translation.json`. Keine Strings
  fest in Komponenten.

### Performance / Barrierefreiheit

- Framer Motion, zod, react-router und react-query sind die schweren Brocken im Main-Chunk.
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
