---
name: Shrinked Links
description: Dark-first link-shortening dashboard with visitor-first analytics.
colors:
  signal-amber: "oklch(82.8% 0.189 84.429)"
  amber-ink: "oklch(0.205 0 0)"
  carbon: "oklch(0.145 0 0)"
  graphite: "oklch(0.205 0 0)"
  graphite-raised: "oklch(0.269 0 0)"
  chalk: "oklch(0.985 0 0)"
  ash: "oklch(0.708 0 0)"
  hairline: "oklch(1 0 0 / 10%)"
  hairline-strong: "oklch(1 0 0 / 15%)"
  danger: "oklch(0.704 0.191 22.216)"
  focus: "oklch(0.556 0 0)"
typography:
  display:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: "1"
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: "2rem"
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: "1.375"
    letterSpacing: "0em"
  body:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5"
    letterSpacing: "0em"
  label:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.25"
    letterSpacing: "0em"
  mono-label:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: "1.333"
    letterSpacing: "0em"
  wordmark:
    fontFamily: "Geist Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    letterSpacing: "-0.05em"
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.signal-amber}"
    textColor: "{colors.amber-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "32px"
  button-outline:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.chalk}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "32px"
  button-destructive-icon:
    backgroundColor: "oklch(0.704 0.191 22.216 / 10%)"
    textColor: "{colors.danger}"
    rounded: "{rounded.lg}"
    width: "32px"
    height: "32px"
  input:
    backgroundColor: "oklch(0.205 0 0 / 30%)"
    textColor: "{colors.chalk}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "4px 10px"
    height: "32px"
  card:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.xl}"
    padding: "16px"
  chip-meta:
    backgroundColor: "{colors.graphite-raised}"
    textColor: "{colors.ash}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.md}"
    padding: "4px 8px"
---

# Design System: Shrinked Links

## Overview

**Creative North Star: "The Night Ledger"**

The Night Ledger treats Shrinked as a quiet after-hours ledger for link traffic: near-black paper, hairline rules, mono timestamps, and a single warm Signal Amber lamp that marks where attention or action belongs. The interface is a matte precision instrument, not a glass showcase — surfaces sit flat, edges are drawn with 1px borders and rings, and ornament never competes with a User's visitor data.

Voice and chrome share one temperament: terse, exact, and lightly playful in copy, restrained everywhere else. Geist Sans carries the words and headlines; Geist Mono carries anything the product wants read as data — shortcodes, URLs, timestamps, counts. The build is a Next.js App Router app styled with Tailwind CSS v4 tokens in `app/globals.css` and shadcn-style primitives in `components/ui`, with Lucide React icons.

Confirmed anti-references: gradient/glass SaaS landing pages, colorful consumer-app palettes, corporate-blue admin dashboards, and maximalist template clutter.

**Key Characteristics:**
- Dark-first neutral ramp from Carbon to Chalk; no light theme is implemented
- One accent — Signal Amber — reserved for primary actions, links, and live/technical data
- Hairline borders and rings define surfaces; shadows appear only on floating overlays
- Compact 8px-radius controls and square icon row actions
- Geist Sans for voice, Geist Mono for technical and data values
- Quiet motion: color transitions and a 1px press shift

## Colors

A neutral near-black ramp lit by one warm amber.

### Primary

- **Signal Amber** (`oklch(82.8% 0.189 84.429)`, `#ffb900`): Primary buttons, link emphasis, the logo icon glyph, and the landing hero's short-link specimen. Text placed on it uses **Amber Ink** (`oklch(0.205 0 0)`).

### Neutral

- **Carbon** (`oklch(0.145 0 0)`, `#0a0a0a`): Page background (`--background`).
- **Graphite** (`oklch(0.205 0 0)`, `#171717`): Cards, popovers, and sidebar surfaces; also primary text on amber.
- **Graphite Raised** (`oklch(0.269 0 0)`, `#262626`): Secondary, muted, and accent surfaces — chips, empty-state icon tile, auth logo tile, and row-hover fills at 50%.
- **Chalk** (`oklch(0.985 0 0)`, `#fafafa`): Primary foreground text.
- **Ash** (`oklch(0.708 0 0)`, `#a1a1a1`): Muted descriptions, metadata, placeholders, and footer credit.
- **Hairline** (`oklch(1 0 0 / 10%)`): Borders on cards, headers, footers, tables, and separators.
- **Hairline Strong** (`oklch(1 0 0 / 15%)`): Input borders.
- **Focus Gray** (`oklch(0.556 0 0)`, `#737373`): Focus border and 3px focus ring at 50% opacity.

