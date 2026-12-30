# Design System Specification — MOPME Civic Portal

> Exact tokens extracted from `styles.css` (`:root`, `html[data-theme="dark"]`, and `html.high-contrast`).

## 1. Color Tokens

### Light Theme (`:root`)
| Token | Hex / Value | Usage |
|-------|-------------|-------|
| `--bg-paper` | `#F7F5EE` | Primary archival paper canvas |
| `--bg-stone` | `#EFECE2` | Alternating band & KPI ledger surface |
| `--bg-subtle` | `#E6E1D4` | Subtle tinted containers |
| `--bg-white` | `#FFFFFF` | Cards, inputs, primary hero CTA |
| `--bg-forest` | `#0A2918` | Dark band & footer base |
| `--bg-forest-deep` | `#061B10` | Top ribbon, live ticker, PDF bar |
| `--ink-1` | `#111C15` | Primary heading & body ink |
| `--ink-2` | `#3F5046` | Secondary body ink |
| `--ink-muted` | `#55665B` | Meta, labels, placeholders |
| `--ink-on-dark` | `#F7F5EE` | Primary ink on forest/emerald surfaces |
| `--ink-on-dark-2` | `#C8D6CD` | Secondary ink on dark surfaces |
| `--brand` | `#0A4D27` | Primary deep forest-emerald accent |
| `--brand-hover` / `--brand-deep` | `#073A1D` | Hover & strong brand emphasis |
| `--brand-tint` | `#E5EFE8` | Soft green badge/hover tint |
| `--brand-tint-2` | `#CFE2D5` | Stronger green tint |
| `--line` | `#DCD7C9` | Default hairline divider |
| `--line-strong` | `#C5BFAF` | Control & card border |
| `--crimson` | `#C8102E` | Live dot, highlight tag, flag sun |
| `--crimson-bg` | `#FDEEEF` | Crimson alert tint |
| `--amber` | `#B45309` | Focus/warning semantic accent |
| Focus Ring (Dark Bands) | `#FDE047` | Keyboard `:focus-visible` outline |

### Forest-Civic Dark Theme (`html[data-theme="dark"]`)
| Token | Value |
|-------|-------|
| `--bg-paper` | `#0A140F` |
| `--bg-stone` | `#0F1D16` |
| `--bg-subtle` | `#16291F` |
| `--bg-white` | `#13231B` |
| `--bg-forest` | `#082315` |
| `--bg-forest-deep` | `#04130B` |
| `--ink-1` | `#EDF5F0` |
| `--ink-2` | `#B8CEC0` |
| `--ink-muted` | `#8AA596` |
| `--brand` | `#137A42` |
| `--brand-hover` | `#189652` |
| `--brand-deep` | `#6EE7A8` |
| `--crimson` | `#F87171` |
| `--amber` | `#FBBF24` |

### High Contrast Mode (`html.high-contrast`)
- Surfaces: `#FFFFFF` (light bands) / `#000000` (hero, gallery, sub-hero, ribbon, footer).
- Text: `#000000` on white / `#FFFFFF` on black.
- Borders: `1.5px solid #000000`; decorative overlays (`::before`/`::after`) disabled.

### Hero Gradient & Texture
- `.civic-hero`: `linear-gradient(130deg, #0A3622 0%, #073A1D 38%, #0A4D27 100%)`
- White Jamdani diamond SVG tile (`64×64`, `opacity: 0.09`) + warm radial sunlight glow (`radial-gradient(circle 620px at 88% 8%, rgba(254, 243, 199, 0.22) 0%, transparent 68%)`).

## 2. Typography (Self-Hosted via `fontpool`)
| Role | Family | Weights | Source |
|------|--------|---------|--------|
| Display / Headings | `Cabinet Grotesk` | `500`, `700` | Fontshare (local `.woff2`) |
| Body / UI Sans | `Public Sans` | `400`, `500`, `600`, `700` | Fontshare (local `.woff2`) |
| Bengali Script | `Hind Siliguri` | `400`–`700` (+ `noto-sans-bengali-digits.woff2`) | Fontsource (local `.woff2`) |
| Memo / Dates / Data | `IBM Plex Mono` | `400`, `500`, `600` | Fontsource (local `.woff2`) |

Observed desktop scale:
- Hero `H1` (`index.html`): `70.4px` / `70.4px` LH (`700`)
- Archive `H1` (`notices.html`): `52px` / `54.08px` LH (`700`)
- Body: `16px` / `25.28px` LH (`400`)
- Small / Meta: `14px` / `13px` / `12px`

## 3. Spacing, Radii & Elevation
- Container max: `min(1360px, 92vw)` (`1380px` at `>= 1680px`)
- Container X-padding: `clamp(1.25rem, 3.8vw, 3rem)`
- Section Y-padding: `clamp(3.75rem, 6vw, 5.75rem)`
- Grid gap: `clamp(1.25rem, 2.2vw, 2rem)`
- Radii: `--r-sm: 4px`, `--r-md: 6px`, `--r-lg: 8px`, `--r-pill: 999px`
- Elevation: subtle hairline borders on flat bands; layered shadows on floating popups (`#a11y-pop`), dropdowns (`.dd-menu`), and `.hero-scene` (`0 20px 44px rgba(1, 30, 12, 0.30)`).
