# Handoff: Civitas Canada — visual refresh + identity

## Overview
Visual modernisation of the Civitas Canada public site (`client/` in `GoofCanoe/codalio-webapp-civitas-canada`). Copy is unchanged everywhere. What changes: navigation moves from a sidebar to a hairline top nav; the page becomes three stacked "sheets" (navy → oxblood → cream) with paper grain, long warm shadows and a vertical edge index; type moves from Georgia/Inter to Newsreader / Public Sans / IBM Plex Mono; a new identity (open-form "Ledger" mark, knockout app icon, two-ink seal) replaces the bank-column glyph.

Reference design: **4a** (home page, full) and **7a** (identity) in `reference/Civitas Visual Directions.dc.html`. Earlier options on that canvas (1a–3a, 5a–6c) are exploration history, not to be built.

## About the design files
The HTML in `reference/` is a **design reference**, not production code. Recreate it in the existing React + Vite + Tailwind v4 + shadcn/ui setup, using the existing components (`Button`, `Card`, `Input`, `Badge`) and the existing routes/data hooks (`usePublicIndex`). The reference file needs `support.js` beside it to open; both are included. The design canvas is pannable; the 4a artboard is 1440px wide.

## Fidelity
**High-fidelity.** Colours, type, spacing and copy are final. Measurements below are at 1440px; scale proportionally down to 1024, then reflow (see Responsive).

## Repo mapping
| Design | Repo file | Change |
| --- | --- | --- |
| Top nav, edge index, page shell | `client/src/components/layout/CivitasLayout.tsx` | Replace `Sidebar*` shell for the **public** area with the top nav; keep sidebar for commercial/admin/oversight areas |
| Home sections 01–04 | `client/src/pages/Landing.tsx` | Restructure into sheets; content order unchanged |
| Footer | `client/src/components/Footer.tsx` | Restyle only |
| Tokens, fonts, base layer | `client/src/index.css` | Replace `:root` + `@layer base` with `tokens/civitas-tokens.css`; remove Inter |
| Logo | new `client/src/components/Brand.tsx` | Inline SVG from `brand/mark-*.svg`; favicon from `brand/favicon.svg` in `client/index.html` |

## Design tokens
See `tokens/civitas-tokens.css` (complete list). Key values:
- Grounds: navy desk `#0B1828`, navy sheet `#17304A`, oxblood `linear-gradient(100deg,#5E1119,#7A1622 70%,#86192A)`, cream `#F4F0E8`, dark cream `#EBE6DC`, card white `#FFFFFF`, sheet `#F7F5F0`.
- Ink: `#131F2F` headings on cream, `#17304A` display on cream, `#3E4757` body on cream, `#545F73` labels, `#8A93A3` mono meta. On dark: `#F7F5F0` headings, `rgba(242,238,230,.82)` body, `.6` labels.
- Accent: Record Red `#AF1D2B` on cream, `#E04A58` on navy/oxblood. Status green `#34D399`.
- Radius: 4px everything; 6px on the raised top edge of a sheet. No pills.
- Grain: `brand/grain.svg` tiled at 240px on every ground (alpha .05 cream / .06 navy / .07 oxblood). It is an SVG feTurbulence tile — cheap, no bitmap.
- Shadows: sheets `0 -30px 80px rgba(0,0,0,.35)`; dark cards `0 30px 60px rgba(23,48,74,.35)`; paper cards `0 1px 0 #E6E0D6, 0 30px 60px rgba(23,48,74,.10)`; floating search sheet `0 50px 100px rgba(0,0,0,.5)`. **No backdrop-filter / glass anywhere.**

