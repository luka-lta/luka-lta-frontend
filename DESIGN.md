---
name: Luka Dev Studio
description: A lit gallery of frosted glass cases for a one-person full-stack studio.
colors:
  electric-blue: "#3D5CFF"
  electric-blue-night: "#4D70FF"
  primary-ink: "#1F43D6"
  primary-ink-night: "#8FA5FF"
  cyber-teal: "#00D4AA"
  cloud: "#F4F4F6"
  midnight: "#0D0D0F"
  midnight-card: "#141415"
  paper-white: "#F7F7F7"
  slate: "#6A6A7C"
  slate-night: "#A0A0B1"
  hairline: "#DADADD"
  hairline-night: "#252527"
  case: "hsl(0 0% 100% / 0.55)"
  case-strong: "hsl(0 0% 100% / 0.78)"
  case-edge: "hsl(228 40% 70% / 0.35)"
  case-night: "hsl(230 60% 75% / 0.07)"
  case-strong-night: "hsl(230 30% 18% / 0.62)"
  case-edge-night: "hsl(228 60% 85% / 0.14)"
typography:
  display:
    fontFamily: "Sora, ui-sans-serif, system-ui, sans-serif"
    fontSize: "min(4.9vw, 4.4rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Sora, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Sora, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Sora, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "DM Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.02em"
rounded:
  plate: "12px"
  case: "20px"
  pill: "9999px"
spacing:
  gap-sm: "16px"
  gap-md: "24px"
  case-sm: "28px"
  case-md: "40px"
  case-lg: "56px"
  section-sm: "80px"
  section-md: "112px"
components:
  button-primary:
    backgroundColor: "{colors.electric-blue}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "44px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.midnight}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "44px"
  case:
    backgroundColor: "{colors.case}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.case}"
    padding: "{spacing.case-md}"
  plate:
    backgroundColor: "{colors.case-strong}"
    textColor: "{colors.slate}"
    rounded: "{rounded.pill}"
    size: "36px"
  input:
    backgroundColor: "{colors.case-strong}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.plate}"
    height: "44px"
  case-label:
    textColor: "{colors.slate}"
    typography: "{typography.label}"
---

# Design System: Luka Dev Studio

## Overview

**Creative North Star: "The Lit Vitrine"**

The site is a small gallery at dusk. One continuous light falls across the whole page from the top right, and everything on display (the offer, the person, each project, each service) sits in a frosted glass case with a lit top edge and a museum label in DM Mono. The visitor walks the exhibits in order: offer and person, services, projects, path, contact. Nothing floats free of a case except section headlines, which stand on the backdrop like gallery wall text.

Density is calm and generous: few cases per viewport, each one wide enough to hold real content, laid on an 11-column grid where the dominant exhibit takes 7 columns and its companion takes 4. Glass is restrained to exactly two frost levels so the material stays legible as a system instead of a texture. Colour comes from the brand: Electric Blue is the light, Midnight and Cloud are the room, Cyber Teal is the one lamp that switches on where the visitor is.

The build refuses the generic glassmorphism landing page: no centred glass hero over colour orbs, no row of equal icon cards, no gradient text.

**Key Characteristics:**
- One fixed backdrop light behind all glass; it does not scroll.
- Two frost levels only: the case and the plate.
- Lit top edge on every case, blue at rest, teal when active.
- Museum labels in DM Mono with fixed terms (Name/Ort/Stack, Typ/Jahr/Stack).
- 7/4 split on an 11-column grid.
- Teal only for the active case and live state.
- Two motions: the case-rise on load and the hover lift.

## Colors

A cool brand palette: one blue light source, two neutral rooms, one teal signal.

### Primary
- **Electric Blue** (light `electric-blue`, dark `electric-blue-night`): the light of the gallery. Fills the primary pill button and the project arrow disc, colours the resting lit edge of every case, the selection highlight, the scrollbar and the input caret, and is the hue of the backdrop light.
- **Primary Ink** (light `primary-ink`, dark `primary-ink-night`): Electric Blue tuned for text contrast. Used for the emphasis line of a display or headline ("Direkt vom Entwickler.", the second half of the About and Contact headlines) and for timeline years. Never use raw Electric Blue for text on Cloud.

### Secondary
- **Cyber Teal** (`cyber-teal`): the lamp. Lit edge, border and glow of the hovered or focused case; the project arrow disc on hover; the focus-visible outline (2px, 3px offset); the small availability dot; the success message; the active square of the header logo. Nowhere else.

### Neutral
- **Cloud** (`cloud`): light-theme room background.
- **Midnight** (`midnight`): dark-theme room background, body text in light theme, and the plate behind the logo mark in both themes. `midnight-card` is the opaque dark card fallback.
- **Paper White** (`paper-white`): body text in dark theme.
- **Slate** (light `slate`, dark `slate-night`, lifted for contrast on dark glass): secondary text, label terms, inactive nav, icon plates at rest.
- **Hairline** (`hairline`, `hairline-night`): opaque borders from the shadcn base layer; inside cases use the case edge instead.

