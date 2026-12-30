# MoPME Citizen Portal — Figma UI/UX Competition Deliverable

## 1. Project & Submission Overview

- **Project:** Ministry of Primary and Mass Education (MoPME) Citizen Portal
- **Figma File URL:** https://www.figma.com/design/aV01AEpx5WudABlVfSxqZL
- **Figma File Key:** `aV01AEpx5WudABlVfSxqZL`
- **Account / Plan:** `shishir0001@std.uftb.ac.bd` (Figma Education — Student, multi-mode variables enabled)
- **Single Source of Truth:** Root frontend application (`index.html`, `notices.html`, `notice-pdf.html`, `styles.css`, `app.js`, `notices.js`, and `assets/`).
- **Excluded Folders:** `hero-experiment/` and `mopme-v2/` (intentionally skipped).
- **Integrity Guarantee:** No original root frontend file was modified or damaged during the audit, wireframing, Figma build, or prototype verification.

---

## 2. Figma Document Structure (7 Pages)

The document is organized for rapid competition review, with **`07 - Interactive Prototype`** positioned first so judges land directly on the live prototype flows:

| Order | Page Name | Node ID | Purpose |
| :--- | :--- | :--- | :--- |
| 1 | `07 - Interactive Prototype` | `1:7` | Live clickable prototype, 3 flow starting points, 18 scrollable viewports, 21 overlays, and 23 in-place interactive component sets |
| 2 | `01 - Cover & Project Overview` | `0:1` | Competition cover frame, project summary, key highlights, and navigation index |
| 3 | `02 - Design System` | `1:2` | Multi-mode color tokens, typography scale, spacing/radius/elevation, and usage rules |
| 4 | `03 - Low Fidelity Wireframes` | `1:3` | Grayscale structural wireframes for Home, Notices, and PDF Viewer across Desktop, Tablet, and Mobile (`3:2`–`3:1971`) |
| 5 | `04 - High Fidelity Screens` | `1:4` | Pixel-faithful Desktop high-fidelity screens (`23:2`, `23:1202`, `23:2009`) and UI overlay states (`24:2`, `24:3`) |
| 6 | `05 - Responsive Designs` | `1:5` | Organized responsive sections: Desktop `1440px` (`24:132`), Tablet `768px` (`24:133`), and Mobile `390px` (`24:134`) |
| 7 | `06 - Component Library` | `1:6` | Reusable component sets, controls, cards, navigation bars, footers, modals, and hover/toast patterns (`2:13`–`20:48`) |

---

## 3. Repository Artifacts & Phase Breakdown

All generated documentation and grayscale wireframe HTML live in separate folders outside the original frontend:

- **`design-documentation/`**
  - [screen-inventory.md](./screen-inventory.md) — Complete route, section, and state inventory
  - [component-inventory.md](./component-inventory.md) — Catalog of UI components, controls, and overlays
  - [user-flows.md](./user-flows.md) — End-to-end citizen, educator, and archive user journeys
  - [design-system.md](./design-system.md) — Colors, typography, spacing, borders, radii, and shadows
  - [responsive-specification.md](./responsive-specification.md) — Breakpoints and Desktop/Tablet/Mobile transformations
  - [figma-competition-deliverable.md](./figma-competition-deliverable.md) — This submission summary
- **`figma-wireframes/`**
  - [index.html](../figma-wireframes/index.html) — Grayscale low-fidelity wireframe for Home
  - [notices.html](../figma-wireframes/notices.html) — Grayscale low-fidelity wireframe for Notices Archive
  - [notice-pdf.html](../figma-wireframes/notice-pdf.html) — Grayscale low-fidelity wireframe for Official PDF Viewer
  - [wireframe.css](../figma-wireframes/wireframe.css) — Neutral wireframe styling (no gradients, shadows, or decorative imagery)