## Typography
- Display: Newsreader 400 (500 for wordmark/h3). Body: Public Sans 400/500/600. Meta: IBM Plex Mono 500.
- H1 hero: 108px / .93 / −.045em, Newsreader 400. Second line italic, indented 150px, colour `#F2EEE6`. Drawn underline: inline SVG path `M4 16 C120 4,240 22,360 10 S560 6,596 14` stroke `#E04A58` 3px, positioned `bottom:2px` under the italic word, width = word + 12px.
- H2 section: 64–72px / .96–1 / −.03em. Card h3: 28px / 1.1 / −.015em Newsreader 400. Process step h3: 24px Newsreader 500.
- Hero body: 19px / 1.6. Sheet body: 16px / 1.65. Card body: 15px / 1.6. Footnote: 13px.
- Kicker: Public Sans 700 10px, letter-spacing .2em, uppercase, red. Mono meta: 10px, .14em, uppercase. Ticker: 12px mono, .1em.
- Wordmark: Newsreader 500, −.02em. Descriptor "THE PUBLIC RECORD": IBM Plex Mono 8.5–10px, letter-spacing .3em, uppercase.

## Page shell (CivitasLayout, public area)
- Page ground `#0B1828` + grain; 3px Record Red rule fixed at the very top (kept from the current site).
- **Top nav**, 88px tall, padding 28px 64px 24px, bottom hairline `rgba(242,238,230,.10)`. Left: mark 40px + wordmark 21px + descriptor 8.5px. Centre: 6 links, 14px Public Sans 500, `rgba(242,238,230,.72)`, gap 34px; active link `#F7F5F0` with 1px `#E04A58` underline 6px below baseline. Right: `FR` (11px 600 uppercase .1em) and `Sign in` (same, 9px 16px padding, 1px border `rgba(242,238,230,.35)`, radius 4). Nav is `position:sticky` with the desk colour at 92% + grain; no blur.
- **Edge index**: fixed right 22px, vertically centred, `writing-mode:vertical-rl`, mono 10px .14em, `rgba(242,238,230,.42)`; active item `#F7F5F0`. Items: 01 Search · 02 Evidence · 03 Method · 04 Access. Click scrolls to the sheet. Updates via IntersectionObserver (threshold .5).
- Content max-width 1440, side padding 64.