### Danger

- **Danger** (`oklch(0.704 0.191 22.216)`, `#ff6467`): Destructive icon buttons (10% fill, 20% on hover), validation errors, and invalid input rings.
- Form success feedback currently uses Tailwind `green-400` text outside the token set.

**The One Lamp Rule.** Signal Amber is the only chromatic accent in the UI; reserve it for primary actions, links, and technical emphasis. Never introduce a second accent hue.

## Typography

**Display / Body / Label-Mono Fonts:** Geist Sans (loaded via `next/font/google` as `--font-geist-sans`) for UI, headings, and the wordmark; Geist Mono (`--font-geist-mono`) for technical labels, shortcodes, URLs, timestamps, and the footer. `--font-heading` aliases `--font-geist-sans`, so headings and body share one family and differ by weight, size, and tracking.

### Hierarchy

- **Display** (700, `3rem` on mobile → `4.5rem` at `md` → `6rem` at `xl`, line-height 1, tracking `-0.025em`): Landing hero headline only ("make your links less.").
- **Headline** (600, `1.5rem`, line-height 2rem, tracking `-0.025em`, `font-heading`): Page titles such as "Visitors" on the Link detail page.
- **Title** (500, `1rem`, line-height snug): Card titles and empty-state titles (empty-state titles drop to `0.875rem`).
- **Body** (400, `1rem`, line-height `1.5`; the landing paragraph steps up to `1.125rem` at `md`): Supporting copy, set in Ash when secondary.
- **Label / Controls** (500, `0.875rem`; input text `1rem` on mobile, `0.875rem` at `md`): Buttons, labels, inputs, and table text.
- **Mono data label** (Geist Mono, `0.75rem`; footer uses `0.875rem`): Meta chips, shortcodes, timestamps, IPs, and the auth wordmark.
- **Wordmark** (600, `1rem`, tracking `-0.05em`): "shrinked." in the landing header; the footer repeats it semibold in mono.

**The Mono Is Data Rule.** If a value is machine-generated or machine-readable — shortcode, URL, visitor count, timestamp, IP, device descriptor — set it in Geist Mono. Prose and actions stay in Geist Sans.

## Layout

- **Page container:** `mx-4 md:mx-auto md:max-w-2xl xl:max-w-6xl` — 16px side margins on mobile, a centered 672px column from `md`, widening to 1152px at `xl`. Shared by landing, dashboard, and Link detail.
- **Auth layout:** full-viewport centered column (`min-h-dvh`, `gap-8`, `p-4`) with a 384px form column and logo tile above.
- **Vertical rhythm:** 32px between major sections (`space-y-8`), 16px inside groups (`space-y-4`, `gap-4`), and 8px between field elements. Chrome bars use 24px vertical padding (landing header, footer) or 16px (dashboard header).
- **Breakpoints:** Tailwind defaults; the app actively switches at `md` (768px) and `xl` (1280px).
- **Spacing unit:** 4px base; recurring steps are 4 / 8 / 16 / 24 / 32px.
- **Tables:** full-width, horizontally scrollable container with a 6px radius border; 40px header rows, 8px cell padding, 14px text; row actions sit in a right-aligned 4px-gap cluster of 32px icon buttons.

## Elevation & Depth

**Hairline flat.** Surfaces do not float; they are separated by 1px borders and `ring-1` outlines over the Carbon page background. Cards use `ring-1 ring-foreground/10` on Graphite; empty states use a dashed 1px Hairline border; tables wrap in a solid 1px border. Depth exists only for layers that leave the document flow: dropdown menus and submenus combine `shadow-md` / `shadow-lg` with a `ring-1 ring-foreground/10` hairline and 8px radius over Graphite.

**Shadow Vocabulary**
- **Overlay shadow** (`shadow-md` on dropdown content): `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`.
- **Submenu shadow** (`shadow-lg` on dropdown sub-content): `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`.

**The Hairline Before Shadow Rule.** Draw structure with 1px borders or rings first; if a surface stays in flow, it gets no shadow.

## Shapes

Corners are compact and consistent: 8px (`rounded-lg`) for buttons, inputs, and dropdown panels; 6px (`rounded-md`) for meta chips, skeleton blocks, table containers, and dropdown items; 12px (`rounded-xl`) for cards and empty states; 16px (`rounded-2xl`) only for the auth logo tile; full circles for avatars. Borders are always 1px hairlines. The signature form cue is the square icon button (24/28/32/36px, 8px radius) used for the dashboard row actions.