### Glass
- **Case** (`case` / `case-night`): the first frost level. In light theme a milky white veil; in dark theme an almost clear, slightly brightening glass so the blue light shows through.
- **Case Strong** (`case-strong` / `case-strong-night`): the second and last frost level, for plates in front of the glass.
- **Case Edge** (`case-edge` / `case-edge-night`): the 1px rim of cases and plates, and every divider inside a case.
- The inner light line (`hsl(0 0% 100% / 0.9)` light, `hsl(228 100% 85% / 0.35)` dark) and the case shadow (`hsl(228 60% 30% / 0.18)` light, `hsl(228 100% 50% / 0.28)` dark) live in the sidecar.

### Named Rules
**The One Lamp Rule.** Teal marks only the case the visitor is on (hover, focus-within), live state (availability, "continuing", success) and the focus ring. A teal fill, teal heading or teal decoration elsewhere is wrong.

**The Single Light Rule.** There is one backdrop light, fixed to the viewport: in dark theme a radial of blue (`hsl(232 70% 32%)` into `hsl(234 66% 19%)`) falling from 75%/-10% into Midnight, with a faint blue pool bottom left; in light theme a pale blue wash on Cloud from 78%/-8% plus a fainter pool bottom left. Do not add orbs, blobs or per-section gradients.

## Typography

**Display Font:** Sora (with ui-sans-serif, system-ui)
**Body Font:** Sora
**Label/Mono Font:** DM Mono (with ui-monospace)

**Character:** Sora bold set tight carries the confident, direct voice; DM Mono is the small engraved label beside each exhibit. Both are self-hosted through `next/font`.

### Hierarchy
- **Display** (600, `min(8.4vw, 4.4rem)` mobile, `min(4.9vw, 4.4rem)` from lg, 0.98, -0.035em): the hero offer only. Sized so the longest word ("Webanwendungen.") fits the 7-column case. Text-balance on.
- **Headline** (600, 2.25rem mobile to 3.75rem from md, 1.02, -0.03em): section headlines standing on the backdrop; Contact uses 3rem at md inside its case.
- **Title** (600, 1.5rem to 1.875rem, tight -0.025em): service and featured-project names; secondary project names at 1.25rem; Timeline heading at 1.875rem.
- **Body** (400, 1rem to 1.125rem, 1.625): lead and prose in Slate, capped at 34rem in the hero, 46–60ch elsewhere.
- **Label** (400, 0.75rem, 1.5, 0.02em, sentence case): DM Mono for label terms and data values: names, places, years, stacks, project type, footer group names, version, status lines.

### Named Rules
**The Mono Is Data Rule.** DM Mono is reserved for label terms and data. When a label's value is prose (the service bullets), the value is set in Sora 0.875rem with normal tracking while the term stays in Mono. Never set a sentence of marketing copy in Mono, and never uppercase or wide-track a label.

**The Ink Emphasis Rule.** Emphasis inside a display or headline is a second line or clause in Primary Ink, same weight and size. No gradient text, no italics, no highlight boxes.

## Layout

The page is an 11-column grid inside a 1280px container (`max-w-7xl`) with 16px gutters on mobile, 24px from sm, 32px from lg. Cases sit 16px apart on mobile and 24px apart from lg.

The signature proportion is **7/4**: the hero (offer case 7, portrait case 4), the services (websites 7, maintenance 4), the section heads (headline 7, sub-copy and CTA 4) and the featured project (image plate 7, label 4) all use it. About splits 6/5 and Contact 5/6 as the deliberate counterweight, still on the same 11 columns. The footer splits 5/3/3. Secondary projects pair in two equal columns under the featured case.

Sections breathe at 80px vertical padding, 112px from md; the hero is capped at `min(100svh - 7rem, 42rem)` so the first viewport shows the whole offer and person. Case interiors pad at 28px mobile, 40px from sm, 56px for the contact case at lg. Below lg everything stacks into one column; on mobile the portrait case falls below the fold, so a 44px round portrait and a name label move into the offer case.

### Named Rules
**The 7/4 Rule.** When two exhibits share a row, the dominant one takes 7 of 11 columns and the companion 4. Equal halves are reserved for siblings of the same rank (secondary projects, form fields).

## Elevation & Depth

Depth comes from glass over light, not from stacked shadows. Every case has one inset highlight on its top edge, one soft neutral shadow far below it, an 18px backdrop blur with 1.25 saturation, and a 1px lit line across the middle 76% of its top edge (Electric Blue at 90%, fading out at both ends). Plates sit on cases with a stronger frost and the same edge, no blur and no shadow of their own (the floating scroll-to-top plate is the one exception, since it sits on the backdrop).