### Design System Highlights
- **Multi-Mode Variables:** Native Light and Dark mode Figma variable collections matching the frontend theme switcher.
- **Brand Palette:** Primary Bangladesh flag green (`#006A4E` / `#137A42`), high-contrast text and surface pairings, and semantic status tokens.
- **Typography:** `Inter` for English UI copy and arrow glyphs (`↗`), paired with native `Hind Siliguri` for crisp Bengali shaping across all EN/BN states.
- **Component Architecture:** Auto Layout–driven reusable components in `06 - Component Library`, including buttons (`2:13`), badges (`2:20`), tiles (`2:27`), search (`2:28`), selects (`2:31`), KPIs (`2:34`), portal/leadership/notice rows (`2:37`, `2:41`, `2:46`), accessibility & mobile drawers (`2:56`, `2:86`, `2:118`), header/footer (`2:144`, `2:155`), hover pills (`20:6`, `20:10`), and overlays/toasts (`20:12`–`20:48`).

---

## 4. Interactive Prototype Architecture (`07 - Interactive Prototype`)

### 4.1 Flow Starting Points (3)
1. **Desktop Citizen Portal (Full Live Prototype)** — `homeEn` (`24:5382`)
2. **Notices Archive & PDF Flow** — `notAll` (`24:5387`)
3. **Mobile Responsive Experience** — `mobHome` (`24:5390`)

### 4.2 Scrollable Viewports (18)

- **Desktop (13):** `homeEn` (`24:5382`), `homeDark` (`24:5383`), `homeBn` (`24:5384`), `homePar` (`24:5385`), `homeOff` (`24:5386`), `homeCirc` (`56:110`), `homeDir13` (`56:171`), `homeGal2` (`56:232`), `notAll` (`24:5387`), `notCirc` (`24:5388`), `notP2` (`62:110`), `pdfD` (`24:5389`), `pdfZoom` (`62:111`)
- **Mobile (5):** `mobHome` (`24:5390`), `mobNot` (`24:5391`), `mobPdf` (`24:5392`), `mobHomeBn` (`80:110`), `mobNotBn` (`80:111`)

### 4.3 Exact-Position Overlays (21)

Full-viewport overlays (`1440×900` Desktop / `390×844` Mobile) with click-outside close scrims prevent drift and keep positioning identical to the live frontend:

- **Desktop (14):** `ovA11y` (`24:5393`, 8 live toggle tiles), `ovBio` (`24:5426`), `ovAbout` (`24:5437`), `ovServ` (`24:5451`), `ovToast` (`24:5465`, 2.4s auto-dismiss), `ovEmployees` (`50:110`), `ovDepartments` (`50:138`), `ovPortalType` (`50:166`), `ovPortalOffice` (`50:188`), `ovSearch` (`50:216`), `ovSort` (`50:256`), `ovPerPage` (`50:276`), `ovHelplines` (`50:296`), `ovPrintToast` (`62:112`, 2.4s auto-dismiss)
- **Mobile (7):** `ovMobNav` (`24:5470`), `ovMobFlt` (`24:5503`), `ovMobToast` (`50:359`, 2.4s auto-dismiss), `ovMobBio` (`50:367`), `ovMobHelp` (`66:110`), `ovMobServ` (`66:155`), `ovMobA11y` (`80:112`, 8 live toggle tiles)

### 4.4 True In-Place Tab & Section Switching (Section `95:126`)

To eliminate full-page reload flashes and scroll jumps when switching tabs, **23 native `COMPONENT_SET`s** are organized in Section `95:126` and wired with instant `ON_CLICK` → `CHANGE_TO` transitions inside fixed-dimension frames (0px height drift):