## Home page (Landing) — sections
### Hero (navy desk)
Grid `200px 1fr`, gap 56, padding-top 112. Left column is an **index panel**: radius 4, background `linear-gradient(180deg,rgba(242,238,230,.07),rgba(242,238,230,.02))`, 1px border `rgba(242,238,230,.16)`, `inset 0 1px 0 rgba(255,255,255,.14)` + `0 30px 60px rgba(0,0,0,.4)`, 2px red rule across the top fading right, ghost "01" Newsreader 150px at `rgba(242,238,230,.05)` top-right, grain. Contents: kicker "Public transparency layer / Non-profit engine" (24px 18px 0); hairline; shield icon + "Independent · non-partisan · fully source-linked" 13px; recessed plaque (`rgba(0,0,0,.32)`, `inset 0 2px 8px rgba(0,0,0,.5)`) with green dot (7px, glow) + "Public ledger operational" mono 11px and "CANADA · UTC−05:00" mono 10px .14em; 1px reflection line along the base (`linear-gradient(90deg,transparent,rgba(242,238,230,.4),transparent)`).
Right column: ink stamp (see Components) at top-right, −62px above the H1; H1; then a 2-column row (body 19px max 560px | buttons). Primary button: `#F7F5F0` on navy, 17px 26px, radius 4, 16px 600, shadow `0 20px 40px rgba(0,0,0,.35)`, arrow icon. Secondary: text link 16px 600 with 1px underline `rgba(242,238,230,.45)` 3px below.
### Ticker (hinge)
104px below hero. 1px hairlines above/below, padding 16px 0 16px 64px, mono 12px .1em `rgba(242,238,230,.7)`, items separated by `◆` in `#E04A58`, gap 56. Content repeats the four stats. Marquee: translateX −50% over 60s linear, infinite, pauses on hover; duplicate the list for a seamless loop. Respect `prefers-reduced-motion` (static, overflow hidden).
### 01 Search (oxblood sheet)
Margin-right 56 (the desk shows on the right so the edge index sits on navy), padding 92px 64px 150px, radius `0 0 6px 0`, shadow `0 40px 100px rgba(0,0,0,.45)`, grain .07. Grid `200px 1fr 480px`, gap 56.
- Left: **dossier panel** — radius 4, `linear-gradient(180deg,rgba(0,0,0,.22),rgba(0,0,0,.06))`, 1px border `rgba(242,238,230,.24)`, inset highlight, padding 26px 18px 22px. Cream paper tab 44×14 hanging off the top edge (radius 0 0 3px 3px, shadow). Circular seal watermark bottom-right (150px ring, `rgba(242,238,230,.22)`, 12px inset band). Kicker "Search the / public record" (cream .9). Embossed numeral "01" Newsreader 76px, text-shadow `0 2px 0 rgba(0,0,0,.4), 0 -1px 0 rgba(255,255,255,.25), 0 18px 30px rgba(0,0,0,.35)`. Hairline + mono "SHEET · SEARCH".
- Middle: H2 "Find an official or riding" 64px; link "Browse the full directory →" 12px 700 .14em uppercase with underline.
- Right: **search sheet** — margin-top −30, a second cream-grey sheet (`#E6E0D6`) offset 12px down/right behind it; front sheet `#F7F5F0` + grain, radius 4, `0 50px 100px rgba(0,0,0,.5)`. Header strip 12px 24px, hairline below, mono 10px .14em `#545F73`: "SHEET 01 · SEARCH" | "343 RECORDS". Body 22px 24px 26px: input row (search icon, placeholder 16px `#6B7486`, ⌘K key cap 10px mono 1px border `#D4CCC3`), 2px `#17304A` bottom rule; results list — rows 16px 0, hairline `#E6E0D6`, 16px 500, → in `#8A93A3`. Existing `usePublicIndex("officials", {search, per_page:8})` drives the list; ⌘K focuses the input.
### 02 Evidence (cream sheet)
Margin-top −90 (overlaps oxblood), radius 6px 6px 0 0, shadow `0 -30px 80px rgba(0,0,0,.35)`, padding 0 64px 120px, grain .05.
- Stat row: 4 columns, padding-top 56; numerals Newsreader 60px `#17304A`; first column bottom rule `#17304A`, others `#D4CCC3`; label 10px .18em uppercase `#545F73`.
- Section grid `200px 1fr`, gap 56, margin-top 72. Kicker column: red top rule, "Public evidence / infrastructure", mono "02". Ghost word "evidence" Newsreader italic 240px `rgba(23,48,74,.05)` positioned top-right (−64/−70), pointer-events none.
- Heading row: H2 72px "Trace every claim / to *evidence*¹" (italic word in `#AF1D2B`, footnote mark 22px `#8A93A3`) | body 16px max 400px.
- **Feature strip**: horizontal scroll, `gap:20px`, cards 320px wide, padding 28px 28px 30px, radius 4, min-height 300, flex column with h3 pushed to the bottom (`margin-top:auto`). Card 01 is navy (`#17304A`, cream ink, shadow dark); cards 02–04 are white (shadow paper). Cards 02 and 04 are offset `translateY(28px)`. Each card: 3px red tick at left edge (top 30, height 36), mono index top-left (`#E04A58` on navy, `#AF1D2B` on white), "PRIMARY SOURCES" label top-right (10px 700 .14em). Card 04 is intentionally cut by the viewport (~100px visible) — do **not** wrap; `overflow-x:auto`, scrollbar hidden, scroll-snap-type x proximity.
- Footnote: 72px below, 1px `#D4CCC3` top rule, max 560px, mono "1" in red + 13px text (copy = the section body sentence).
### 03 Method (dark cream sheet)
`#EBE6DC`, margin-top −6, radius 6px 6px 0 0, shadow `0 -20px 60px rgba(23,48,74,.12)`, padding 104px 64px 120px. Kicker "Transparent / by design", mono "03". H2 64px "From record to accountable result" | outline button "Read the methodology →" (1px `#17304A`, radius 4, 15px 22px, `rgba(255,255,255,.5)` fill).
- **Process timeline**: margin-top 96; 1px rule across (red for the first 56px, then `#C9C0B4`); 4 columns gap 32; dot 11px on the rule (first filled red, others cream with 2px navy ring); numeral Newsreader 56px; h3 24px 500 max 220–240px. Columns 2 and 4 have `padding-top:40px` (alternating baselines — keep this).
### 04 Access (navy sheet)
`#17304A`, margin-top −6, radius 6px 6px 0 0, shadow `0 -30px 80px rgba(0,0,0,.3)`, padding 96px 64px. Hatch texture on the right 340px: `repeating-linear-gradient(135deg,transparent 0 12px,#fff 12px 13px)` at opacity .10 (this is the existing `.secure-masthead::after` pattern). Grid `200px 1fr auto`, align end. Kicker "Open public / access", mono "04". H2 52px "Built for citizens, officials, and investigative journalists" max 720px; body 17px `rgba(242,238,230,.8)`. Buttons: "Browse officials" (cream fill) and "API docs →" (1px `rgba(242,238,230,.4)` outline), 15px 22px, radius 4.
### Footer
`#0B1828`, padding 56px 64px 40px. 2px rule: red for 56px then `rgba(242,238,230,.18)`. Grid `1fr auto`, padding-top 40: mark 44px + "Civitas Canada" Newsreader 26px 500 + description 16px/1.6 `rgba(242,238,230,.75)` max 520px | links in 2 columns, 11px 700 .14em uppercase `rgba(242,238,230,.75)`, hover `#F7F5F0`. Bottom row 44px below, hairline, mono 10px .16em uppercase `.55`: "Sources, methods and corrections remain public." | "Independent · Non-partisan · Canada".

