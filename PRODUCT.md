# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two equally weighted audiences:

- **Small and mid-sized businesses**, often regional (Hameln / Weserbergland), with little technical
  background. They need a website, landing page or ongoing maintenance and want one person who
  handles it end to end.
- **Startups and tech companies** looking for development capacity for web applications, APIs and
  automation.

Both arrive evaluating whether Luka is trustworthy and capable enough to hire, then contact him via
the form, email or a call.

## Product Purpose

Public portfolio of "Luka Dev Studio", a one-person freelance web development studio. It exists to
turn visitors into enquiries. Success: a qualified contact request.

## Positioning

A single full-stack developer, not an agency: the client talks directly to the person who builds
the product, from backend (PHP/Slim, APIs, databases) to frontend (React/Next.js, TypeScript).

## Operating Context

- Bilingual: German (default) and English, language in the URL (`/de`, `/en`).
- Light and dark theme, toggled by the visitor.
- Projects come from the luka-lta API at runtime; the site must render without them in CI.
- Contact form sends email through a server route.

## Capabilities and Constraints

- Next.js 16 App Router, Tailwind 4 (tokens in `src/app/globals.css`), shadcn/Radix primitives in
  `src/components/ui/` (extend, do not rewrite), Framer Motion.
- No new dependencies without asking; every KB in the client bundle counts.
- Must respect `prefers-reduced-motion`, keep keyboard focus and accessible names.
- SEO metadata on every page; public pages stay indexable.
- Services offered today: websites & landing pages, maintenance & support.
- Pages: landing, project detail, links (link-in-bio), redirect, privacy, imprint, 404, error.

## Brand Commitments

- Name: **Luka Dev Studio**, owner Luka Liebenthal.
- Logo: `public/lds-icon.svg`, a 2×2 grid of rounded squares (Electric Blue solid, two muted,
  one Cyber Teal) on Midnight.
- Colors: Electric Blue `#3D5CFF` (primary), Cyber Teal `#00D4AA` (accent), Midnight `#0D0D0F`,
  Cloud `#F4F4F6`, Slate `#6B6B80`.
- Fonts: Sora (sans), DM Mono (mono), self-hosted via `next/font`.
- Voice: direct, confident, no agency jargon. German copy uses "Sie".
- Binding visual constraint from the owner: branding stays, the UI moves to a glassmorphism style.

## Evidence on Hand

- Real client projects and own projects, served by the API (`GET /api/v1/projects`).
- Portrait: `public/static/luka-portrait.jpg` (GitHub avatar, 460×460). Luka seen from behind at
  dusk, face not visible, warm sunset sky. Usable as a mood image; a front-facing photo may
  replace it later.
- No testimonials, no pricing, no metrics yet. Do not invent any.
- Stats currently shown on the site ("3+ years", "10+ projects") are the owner's claims.

## Product Principles

1. Trust before flourish: every element should make hiring Luka feel safer.
2. One person, visible: the developer is the product, not an anonymous studio.
3. Fast and accessible is part of the pitch; the site is a work sample.
4. Bilingual parity: nothing exists in only one language.

## Accessibility & Inclusion

WCAG 2.1 AA contrast in both themes, reduced-motion support, keyboard operable.