| Section | Variants | Desktop EN | Desktop Dark | Desktop BN | Mobile EN | Mobile BN |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Quick Access** | 3 tabs (`Teachers`, `Parents & Students`, `Officers & Citizens`) | `95:324` | `95:714` | `95:1037` | `95:1360` | `95:1683` |
| **Notice Board** | 4 tabs (`Notices`, `Circulars`, `Office Orders`, `News`) | `95:1995` | `95:2456` | `95:2847` | `95:3218` | `95:3584` |
| **Directory Filters** | 4 tabs (`All (13)`, `Orders & e-Services`, `Accountability`, `Innovation, Budget & More`) | `95:5174` | `95:6957` | `95:8741` | `95:10521` | `95:12305` |
| **Photo Gallery** | 2 slides (`Slide=01`, `Slide=02`) | `97:2330` | `97:2559` | `97:2732` | `97:2903` | `97:3075` |
| **Notices Archive Workspace** | Desktop EN: 6 variants (All `24` P1/P2, Circulars `7`, Notices `8`, Office Orders `6`, News & Tenders `3`); Mobile EN/BN: P1/P2 (with localized Bangla pagination `১`/`২`/`← পূর্ববর্তী`/`পরবর্তী →`) | `97:4821` | — | — | `97:5831` | `97:6555` |

Additional interaction refinements:
- **Horizontal Swipe Tab Strips:** `overflowDirection = "HORIZONTAL"` enabled on Mobile Quick Access, Notice Board, and Directory tab strips so off-screen tabs scroll smoothly inside narrow mobile viewports.
- **Unified Scroll Preservation:** Root scroll container renamed to `"Page Content"` across all **18** viewports. **68** same-page state transitions (Dark Mode, EN/BN language toggle, Directory All-13, PDF Zoom `100% ↔ 115%`) were converted to Instant (`transition: null`, `resetScrollPosition: false`), while **77** cross-page navigations preserve top-of-page reset (`resetScrollPosition: true`).

---

## 5. Visual Polish & Verified Final QA Metrics

| Metric | Verified Value |
| :--- | :--- |
| In-place Interactive `COMPONENT_SET`s | `23` |
| Variant `CHANGE_TO` links (broken / self-targeting) | `211` (`0` broken) |
| Internal hover-pill `CHANGE_TO` links | `195` |
| Remaining viewport-level hotspots | `399` |
| Height mismatches across all 18 viewports | `0` |
| Hotspot overlaps on mounted interactive components | `0` |
| Remaining same-page `DISSOLVE` transitions | `0` |
| Same-page Instant transitions (`resetScrollPosition: false`) | `68` |
| Cross-page navigations preserved (`resetScrollPosition: true`) | `77` |
| Dark Mode tab pills fixed for explicit high contrast (`#137A42` / `#FFFFFF` / `#EDF5F0`) | `41` |
| Non-`Hind Siliguri` Bengali text nodes | `0` |
| Non-`Inter` `↗` arrow glyphs | `0` |
| Tiled CSS SVG background textures (`TILE`, `scalingFactor: 1`) | `131` layers across Pages 4 (`11`), 5 (`32`), and 7 (`88`), plus `65` inside `95:126` |

---

## 6. Final Competition Quality Checklist

- [x] Every important frontend route (`index.html`, `notices.html`, `notice-pdf.html`) is represented.
- [x] Low-fidelity grayscale wireframes are included in both Figma (`03 - Low Fidelity Wireframes`) and `figma-wireframes/`.
- [x] High-fidelity designs match the original running frontend.
- [x] Desktop (`1440px`) layouts are included.
- [x] Tablet (`768px`) layouts are included.
- [x] Mobile (`390px`) layouts are included.
- [x] Design system is documented with multi-mode Light/Dark tokens.
- [x] Reusable components are organized in `06 - Component Library`.
- [x] Layer names are structured and consistent (`"Page Content"` unified across all viewports).
- [x] Auto Layout is applied across reusable components and layouts.
- [x] Important prototype connections work with zero broken links or overlaps.
- [x] All major user journeys (Desktop, Notices/PDF, Mobile EN/BN, Accessibility) are represented with 3 Flow Starting Points.
- [x] No original frontend functionality or source files were modified or damaged.
- [x] Figma document is organized into 7 clearly numbered pages (`07 - Interactive Prototype` first for judges).
- [x] Figma file is editable and accessible via share link (`https://www.figma.com/design/aV01AEpx5WudABlVfSxqZL`).
- [x] Final prototype is ready for Present mode demonstration and competition submission.
