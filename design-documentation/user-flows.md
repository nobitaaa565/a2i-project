# User Flows — MOPME Civic Portal

> All flows map strictly to real navigation links and JavaScript handlers in `app.js`, `notices.js`, and `notice-pdf.html`.

## Flow 1: Citizen Home to Services & Notices (Desktop)
1. User lands on **Home Portal (`index.html`)**.
2. Top ribbon offers **Bangladesh National Portal switcher** (`Ministry` → `Primary & Mass Ed.` → `Show`), quick font scale (`A− / A / A+`), **Light/Dark toggle**, **Accessibility popup**, and **EN / বাংলা** switch.
3. User clicks **Explore services** → smooth scrolls to `#pathways` (`Quick Access`).
4. User switches persona tabs (**Teachers** / **Parents & Students** / **Officers & Citizens**) → card grid updates and clicks are saved to `Recently Visited` (`localStorage`).
5. User clicks **Latest notices** (hero button or navbar `Notices`) → navigates to **Notices Archive (`notices.html`)**.

## Flow 2: Notices Archive Filtering → PDF Preview → Download
1. User lands on **Notices Archive (`notices.html`)** showing `24` published bulletins (`10` per page by default).
2. On **Desktop (`1440px`)**: User selects a **Category** or **Issuing Branch** in the left rail (`.notices-rail`), types a keyword, picks a **Sort** order, or sets a **Date Range**.
3. On **Mobile (`390px`)**: `.notices-rail` is hidden; user taps the **Filters** button → opens **Mobile Filter Drawer (`#mob-filter-drawer`)** → adjusts Sort, Dates, Category, Branch → taps Apply or Reset.
4. User clicks **Open** on a notice row → opens **Official PDF Viewer (`notice-pdf.html?id=n-XX`)** in a new tab/page.
5. In **PDF Viewer**: User adjusts zoom (`− / +`, `55%–180%`), clicks **Print** (`window.print()`), or clicks **Download PDF ↓** (triggers client-side `%PDF-1.4` Blob download).
6. Alternatively, user clicks **Download PDF** directly from a notice row to bypass the preview and download immediately.

## Flow 3: Leadership Biography & Directory Inspection
1. On **Home Portal**, user views `#leadership` (4-up grid on desktop, 2-up on tablet, swipe carousel on mobile).
2. Clicking a leader opens their detailed biography modal.
3. Scrolling to `#directory`, user browses 3-column directory cards and clicks **View more** (`#dir-more-btn`) to expand all sections.

## Flow 4: Accessibility, Theme & Language Customization
1. User clicks **Accessibility** (`#a11y-open`) in the top ribbon or the floating `#a11y-fab` button.
2. `#a11y-pop` dialog opens over the page.
3. User adjusts text size (`A−/A/A+`), flips **Light/Dark** (`#a11y-theme-switch`), or enables tiles (**High Contrast**, **Monochrome**, **Invert**, **Big Cursor**, **Highlight Links**, **Highlight Headings**, **Reading Guide**, **Lite Mode**, **Read Aloud**).
4. Changes persist via `localStorage` and update `#a11y-count` / `#a11y-fab-count` badge.

## Flow 5: Mobile Navigation Journey (`<= 959px`)
1. On Tablet (`768px`) or Mobile (`390px`), `.main-nav` collapses to `.mob-menu-trigger` (`Menu`).
2. Tapping **Menu** opens **Mobile Navigation Drawer (`#mob-drawer`)** over a dark scrim.
3. User can toggle **Dark Mode** (`#mob-theme-switch`), jump to `#leadership`, `#pathways`, `#directory`, `#agencies`, or navigate to `notices.html`.
