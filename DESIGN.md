# Design

Visual system for the IMARCAL institutional site. Tokens live in `src/app/globals.css` (`@theme`).

## Theme

Scene: a paint-factory buyer at an office desk in daylight, or a farmer on a phone outdoors, judging whether IMARCAL can carry their volume. Light, high-contrast, photographic. Base is **calcita**, the warm white of the product itself; whole sections switch to **floresta** (deep brand green) for weight. Orange is a signal, never a background for body text.

Color strategy: **Committed**. Deep green carries 30–50% of each long page through full-bleed sections; orange stays under 10%.

| Token | Value | Use |
|---|---|---|
| `calcite` | `oklch(0.968 0.006 100)` | page background |
| `calcite-2` | `oklch(0.935 0.009 100)` | panels, image placeholders |
| `ink` | `oklch(0.235 0.03 172)` | text on light |
| `ink-soft` | `oklch(0.43 0.025 172)` | secondary text on light |
| `green` | `#005949` (brand) | buttons, links, accents |
| `forest` | `oklch(0.295 0.055 173)` | dark sections |
| `forest-deep` | `oklch(0.215 0.04 173)` | footer, 3D stage |
| `mint` | `#CDE4E0` (brand secondary) | tints, text on forest |
| `orange` | `#F26E36` (brand) | marks, indices, focus, marquee band |

## Typography

One family chosen for voice: **Archivo** (variable `wght` + `wdth`). Expanded cuts give the industrial mass of the IMARCAL wordmark; normal width keeps body text readable.

- Display: `wdth` 118, weight 600, tracking −0.035em, leading 0.92. `clamp(3.1rem, 8.6vw, 9rem)`.
- H2: `wdth` 112, weight 600, `clamp(2.2rem, 4.6vw, 4.6rem)`, leading 0.98.
- H3: `wdth` 108, weight 600, `clamp(1.4rem, 2vw, 2rem)`.
- Body: `wdth` 100, weight 400, 1.0625rem / 1.65, max 68ch.
- Label: `wdth` 115, weight 600, 0.72rem, uppercase, tracking 0.16em. Index numbers (`01`, `02`) in orange.

## Layout

12-column grid, max width 1520px, gutters `clamp(1.25rem, 4vw, 3.5rem)`. Section rhythm varies: hero sections 100svh, standard sections `clamp(6rem, 12vw, 11rem)` vertical padding, tight groupings inside. Thin hairlines (`green` at 14–18%) structure lists and indices. Asymmetric splits (7/5, 5/7, 4/8) instead of centered stacks.

## Components

- **Button**: solid green (on light) or calcite (on dark), square-ish radius 2px, label + arrow that shifts on hover. Ghost variant with 1px border.
- **Section label**: orange index + uppercase label + hairline.
- **Media**: `next/image` inside a frame; when no file exists it shows a calcite-2 placeholder with the slot name, so real photos can be dropped in later.
- **Marquee**: orange band with product names and granulometrias.
- **Mineral scene** (home, Estrutura): three.js, a limestone block that fractures into granules and powder as the visitor scrolls. Only 3D moment on the site, plus its powder variant on the Micronizado page.

## Motion

Lenis smooth scroll + GSAP ScrollTrigger. Ease-out expo/quart only. Reveals: 24px fade-up per block (never per word). Images: clip reveal + slight scale settle. Everything disabled under `prefers-reduced-motion`.
