# Design

<!-- impeccable:design-schema 1 -->

## World

Night-atelier precision. Near-black graphite ground, one committed cobalt-blue
accent carried at page scale (headline glow, dividers, hover states, icon
strokes, CTA), off-white body text tinted blue-gray for secondary content.
Refuses the black+gold "luxury auto-detailing" cliché in favor of an
instrument-panel register: contrast-driven display serif for headlines,
clean geometric sans for body, monospace reserved for genuine data (ratings,
counts, spec-like service tags).

## Palette

- `graphite-950` `#08090b` — page ground.
- `graphite-900` `#0c0d10`, `graphite-850` `#111318` — panel/section fills.
- `graphite-800` `#171a20`, `graphite-700` `#22262e` — borders, dividers (used at low opacity, e.g. `border-white/8`).
- `cobalt-500` `#2e6bff` — primary accent (CTA fill, icon strokes, stars).
- `cobalt-400` `#5586ff` — accent on dark hover states, headline highlight word.
- `cobalt-300` `#7fa8ff` / `cobalt-200` `#b3caff` — link hover, glow highlights.
- `mist-50` `#f5f6f8` / `mist-100` `#e6e9f0` — primary text on dark.
- `mist-300` `#9ba6bf` / `mist-400` `#7c879e` — secondary text, tinted blue-gray (never plain gray, per contrast rule).

Color strategy: **Committed** — cobalt is not a scattered accent; it owns
headline emphasis, every primary CTA, every hover state, and the section
rating iconography.

## Typography

- Display: **Bodoni Moda** (`font-display`) — high-contrast Didone, the
  thick/thin stroke reads as a specular highlight on brushed metal/chrome.
  Used for all headings (`h1`–`h3`) and the wordmark.
- Body: **Manrope** (`font-sans`, default body font) — clean geometric sans
  for paragraphs, nav, buttons.
- Data: **IBM Plex Mono** (`font-mono`) — reserved for actual measurements:
  rating value/count, service subtitle tags (INSULFILM, PAINT PROTECTION
  FILM), postal code. Never used as generic "technical" decoration.

Tracking floor `-0.04em` on display headlines (`tracking-tightest`).

## Components

- **Header**: fixed, transparent over the hero, becomes `graphite-950/80` +
  `backdrop-blur-md` with a hairline border past 24px scroll. Wordmark is a
  typographic "CARRARO" with the second R in cobalt — a placeholder for a
  future SVG/image logo swap (see README).
- **Hero**: full-bleed section with the real atelier photo
  (`oficina-atelier.png`) as background — right-weighted crop, faded to solid
  graphite on the left where the headline sits, radial cobalt glow layered
  on top, a once-only diagonal light-sweep across the headline on mount
  (signature entrance, not a hover gimmick), a floating glass rating pill
  (border + `bg-white/[0.04]` + blur), dual CTA (WhatsApp filled / Ver
  Serviços outlined).
- **About**: institutional paragraph left, differentiators as a divided list
  (icon + heading inline, hairline dividers) — deliberately not a card grid,
  to avoid the generic icon-card-grid template.
- **Gallery**: real storefront photography (BMW/Audi/Honda at the shop
  entrance) in the same bento treatment as Services — one featured wide tile
  plus two smaller ones — reusing the site's established asymmetric-grid
  language instead of introducing a new uniform photo-grid pattern.
- **Services**: bento grid (`grid-flow-dense`, mixed `col-span`/`row-span`)
  — Insulfilm and PPF get larger tiles with a mono subtitle tag; the other
  four are smaller. Sizes are meaningfully different, not a uniform grid.
  Hover: border brightens to `cobalt-500/50`, a soft cobalt glow blooms from
  the corner.
- **Testimonials**: horizontal snap-scroll row of real, named Google
  reviews — never a static 3-across grid, since there are 10 real quotes to
  carry.
- **Location**: two-panel split — info panel (address, hours, "Como
  chegar") + embedded Google Maps iframe, desaturated (`grayscale
  invert-[0.92] contrast-[0.9]`) to match the dark world instead of sitting
  as a bright white rectangle.
- **Footer**: three-column contact block, wordmark repeated, copyright.

## Motion grammar

Exponential ease-out (`[0.16, 1, 0.3, 1]`) throughout. Sections reveal on
scroll via `whileInView` fade+rise (`y: 20–28px → 0`), once only
(`viewport={{ once: true }}`), staggered by ~0.06–0.08s within a group. The
hero headline carries the one authored signature moment (the light-sweep);
every other section uses the same restrained fade+rise so the hero's moment
stays memorable instead of being diluted by repetition.

## Refused (by design, not oversight)

- No kicker/eyebrow label above any heading.
- No gradient-filled text — emphasis comes from the cobalt color swap on one
  word/letter, or weight/size, never a text gradient.
- No hard offset shadows — all shadows carry blur (`shadow-glow`,
  `shadow-card`).
- No same-size icon+heading+text card grid as a page-level structure —
  About uses a divided list; Services uses a bento grid.
- No section numbers (01/02/03).

## Motion grammar (update)

Scroll itself is smoothed via Lenis (`src/hooks/useLenis.js`), exponential
ease-out, with anchor-link clicks intercepted to scroll with a header-height
offset instead of a hard jump. Respects `prefers-reduced-motion` (skips
Lenis entirely, falling back to native jump + `scroll-padding-top`).

## Known gaps (ship-blocking before launch, not a build defect)

- Real photography now in place (`public/images/`) but unoptimized —
  straight PNG screenshots, ~2.5 MB total. Compress/convert to WebP before
  launch (see README).
- No image logo yet — wordmark is typographic (now solid cobalt in header
  and footer), structured for an easy swap.