## Components

**Buttons** — Precision instrument controls: compact 32px default / 36px large height, 8px radius, 14px medium label, 16px icons, 6px gap, 10px horizontal padding (icon-side edge pulls in to 8px via `data-icon`).
- Primary: Signal Amber fill with Amber Ink text; hover drops fill to 80%; press shifts 1px down; focus-visible adds a 3px Focus Gray ring at 50%.
- Outline: Carbon fill, Hairline Strong border, Chalk text; hover fills Graphite Raised. Used for the dashboard row icon actions (copy, open, visitors).
- Secondary: Graphite Raised fill, Chalk text; hover blends 5% toward foreground.
- Ghost: transparent until hover fills the muted surface.
- Destructive: Danger text on 10% Danger fill (20% hover); reserved for delete actions behind a confirm prompt.
- Link: Signal Amber text with underline on hover.
- Icon sizes: 24 / 28 / 32 / 36px squares. Disabled: 50% opacity, no pointer events.

**Inputs & Fields** — 32px high, 8px radius, 1px Hairline Strong border, Graphite at 30% fill, 10px horizontal padding; placeholder Ash; text 16px mobile / 14px desktop. Focus-visible uses a Focus Gray border and 3px 50% ring. Invalid switches the border to Danger with a 3px Danger/20 ring. Fields stack with 8px gap; errors are 14px Danger text; success feedback is 14px `green-400` text beneath the input.

**Data Table** — Wrapped in a 6px-radius 1px Hairline border, full-width and horizontally scrollable. Headers are 40px tall, 14px medium Chalk, left-aligned except right-aligned count/date columns. Rows are separated by 1px hairlines, hover fills Graphite Raised at 50%, and transition colors. Cells are 8px-padded 14px text; technical values (IP, shortcode, timestamps) are mono, 12px in chips or inline. Row actions are a right-aligned cluster of square icon buttons: outline copy, outline open, outline visitors link, destructive delete.

**Meta Chips** — 6px-radius Graphite Raised pills with 8px horizontal / 4px vertical padding and 12px Geist Mono in Ash; used for the detail page's visitor count chip (with a 14px Users icon) and shortcode chip.

**Cards & Empty States** — Cards: Graphite surface, 12px radius, 16px padding (`--card-spacing`), `ring-1` hairline, optional footer on muted/50 with a top border. Empty states: centered dashed 1px Hairline border, 12px radius, 24px padding, 32px square icon tile (8px radius, Graphite Raised fill, 16px icon), 14px medium title, 14px Ash description.

**Auth Tile & Chrome** — The auth layout places a 48px `rounded-2xl` Graphite Raised tile with a 24px Signal Amber Link icon above a mono "Shrinked." wordmark. Dashboard chrome: right-aligned 32px circular avatar (Graphite Raised fill, Ash initials) opening a dropdown with a destructive "Signout" item. The landing header shows the "shrinked." wordmark left; the footer pairs ©2026 crusherlk (Ash) with the semibold wordmark in mono.

**Dropdown & Toaster** — Dropdown content sits on Graphite with a 1px hairline ring, 8px radius, 4px padding, 6px-radius 14px items, and 100ms fade/zoom/slide transitions; the toaster is pinned dark and top-center, mapped to popover tokens.

## Do's and Don'ts

### Do:
- **Do** keep Signal Amber as the single chromatic accent, using it for primary actions, links, and the logo glyph only.
- **Do** define in-flow surfaces with 1px Hairline borders or `ring-1 ring-foreground/10`, not shadows.
- **Do** set shortcodes, URLs, IPs, timestamps, visitor counts, and device descriptors in Geist Mono.
- **Do** use the shared page container (`mx-4 md:mx-auto md:max-w-2xl xl:max-w-6xl`) and 32px section rhythm.
- **Do** use 8px radius for controls and 12px radius for cards and empty states.
- **Do** give icon-only action buttons an `aria-label` (for example, `View visitors for <shortcode>`).

### Don't:
- **Don't** add a gradient hero, glassmorphism, glow effects, or floating 3D blobs.
- **Don't** introduce bright multi-hue palettes, pastel cards, or illustration-heavy surfaces.
- **Don't** drift toward a corporate-blue admin dashboard look or dense enterprise chrome.
- **Don't** use heavy shadows, thick borders, or busy ornament that competes with visitor data.
- **Don't** use Geist Mono for prose or Geist Sans for technical data values.
- **Don't** fabricate a light theme; the tokens are dark-only.
