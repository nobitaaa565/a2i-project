# Screen Inventory — MOPME Civic Portal (Root Project)

> Scope: Root project only (`index.html`, `notices.html`, `notice-pdf.html`). Excluded per instruction: `hero-experiment/` and `mopme-v2/`.

## 1. Application Routes

| ID | Screen / Route | Source File | Purpose | Desktop (`1440×900`) | Tablet (`768×1024`) | Mobile (`390×844`) |
|----|----------------|-------------|---------|---------------------|---------------------|--------------------|
| S-01 | **Home Portal** | `index.html` | Primary bilingual citizen gateway: utility ribbon, sticky navbar, hero with students photo, KPI ledger, live updates ticker, persona Quick Access, Ministry Leadership (4 cards), Notice Board, Directory, Activities Gallery, Helplines, Subordinate Agencies, Shaheed Minar footer | `1440 × 5661 px` | `768 × 6788 px` | `390 × 6475 px` |
| S-02 | **Notices & Official Circulars Archive** | `notices.html` | Full searchable/filterable ledger of 24 official documents with category & issuing wing filters, sort, date range, page size, pagination, and Open/Download PDF actions | `1440 × 2350 px` | `768 × 2608 px` | `390 × 2751 px` |
| S-03 | **Official PDF Viewer** | `notice-pdf.html?id=n-01` | Client-side rendered official notice PDF preview with filename toolbar, zoom (`55%–180%`), Print, and Download PDF (`%PDF-1.4` Blob) | `1440 × 1278 px` | `768 × 1138 px` | `390 × 848 px` |

## 2. Overlays, Popups & Drawers

| ID | Overlay | Element ID | Trigger | Present On | Notes |
|----|---------|-----------|---------|------------|-------|
| O-01 | **Accessibility & Display Popup** | `#a11y-pop` | `#a11y-open` / `#a11y-fab` | `index.html`, `notices.html` | `role="dialog"`; text scaling (`A−/A/A+`), Light/Dark switch (`#a11y-theme-switch`), Monochrome, Invert, High Contrast, Big Cursor, Highlight Links, Highlight Headings, Reading Guide, Lite Mode, Read Aloud, NVDA download |
| O-02 | **Mobile Navigation Drawer** | `#mob-drawer` | `#mob-open` (`<= 959px`) | `index.html`, `notices.html` | `role="dialog"`; slide-over nav links, search, and mobile Light/Dark switch (`#mob-theme-switch`) |
| O-03 | **Mobile Filter Drawer** | `#mob-filter-drawer` | Filter button (`<= 720px`) | `notices.html` | `role="dialog"`; bottom/side drawer replacing desktop `.notices-rail` with Sort, Date Range, Category, and Issuing Branch controls + Reset/Apply footer |
| O-04 | **Dynamic Bio / Detail Modal** | Generated via JS (`#bio-modal` / `.modal-card`) | Leadership card / Directory action | `index.html` | Displays full officer biography or expanded directory links when opened |

## 3. Theme & Language States

Every route supports:
- **Language**: English (`lang="en"`, default) and Bengali (`lang="bn"`, persisted in `localStorage` under `mopme_lang_v1`).
- **Color Theme**: Light Paper (`#F7F5EE`), Forest-Civic Dark (`html[data-theme="dark"]`, `#0A140F`), and WCAG High Contrast (`html.high-contrast`, pure `#FFFFFF` / `#000000`).
- **Text Scale**: `A−`, `A` (`1.0`), `A+` (updates `--font-scale`).
