# Component Inventory — MOPME Civic Portal

> Inventory extracted directly from `index.html`, `notices.html`, `notice-pdf.html`, `styles.css`, `app.js`, and `notices.js`.

## 1. Navigation & Chrome
| Component | Selector | Variants / States | Where Used |
|-----------|----------|-------------------|------------|
| Top Utility Ribbon | `.top-ribbon` | Desktop (full switcher + `A−/A/A+` + Dark + Accessibility + বাংলা), Tablet (compact), Mobile (brand + a11y + বাংলা) | S-01, S-02 |
| National Portal Office Switcher | `.portal-bar`, `.c-select` | Collapsed, Open listbox, Selected | S-01, S-02 |
| Sticky Navbar | `.navbar` | Default (light glass), Scrolled (`.is-scrolled`), Dark mode | S-01, S-02 |
| Nav Dropdown Menu | `.dd`, `.dd-menu` | Hidden, Hover/Focus vertical stack (`flex-direction: column`) | S-01, S-02 |
| Portal Search Input | `.search-box`, `.sug-list` | Idle, Focus, Autocomplete open | S-01, S-02 |
| Mobile Menu Trigger | `.mob-menu-trigger` | Hidden (`>959px`), Visible (`<=959px`) | S-01, S-02 |
| Footer & Shaheed Minar Skyline | `.footer-skyline`, `#bd-footer-svg`, `.site-footer` | Light daylight skyline, Dark night skyline, High-contrast monochrome | S-01, S-02 |

## 2. Hero & Data Display
| Component | Selector | Variants / States | Where Used |
|-----------|----------|-------------------|------------|
| Civic Hero Banner | `.civic-hero` | Desktop (2-col grid + emerald Jamdani gradient + warm glow), Tablet (stacked), Mobile (full-bleed photo + dark scrim) | S-01 |
| Hero Photo Frame | `.hero-scene` | Framed card (`assets/hero-students.jpg`) on desktop/tablet; full-bleed hero backdrop on mobile | S-01 |
| Sub-Hero Banner | `.sub-hero` | Title + lead + 2-stat summary box (`24` bulletins, `24 Dec 2026`) | S-02 |
| KPI Stat Ledger | `.hero-ledger-bar`, `.hero-kpis`, `.kpi` | 3-column hairline bar with animated odometer (`65,566+`, `384,000+`, `64 Districts`) | S-01 |
| Live Updates Ticker | `.live-ticker` | Running marquee, Paused (`.is-paused`) | S-01 |

## 3. Cards, Lists & Actions
| Component | Selector | Variants / States | Where Used |
|-----------|----------|-------------------|------------|
| Buttons | `.btn`, `.ts-button` | `.btn-light` (primary on dark / brand on light), `.btn-primary`, `.btn-outline`, `.btn-ghost`, `.act-btn`, `.act-btn.is-pdf` | All |
| Persona Filter Tabs | `.persona-pills`, `.persona-btn` | `Teachers`, `Parents & Students`, `Officers & Citizens` (with sliding active indicator) | S-01 |
| Quick Access Service Card | `.p-card` | Icon badge + title + external arrow; Light/Dark hover | S-01 |
| Leadership Card | `.lead-slide` | 4-up grid desktop (`assets/minister.jpg`, `assets/state-minister.jpg`, `assets/secretary.jpg`, `assets/director-general.jpg`), 2-up tablet, horizontal swipe mobile | S-01 |
| Notice / Archive Row | `.b-row`, `.arch-row`, `.archive-row` | Date/dot + title + category/size meta + `Open` + `Download PDF` | S-01, S-02 |
| Directory Card | `.dir-card` | Icon badge + section title + links + expandable `.dir-more-btn` | S-01 |
| Activities Photo Gallery | `.gallery-card` | 2-col image+caption desktop, stacked tablet/mobile, Play/Pause, Prev/Next, dots | S-01 |
| Helpline Chip / Expandable List | `.help-chip`, `.help-more-list` | Core emergency numbers (`333`, `999`, `102`) + collapsible directory | S-01 |
| Subordinate Agency Tile | `.ag-tile` | Logo/badge + agency name + external link (`DPE`, `BNFE`, `NAPE`, `CPEIMU`, `SKT`) | S-01 |

## 4. Form & Filter Controls
| Component | Selector | Variants / States | Where Used |
|-----------|----------|-------------------|------------|
| Rail Filter Card | `.rail-filter-card` | Category (`All 24`, `Notices 8`, `Circulars 7`, `Office Orders 6`, `News & Tenders 3`) & Issuing Branch (`All 24`, `Administration-1 7`, `School-2 & Transfers 5`, etc.) | S-02 |
| Archive Filter Bar Card | `.filter-bar-card` | Keyword search input, Sort dropdown (`.c-select.is-light`), Date range (`mm/dd/yyyy`) | S-02 |
| Pagination Bar | `.pagination`, `.pg-btn` | Default, Active (`aria-current="page"`), Disabled | S-02 |
| PDF Toolbar | `.pdf-bar`, `.pdf-btn` | Filename, Zoom `−` / `100%` / `+`, `Print`, `Download PDF ↓` | S-03 |

## 5. Accessibility & Overlays
| Component | Selector | Variants / States | Where Used |
|-----------|----------|-------------------|------------|
| Accessibility FAB | `#a11y-fab` | Floating button with active feature count badge (`#a11y-fab-count`) | S-01, S-02 |
| Accessibility Popup | `#a11y-pop` | Header + font size controls + theme toggle switch + 2-col option tile grid | S-01, S-02 |
| Theme Switch | `.theme-switch` | Light (`aria-checked="false"`), Dark (`aria-checked="true"`) | S-01, S-02 |
| Mobile Nav Drawer | `#mob-drawer` | Closed, Open with scrim + links + Light/Dark toggle | S-01, S-02 |
| Mobile Filter Drawer | `#mob-filter-drawer` | Closed, Open with scrim + filter controls + Reset/Apply footer | S-02 |