### Shadow Vocabulary
- **Case rest** (`box-shadow: inset 0 1px 0 hsl(var(--case-light)), 0 24px 48px -28px hsl(var(--case-shadow))`): every case.
- **Case active** (`box-shadow: inset 0 1px 0 hsl(var(--case-light)), 0 28px 56px -24px hsl(var(--case-shadow))`): hovered or focus-within interactive case; the teal lives only in the rim and the lit top line, never in the shadow.
- **Floating plate** (`box-shadow: 0 24px 48px -24px hsl(var(--case-shadow))`): scroll-to-top only.

### Named Rules
**The Two Frosts Rule.** There are exactly two glass levels: the case (`--case`, blurred) and the plate (`--case-strong`). Never invent a third opacity, never nest a case inside a case.

## Shapes

Softly rounded rectangles for exhibits, pills for anything you press. Cases are 20px; image wells and inputs inside a case are 12px; buttons, icon plates, the language switcher, the header bar when frosted and meta chips are full pills. Icon plates are 36px circles. Dividers inside cases are 1px case-edge hairlines, never full-opacity borders. The logo mark is the brand's 2×2 of 6px-rounded squares on a 24px-rounded Midnight tile.

## Components

### Buttons
Confident pills, one blue, one glass.
- **Shape:** full pill, 44px tall at the `lg` size.
- **Primary:** Electric Blue fill, white (light) or Midnight (dark) text, Sora 600, 28px side padding, trailing arrow or send icon at 16px. Hover drops to 90% opacity of the fill.
- **Secondary:** transparent with a 1px case-edge rim, 24px padding; hover fills with case-strong. Never the shadcn accent (teal) hover.
- **Focus:** the global teal outline.

### Plates (icon buttons, chips, switcher)
- **Style:** case-strong fill, case-edge rim, Slate icon at 16px; hover lifts the icon to foreground colour. The floating scroll-to-top plate may also take a teal rim on hover.
- **Meta chips:** plate with a Mono label inside, 12px/4px padding, pill.

### Cards / Containers (the Case)
- **Corner Style:** 20px.
- **Background:** case frost with the lit top line (see Elevation).
- **Border:** 1px case edge.
- **Internal Padding:** 28px / 40px; media cases (portrait, project) pad only 12–16px so the image well nearly fills them.
- **Interactive variant:** project, service and link cases lift 4px on hover (when motion is allowed), and their rim, top line and shadow turn teal on hover and focus-within. A whole project case is one stretched link with a teal focus outline on its 20px radius.

### Inputs / Fields
- **Style:** plate fill and rim, 12px radius, 44px tall, 16px text on mobile and 14px from md, Slate placeholder, no shadow.
- **Focus:** rim turns teal, no ring.
- **Error:** destructive text under the field; the error banner is a 12px-rounded destructive tint; the success banner the same shape in teal.

### Navigation
- **Style:** a full-width pill bar, transparent at the top, frosted with case-strong once scrolled past 40px. Sora 14px 500 links in Slate, foreground on hover and for the current section.
- **Mobile:** links collapse into a case under the bar, opened by a 36px menu plate.

### Case Label (signature)
A definition list in DM Mono: Slate terms, foreground values, 20px between columns and 6px between rows, sitting under a case-edge hairline at the foot of the case. Terms are fixed per exhibit type (portrait: Name, Ort, Stack; project: Typ, Jahr, Stack with at most four technologies joined by " · "). Prose values switch to Sora.

### Logo Square Tracker (signature)
The header logo is the brand's 2×2 mark. On the landing page each square stands for one section: services, projects, about, contact map to squares 0–3 (top left, top right, bottom left, bottom right). The square of the section crossing the middle 10% of the viewport turns teal at full opacity while the others dim to Electric Blue at 22%; with no tracked section in view, or on any other route, the mark rests in its original state (two blue at full, two blue at 40%, bottom right teal). Transitions are 300ms ease-out on fill and opacity.

## Do's and Don'ts

### Do:
- **Do** put every exhibit in a case with the lit top edge, and let section headlines stand on the backdrop.
- **Do** split shared rows 7/4 on the 11-column grid.
- **Do** label exhibits with the Mono case label and its fixed terms.
- **Do** use the case-rise (900ms, `cubic-bezier(0.16, 1, 0.3, 1)`, from 16px down, transparent, no blur) for cases in the first viewport only, staggering the second case by 140ms; it runs from first paint, without hydration.
- **Do** use the hover lift (-4px, 400ms, same curve) with the teal rim for interactive cases, and keep both motions off under `prefers-reduced-motion`.
- **Do** set headline emphasis in Primary Ink.

### Don't:
- **Don't** put kickers or eyebrows above headings.
- **Don't** number sections.
- **Don't** build rows of equal icon cards.
- **Don't** use gradient text, colour orbs or a second backdrop light.
- **Don't** introduce a third frost level or nest cases.
- **Don't** use teal outside the active case, live state and focus.
- **Don't** set prose in DM Mono or uppercase and wide-track labels.
- **Don't** add entrance choreography beyond the case-rise (no scroll-triggered fades, no staggered reveals).