## Components
- **Ink stamp** ("Verified · Updated daily"): container rotated −6°. Ghost ring: absolute, inset `4px -4px -4px 4px`, 2px border `rgba(224,74,88,.3)`, `filter:blur(.7px)`. Bloom: absolute inset −10, `radial-gradient(closest-side,rgba(224,74,88,.22),transparent)` blurred 10px. Stamp: padding 12px 18px, 2px border `#E04A58`, radius 3, inner rule `outline:1px solid rgba(224,74,88,.75); outline-offset:-7px`, mono 11px 600 .22em uppercase `#E04A58`, text-shadow `0 0 1px rgba(224,74,88,.7), 0 0 10px rgba(224,74,88,.35)`, background `rgba(11,24,40,.45)`, uneven ink via `mask-image:radial-gradient(130% 110% at 35% 40%,#000 50%,rgba(0,0,0,.6) 78%,rgba(0,0,0,.9))`; `◆` 9px either side of the text.
- **Sheet**: full-width block, radius 6 on its raised edge, negative margin so it overlaps the previous sheet (−90 after oxblood, −6 between cream sheets), long warm shadow upward, grain.
- **Kicker column**: 200px wide, 1px red top rule, 18px padding-top, kicker text, mono index number 26px below.
- **Buttons**: radius 4 only. Primary on dark = cream fill; primary on cream = navy fill (`#17304A`, cream text); outline = 1px current ink at .35–.4 alpha. No pills, no gradients.

