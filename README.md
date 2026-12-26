# Ministry of Primary & Mass Education (MOPME) — UI/UX Redesign

A citizen-first, accessible, bilingual (`EN / বাংলা`) redesign of the **Ministry of Primary and Mass Education, Government of the People's Republic of Bangladesh** (`mopme.gov.bd`), built for the **a2i UI Design Challenge Competition**.

## Pages Included
- **Homepage (`index.html`)** — Single-line Bangladesh National Portal office switcher, sticky navbar with scrolled emerald water-drop transition, bespoke animated Bengal Delta Primary Schoolhouse SVG (auto 5s weather cycle + low-end device offscreen auto-pause), analog odometer KPI counters, Live Updates bar, personalized Quick Access (`Recently Visited` + persona categories), compact Notice Board, 13-section Services & Public Disclosures directory, Ministry Leadership auto-slideshow, 23-number Emergency Contacts, Subordinate Agencies, and official minimal footer.
- **Notices & Official Circulars (`notices.html`)** — Left multi-select Browse by Category & Issuing Branches rail, live search, sorting (`Newest / Oldest / Title A–Z`), date range duration filter (`From – To`), per-page view count selector (`10 / 20 / 50`), pagination, and real PDF download.
- **Official PDF Viewer (`notice-pdf.html`)** — Standalone new-tab PDF viewer displaying the generated A4 official notice document with zoom, print, and `%PDF-1.4` download controls.

## Design System & Accessibility
- **Palette:** Civic Emerald (`#028533`) paired with Warm Archival Monograph surfaces (`#F6F4EC`, `#F1ECE0`, `#FFFFFF`) and subtle Bengali Jamdani geometric watermarking.
- **WCAG 2.1 AA Accessibility:** Draggable magnetic edge-snapping Accessibility FAB + compact popover featuring text scaling (`A− / A / A+`), Monochrome, Invert Colors, true `#FFFFFF/#000000` High Contrast mode, Big Cursor, Highlight Links, Highlight Headings, Reading Guide, auto low-bandwidth/low-RAM `Lite Mode`, bilingual `Read Aloud`, and NVDA link.
- **Responsive & Bilingual:** Zero horizontal overflow verified across Desktop (`1440×900`) and Mobile (`390×844`) in both English and বাংলা (`Noto Sans Bengali`).
