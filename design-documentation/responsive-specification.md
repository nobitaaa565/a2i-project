# Responsive Specification — MOPME Civic Portal

> Exact breakpoints from `styles.css` and measured layout metrics from live headless Chromium audits.

## 1. Breakpoints in `styles.css`
| Line | Media Query | Primary Effect |
|------|-------------|----------------|
| L4302 | `@media (min-width: 1680px)` | Expands `--container-max` to `1380px` and widens hero gap |
| L4313 | `@media (max-width: 1180px)` | Compact laptop layout: hides `.hide-md`, shortens gov label, tightens nav & search |
| L4372 | `@media (max-width: 959px)` | **Tablet breakpoint**: hides `.main-nav`, shows `.mob-menu-trigger`, stacks hero vertically, 2-col grids |
| L4458 / L4920 / L6282 | `@media (max-width: 720px)` | **Mobile breakpoint**: hides `.search-box` & `.hide-sm`, switches hero photo to full-bleed backdrop behind dark scrim, hides `.notices-rail` in favor of `#mob-filter-drawer`, enforces `44px` tap targets |
| L4773 | `@media (max-width: 480px)` | Compact mobile button/action stacking |
| L4793 | `@media (max-width: 400px)` | Hides Accessibility button label text to prevent top-ribbon collision |
| L5898 | `@media (prefers-reduced-motion: reduce)` | Disables non-essential animations & transitions |

## 2. Measured Layout Matrix

### Home Portal (`index.html`)
| Element | Desktop (`1440×900`) | Tablet (`768×1024`) | Mobile (`390×844`) |
|---------|----------------------|---------------------|--------------------|
| Total height / overflow | `5661px` / `0` overflow | `6788px` / `0` overflow | `6475px` / `0` overflow |
| Navigation (`.main-nav` / `.mob-menu-trigger`) | `block` / `none` | `none` / `flex` (`Menu`) | `none` / `flex` (`Menu`) |
| Search Box (`.search-box`) | `flex` (`233px`) | `flex` (`233px`) | `none` (in drawer) |
| Hero `H1` | `70.4px` / `70.4px` | `34.4px` / `34.4px` | `41.34px` / `41.75px` |
| Hero Grid (`.hero-grid`) | 2 cols (`510px 655px`) | 1 col (`648px`) | 1 col full-bleed (`390px`) |
| Hero Photo (`.hero-scene`) | Framed right card (`655×409px`) | Framed below copy (`620×388px`) | Full-bleed darkened hero background (`390×433px`) |
| KPI Ledger (`.hero-kpis`) | 3 cols (`410px × 3`) | 3 cols (`216px × 3`) | 3 compact cols (`115px × 3`) |
| Quick Access (`.persona-grid`) | 4 cols (`307px × 4`) | 2 cols (`324px × 2`) | 2 compact cols (`159px × 2`) |
| Leadership (`.lead-track`) | 4 cols (`291px × 4`) | 2 cols (`316px × 2`) | Horizontal swipe carousel (`317px` viewport) |
| Directory (`.dir-grid`) | 3 cols (`383px × 3`) | 2 cols (`304px × 2`) | 1 col (`319px`) |
| Gallery (`.gallery-card`) | 2 cols (`708px 472px`) | 1 col (`648px`) | 1 col (`319px`) |

### Notices Archive (`notices.html`)
| Element | Desktop (`1440×900`) | Tablet (`768×1024`) | Mobile (`390×844`) |
|---------|----------------------|---------------------|--------------------|
| Total height / overflow | `2350px` / `0` overflow | `2608px` / `0` overflow | `2751px` / `0` overflow |
| Layout (`.notices-layout`) | 2 cols (`270px` rail + `919px` main) | 1 col (`648px`, rail stacked above) | Flex 1 col (`359px`) |
| Filter Rail (`.notices-rail`) | Visible (`270×538px`) | Visible stacked (`648×257px`) | Hidden (`display: none`; opens `#mob-filter-drawer`) |
| Archive `H1` | `52px` / `54.08px` | `32px` / `33.28px` | `32px` / `33.28px` |

### Official PDF Viewer (`notice-pdf.html`)
| Viewport | Scroll Width / Height | Overflow |
|----------|-----------------------|----------|
| Desktop (`1440×900`) | `1425px` / `1278px` | `false` |
| Tablet (`768×1024`) | `753px` / `1138px` | `false` |
| Mobile (`390×844`) | `390px` / `848px` | `false` |