## Interactions & motion
- Easing everywhere: `cubic-bezier(.2,.7,.2,1)`; hover 160ms (existing); layout motion 480–640ms.
- **Sheets on scroll**: each sheet has `position:relative` and `z-index` increasing downward, so it pulls from under the previous one naturally. Optional parallax: previous sheet's content translates −24px as the next sheet covers it (scroll-driven, `animation-timeline: view()` where supported; otherwise none).
- **Edge index**: active state via IntersectionObserver; click = smooth scroll to sheet.
- **Ticker**: 60s linear marquee, pause on hover, off under reduced motion.
- **Search sheet**: on focus the back sheet slides 4px further out (translate 16px, 240ms); results rows fade in 40ms stagger.
- **Feature strip**: native horizontal scroll with snap; card lift on hover `translateY(-4px)`, shadow deepens.
- **Page change** (route transition): outgoing page slides left off the desk (−6%, opacity 0, 480ms); incoming page arrives from the right as a fresh sheet; the sheet header strip ("SHEET 01 · OFFICIALS") is the shared element that grows into the page title. Nav and edge index do not move. Implement with the View Transitions API (`document.startViewTransition`) where available; fall back to a 240ms cross-fade.
- **Focus**: 2px `#E04A58` outline offset 2px on dark; `#AF1D2B` on cream.

## Responsive
- ≥1280: as specified. 1024–1279: side padding 40; hero H1 84px; kicker column 160px.
- <1024: kicker column becomes a row above its section; search grid stacks (H2, then sheet full width); feature strip stays horizontal; process timeline 2×2; edge index hidden; nav collapses to mark + "Menu" (reuse the existing `Sheet` component for the drawer).
- <640: H1 56px, no italic indent; ticker font 11px; stats 2×2 at 44px numerals; stamp hidden.

## State
- Nav: active route. Edge index: active sheet id. Search: query string; results from `usePublicIndex`. Ticker/strip: none. Route transition: pending flag while View Transition runs.

## Identity (7a)
- **Primary mark** (open form): five horizontal rules + one square, viewBox 48. Long rules y=12 (x 12→36) and y=36 (x 12→30) at stroke 3.8; short rules y=18/24/30 (x 12→20) at stroke 2.2; full stop 3.8×3.8 at (32.4, 34.1). Rules take the ink of the ground (navy on paper, cream on dark); the full stop is always the accent (`#AF1D2B` on paper, `#E04A58` on dark). Files: `brand/mark-*.svg`.
- **App icon / favicon** (the only place a plate is allowed): Record Red plate, radius 10/48 (favicon 8/48), rules **knocked out** (mask), hairline highlight inset 0.75. Favicon strokes thicken to 4.5 / 3. Files: `brand/app-icon.svg`, `brand/favicon.svg`.
- **Seal**: 120 viewBox; outer ring r57 1.6px, inner ring r37 1px dashed `1.2 2.4`; a navy pass offset (1.6,1.4) at .45 opacity under the cream pass; ring text "CIVITAS CANADA · THE PUBLIC RECORD · " IBM Plex Mono 8.4px letter-spacing 1.9 on a r48 path; monogram centred at .75 scale. Used rotated −5° for stamps, corrections, exports. Files: `brand/seal-*.svg`.
- **Lockups**: horizontal — mark 48 at the wordmark's cap height, 16px gap, wordmark Newsreader 500 28px −.02em, descriptor mono 10px .3em uppercase; compact (mark 28 + wordmark 20, no descriptor under 24px); stacked — left-aligned, never centred. Lockup SVGs use live text; outline the type before shipping raster or print.
- Rules: clear space = one long rule; minimum 16px; never rotate (seal excepted, −5°); no outline versions; one ink.

## Assets
- `brand/` SVGs above. `brand/grain.svg` texture tile. Fonts from Google Fonts (Newsreader, Public Sans, IBM Plex Mono) — self-host for production.
- Icons: Lucide (already in the repo) — search, arrow-right, shield-check.

## Files
- `reference/Civitas Visual Directions.dc.html` + `reference/support.js` — the design canvas (build **4a** and **7a**; everything else is history).
- `tokens/civitas-tokens.css` — token proposal.
- `brand/*.svg` — identity assets.
