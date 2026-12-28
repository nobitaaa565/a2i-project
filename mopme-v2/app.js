// MOPME v2 — Sovereign Civic Flagship Interactions (EN + বাংলা)
// Uses 100% real bilingual datasets from data.js

(function () {
  const LANG_KEY = 'mopme_v2_lang';
  const RECENT_KEY = 'mopme_v2_recent';
  const A11Y_KEY = 'mopme_v2_a11y';
  const SCALE_KEY = 'mopme_v2_scale';

  const UI = {
    en: {
      gov: "Government of the People's Republic of Bangladesh",
      brand: 'Primary & Mass Ed.',
      domain: 'mopme.gov.bd',
      nav_services: 'Services',
      nav_notices: 'Notices',
      nav_leaders: 'Leadership',
      nav_disclosures: 'Disclosures',
      nav_stories: 'Gallery',
      nav_help: 'Helplines',
      search: 'Search',
      a11y: 'Accessibility',
      menu: 'Menu',
      hero_title: 'Ministry of Primary & Mass Education',
      hero_lead: 'Official portal for primary school notices, online teacher transfers, IPEMIS records, and public disclosures across Bangladesh.',
      cmd_placeholder: 'Search notices, services, helplines, agencies…',
      hl_transfer: 'Teacher transfer',
      hl_ipemis: 'IPEMIS records',
      hl_notices: 'All 24 notices',
      scene_caption: 'Bengal Delta primary schoolhouse',
      sc_morning: 'Morning',
      sc_golden: 'Golden Hour',
      sc_monsoon: 'Monsoon',
      kpi_schools: 'Govt Primary Schools',
      kpi_teachers: 'Teachers & Officers',
      kpi_districts: 'Nationwide Coverage',
      kpi_schools_val: '65,566+',
      kpi_teachers_val: '384,000+',
      kpi_districts_val: '64 Districts',
      role_title: 'Citizen Services',
      role_desc: 'Choose your role to reach the four most-used digital services.',
      r_recent: 'Recently Visited',
      r_teachers: 'Teachers',
      r_students: 'Parents & Students',
      r_officers: 'Officers & Citizens',
      desk_title: 'Notice & Circular Desk',
      desk_desc: 'Select any record to inspect its summary, memo number, and PDF actions.',
      d_notices: 'Notices',
      d_circulars: 'Circulars',
      d_orders: 'Office Orders',
      d_news: 'News',
      all_notices: 'Open full 24-record archive',
      open_pdf: 'Open PDF',
      dl_pdf: 'Download PDF',
      lbl_memo: 'Memo No.',
      lbl_wing: 'Issuing Branch',
      lbl_sign: 'Signatory',
      lbl_file: 'Format',
      lead_title: 'Ministry Leadership',
      lead_desc: 'Minister, State Minister, and Secretary leading primary and mass education.',
      lead_details: 'View biography',
      lead_org: 'Ministry of Primary & Mass Education',
      atlas_title: 'Public Disclosures Atlas',
      atlas_desc: 'Browse all 13 official categories with direct access to every subsection.',
      f_all: 'All (13)',
      f_orders: 'Orders & e-Services',
      f_account: 'Accountability',
      f_innov: 'Innovation & Budget',
      stories_title: 'Ministry Activities & Press Gallery',
      stories_desc: 'Recent official meetings, national observances, and field initiatives.',
      help_title: 'Emergency Contacts',
      help_desc: 'Immediate national toll-free response numbers across Bangladesh.',
      help_all_btn: 'Search all 23 helplines',
      help_search_ph: 'Search helpline name or number…',
      ag_title: 'Subordinate Agencies & Partner Institutions',
      ft_disclaimer: 'All information published on this website is regularly updated by the respective government office. The office makes every effort to ensure that the information is accurate, correct, and reliable.',
      ft_terms: 'Terms of Use',
      ft_contact: 'Contact',
      ft_glance: 'At a Glance',
      ft_privacy: 'Privacy Policy',
      ft_updated: 'Site was last updated on: Thursday, December 24, 2026',
      ft_plan: 'Planning and Implementation: Cabinet Division, a2i, BCC, DOICT, BASIS',
      ft_support: 'Technical Support',
      cmd_empty: 'No matching notices, services, helplines, or agencies.',
      cmd_grp_notices: 'Official Notices',
      cmd_grp_services: 'Services & Disclosures',
      cmd_grp_help: 'Emergency Helplines',
      cmd_grp_ag: 'Subordinate Agencies',
      portal_lbl: 'National Portal:',
      portal_go: 'Open',
      a11y_title: 'Accessibility',
      a11y_size: 'Text Size',
      a11y_reset: 'Reset all',
      a11y_speak: 'Read page aloud',
      a11y_stop: 'Stop reading',
      a11y_nvda: 'Download NVDA screen reader',
      sw_mono: 'Monochrome',
      sw_inv: 'Invert Colors',
      sw_hc: 'High Contrast',
      sw_cur: 'Big Cursor',
      sw_lnk: 'Highlight Links',
      sw_hdg: 'Highlight Headings',
      sw_gd: 'Reading Guide',
      sw_lt: 'Lite Mode',
    },
    bn: {
      gov: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
      brand: 'প্রাথমিক ও গণশিক্ষা',
      domain: 'mopme.gov.bd',
      nav_services: 'সেবাসমূহ',
      nav_notices: 'নোটিশ',
      nav_leaders: 'নেতৃত্ব',
      nav_disclosures: 'তথ্যসূচি',
      nav_stories: 'গ্যালারি',
      nav_help: 'জরুরি সেবা',
      search: 'অনুসন্ধান',
      a11y: 'অ্যাক্সেসিবিলিটি',
      menu: 'মেনু',
      hero_title: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়',
      hero_lead: 'প্রাথমিক বিদ্যালয়ের নোটিশ, অনলাইন শিক্ষক বদলি, আইপিইএমআইএস এবং সরকারি শিক্ষাসেবার একক ডিজিটাল প্রবেশদ্বার।',
      cmd_placeholder: 'নোটিশ, সেবা, হেল্পলাইন বা দপ্তর খুঁজুন…',
      hl_transfer: 'শিক্ষক বদলি',
      hl_ipemis: 'আইপিইএমআইএস',
      hl_notices: 'সকল ২৪টি নোটিশ',
      scene_caption: 'বাংলার প্রাথমিক বিদ্যালয় দৃশ্য',
      sc_morning: 'সকাল',
      sc_golden: 'সোনালি রোদ',
      sc_monsoon: 'বর্ষা',
      kpi_schools: 'সরকারি প্রাথমিক বিদ্যালয়',
      kpi_teachers: 'শিক্ষক ও কর্মকর্তা',
      kpi_districts: 'সারাদেশে কার্যক্রম',
      kpi_schools_val: '৬৫,৫৬৬+',
      kpi_teachers_val: '৩৮৪,০০০+',
      kpi_districts_val: '৬৪ জেলা',
      role_title: 'নাগরিক সেবাসমূহ',
      role_desc: 'প্রয়োজনীয় চারটি ডিজিটাল সেবা দেখতে আপনার ভূমিকা নির্বাচন করুন।',
      r_recent: 'সম্প্রতি দেখা',
      r_teachers: 'শিক্ষকবৃন্দ',
      r_students: 'অভিভাবক ও শিক্ষার্থী',
      r_officers: 'কর্মকর্তা ও নাগরিক',
      desk_title: 'নোটিশ ও পরিপত্র ডেস্ক',
      desk_desc: 'সারসংক্ষেপ, স্মারক নম্বর ও পিডিএফ দেখতে যেকোনো নোটিশ নির্বাচন করুন।',
      d_notices: 'নোটিশ',
      d_circulars: 'পরিপত্র',
      d_orders: 'অফিস আদেশ',
      d_news: 'খবর',
      all_notices: 'সম্পূর্ণ ২৪টি নোটিশের আর্কাইভ দেখুন',
      open_pdf: 'পিডিএফ খুলুন',
      dl_pdf: 'পিডিএফ ডাউনলোড',
      lbl_memo: 'স্মারক নম্বর',
      lbl_wing: 'ইস্যুকারী শাখা',
      lbl_sign: 'স্বাক্ষরকারী',
      lbl_file: 'ফরম্যাট',
      lead_title: 'মন্ত্রণালয়ের নেতৃত্ব',
      lead_desc: 'প্রাথমিক ও গণশিক্ষার দায়িত্বে মাননীয় মন্ত্রী, প্রতিমন্ত্রী ও সচিব।',
      lead_details: 'জীবনবৃত্তান্ত দেখুন',
      lead_org: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়',
      atlas_title: 'প্রকাশযোগ্য তথ্যসূচি (এটলাস)',
      atlas_desc: 'সকল ১৩টি দাপ্তরিক বিভাগের উপ-বিভাগে সরাসরি এক-ক্লিক প্রবেশাধিকার।',
      f_all: 'সকল (১৩)',
      f_orders: 'আদেশ ও ই-সেবা',
      f_account: 'জবাবদিহিতা',
      f_innov: 'উদ্ভাবন ও বাজেট',
      stories_title: 'মন্ত্রণালয়ের কার্যক্রম ও ফটোগ্যালারি',
      stories_desc: 'সাম্প্রতিক দাপ্তরিক সভা, জাতীয় দিবস উদযাপন এবং মাঠ পর্যায়ের কার্যক্রম।',
      help_title: 'জরুরি যোগাযোগ',
      help_desc: 'সারাদেশের জরুরি ও টোল-ফ্রি সরকারি হেল্পলাইন নম্বরসমূহ।',
      help_all_btn: 'সকল ২৩টি হেল্পলাইন খুঁজুন',
      help_search_ph: 'হেল্পলাইনের নাম বা নম্বর খুঁজুন…',
      ag_title: 'অধীনস্থ দপ্তর ও সহযোগী প্রতিষ্ঠানসমূহ',
      ft_disclaimer: 'এই ওয়েবসাইটে প্রকাশিত সকল তথ্য সংশ্লিষ্ট সরকারি দপ্তর কর্তৃক নিয়মিত হালনাগাদ করা হয়। তথ্যের নির্ভুলতা ও নির্ভরযোগ্যতা নিশ্চিত করতে দপ্তর সর্বাত্মক চেষ্টা করে।',
      ft_terms: 'ব্যবহারের শর্তাবলি',
      ft_contact: 'যোগাযোগ',
      ft_glance: 'একনজরে',
      ft_privacy: 'গোপনীয়তা নীতিমালা',
      ft_updated: 'সাইটটি শেষ হালনাগাদ করা হয়েছে: বৃহস্পতিবার, ২৪ ডিসেম্বর ২০২৬',
      ft_plan: 'পরিকল্পনা ও বাস্তবায়নে: মন্ত্রিপরিষদ বিভাগ, এটুআই, বিসিসি, ডিওআইসিটি ও বেসিস',
      ft_support: 'কারিগরি সহায়তায়',
      cmd_empty: 'কোনো মিল থাকা নোটিশ, সেবা, হেল্পলাইন বা দপ্তর পাওয়া যায়নি।',
      cmd_grp_notices: 'দাপ্তরিক নোটিশ',
      cmd_grp_services: 'সেবা ও প্রকাশযোগ্য তথ্য',
      cmd_grp_help: 'জরুরি হেল্পলাইন',
      cmd_grp_ag: 'অধীনস্থ দপ্তরসমূহ',
      portal_lbl: 'জাতীয় তথ্য বাতায়ন:',
      portal_go: 'যান',
      a11y_title: 'অ্যাক্সেসিবিলিটি',
      a11y_size: 'অক্ষরের আকার',
      a11y_reset: 'সব রিসেট করুন',
      a11y_speak: 'পাতাটি শুনুন',
      a11y_stop: 'পড়া বন্ধ করুন',
      a11y_nvda: 'NVDA স্ক্রিন রিডার ডাউনলোড',
      sw_mono: 'মনোক্রোম',
      sw_inv: 'রঙ উল্টান',
      sw_hc: 'উচ্চ কনট্রাস্ট',
      sw_cur: 'বড় কার্সার',
      sw_lnk: 'লিংক হাইলাইট',
      sw_hdg: 'শিরোনাম হাইলাইট',
      sw_gd: 'রিডিং গাইড',
      sw_lt: 'লাইট মোড',
    },
  };

  let lang = 'en';
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'bn' || saved === 'en') lang = saved;
  } catch {}

  let role = 'teachers';
  let deskCat = 'notices';
  let selectedNoticeId = ARCHIVE_RECORDS[0]?.id || 'n-01';
  let atlasFilter = 'all';
  let atlasActiveIdx = 0;
  let storyIdx = 0;
  let lastTrigger = null;

  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  // ---------------- Recent Visits ----------------
  function loadRecent() {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch { return []; }
  }
  function saveRecent(item) {
    try {
      const next = [item, ...loadRecent().filter(x => x.id !== item.id)].slice(0, 4);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {}
  }

  // ---------------- Role Task Dock ----------------
  function renderRoles() {
    const rec = loadRecent();
    const recTab = document.getElementById('role-tab-recent');
    if (recTab) recTab.hidden = rec.length === 0;
    if (role === 'recent' && rec.length === 0) role = 'teachers';

    document.querySelectorAll('[data-role]').forEach(btn => {
      const active = btn.dataset.role === role;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const grid = document.getElementById('task-grid');
    if (!grid) return;
    const items = role === 'recent' ? rec : PERSONA_SERVICES[role];
    grid.innerHTML = items.map(s => `
      <a href="${s.href || '#services'}" class="task-card" data-task-id="${esc(s.id)}">
        <div class="task-card-top">
          <span class="task-icon" style="background:${s.bg || '#EAF4F0'}"><svg viewBox="0 0 24 24" aria-hidden="true">${s.svg}</svg></span>
          <span class="task-arr" aria-hidden="true">↗</span>
        </div>
        <h3>${esc(s.title[lang])}</h3>
        <p>${esc(s.desc[lang])}</p>
      </a>
    `).join('');

    grid.querySelectorAll('[data-task-id]').forEach(a => {
      a.addEventListener('click', () => {
        const hit = items.find(x => x.id === a.dataset.taskId);
        if (hit) { saveRecent(hit); renderRoles(); }
      });
    });
  }

  // ---------------- Split-Pane Live Notice Desk ----------------
  function renderPinned() {
    const el = document.getElementById('pinned-notice');
    const txt = document.getElementById('pinned-notice-txt');
    const newest = ARCHIVE_RECORDS[0];
    if (!el || !txt || !newest) return;
    txt.textContent = newest.title[lang];
    el.href = `notice-pdf.html?id=${encodeURIComponent(newest.id)}&lang=${encodeURIComponent(lang)}`;
  }

  function renderDesk() {
    document.querySelectorAll('[data-desk-cat]').forEach(btn => {
      const active = btn.dataset.deskCat === deskCat;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const rows = ARCHIVE_RECORDS.filter(r => r.cat === deskCat).slice(0, 6);
    if (!rows.some(r => r.id === selectedNoticeId) && rows.length) {
      selectedNoticeId = rows[0].id;
    }

    const listEl = document.getElementById('desk-list');
    if (listEl) {
      listEl.innerHTML = rows.map(r => {
        const sel = r.id === selectedNoticeId;
        return `
        <li>
          <button type="button" class="desk-row-btn ${sel ? 'is-selected' : ''}" aria-pressed="${sel}" data-notice-id="${esc(r.id)}">
            <span class="desk-date mono">${r.isNew ? '<span class="new-dot" aria-hidden="true"></span>' : ''}${esc(r.date[lang])}</span>
            <div>
              <span class="desk-row-title">${esc(r.title[lang])}</span>
              <span class="desk-row-badge ${r.isNew ? 'is-new' : ''}">${esc(r.badge[lang])}</span>
            </div>
          </button>
        </li>`;
      }).join('');

      listEl.querySelectorAll('[data-notice-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedNoticeId = btn.dataset.noticeId;
          renderDesk();
        });
      });
    }

    const preview = document.getElementById('desk-preview');
    const active = ARCHIVE_RECORDS.find(r => r.id === selectedNoticeId) || rows[0];
    if (preview && active) {
      const viewUrl = `notice-pdf.html?id=${encodeURIComponent(active.id)}&lang=${encodeURIComponent(lang)}`;
      const wingLabel = (WINGS[active.wing] && WINGS[active.wing][lang]) || active.wing;
      preview.innerHTML = `
        <div class="preview-meta">
          <span class="preview-badge ${active.isNew ? 'is-new' : ''}">${esc(active.badge[lang])}</span>
          <span class="mono">${esc(active.date[lang])}</span>
        </div>
        <h3 class="preview-title">${esc(active.title[lang])}</h3>
        <p class="preview-summary">${esc(active.summary[lang])}</p>
        <dl class="preview-facts">
          <dt>${esc(UI[lang].lbl_memo)}</dt><dd class="mono">${esc(active.memo)}</dd>
          <dt>${esc(UI[lang].lbl_wing)}</dt><dd>${esc(wingLabel)}</dd>
          <dt>${esc(UI[lang].lbl_sign)}</dt><dd>${esc(active.signatory[lang])}</dd>
          <dt>${esc(UI[lang].lbl_file)}</dt><dd>PDF (${esc(active.size)})</dd>
        </dl>
        <div class="preview-acts">
          <a href="${viewUrl}" target="_blank" rel="noopener" class="act-btn is-pdf">${esc(UI[lang].open_pdf)}</a>
          <a href="notices.html?cat=${encodeURIComponent(active.cat)}" class="act-btn">${esc(UI[lang].all_notices)}</a>
        </div>
      `;
    }
  }

  // ---------------- Ministry Leadership 3-Up ----------------
  function renderLeadership() {
    const grid = document.getElementById('lead-grid');
    if (!grid) return;
    const photos = [
      { src: 'assets/minister.jpg', w: 600, h: 600 },
      { src: 'assets/state-minister.jpg', w: 300, h: 300 },
      { src: 'assets/secretary.jpg', w: 795, h: 800 },
    ];
    grid.innerHTML = BIOS.map((b, i) => `
      <article class="lead-card">
        <div class="lead-photo">
          <img src="${photos[i].src}" alt="${esc(b.name)}, ${esc(b.role.en)}" width="${photos[i].w}" height="${photos[i].h}">
        </div>
        <div class="lead-body">
          <h3>${esc(b.name)}</h3>
          <p class="lead-role">${esc(b.role[lang])}</p>
          <p class="lead-org">${esc(UI[lang].lead_org)}</p>
          <button type="button" class="btn btn-outline" data-bio-open="${i}">${esc(UI[lang].lead_details)}</button>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-bio-open]').forEach(btn => {
      btn.addEventListener('click', () => openBioDrawer(Number(btn.dataset.bioOpen), btn));
    });
  }

  // ---------------- Public Disclosures Atlas ----------------
  function renderAtlas() {
    document.querySelectorAll('[data-atlas-filter]').forEach(btn => {
      const active = btn.dataset.atlasFilter === atlasFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const filtered = atlasFilter === 'all' ? DIRECTORY : DIRECTORY.filter(d => d.group === atlasFilter);
    if (atlasActiveIdx >= filtered.length) atlasActiveIdx = 0;

    const nav = document.getElementById('atlas-nav');
    const detail = document.getElementById('atlas-detail');
    if (!nav || !detail) return;

    nav.innerHTML = filtered.map((d, i) => `
      <li>
        <button type="button" class="atlas-cat-btn ${i === atlasActiveIdx ? 'is-active' : ''}" data-atlas-idx="${i}" aria-pressed="${i === atlasActiveIdx}">
          <span class="atlas-cat-left">
            <span class="atlas-cat-ic" style="background:${d.bg}"><svg viewBox="0 0 24 24" aria-hidden="true">${d.svg}</svg></span>
            <span>${esc(d.title[lang])}</span>
          </span>
          <span class="mono" style="font-size:0.78rem;opacity:0.7;">${d.links.length}</span>
        </button>
      </li>
    `).join('');

    nav.querySelectorAll('[data-atlas-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        atlasActiveIdx = Number(btn.dataset.atlasIdx);
        renderAtlas();
      });
    });

    const cur = filtered[atlasActiveIdx];
    if (cur) {
      detail.innerHTML = `
        <div class="atlas-detail-head">
          <span class="atlas-detail-ic" style="background:${cur.bg}"><svg viewBox="0 0 24 24" aria-hidden="true">${cur.svg}</svg></span>
          <h3>${esc(cur.title[lang])}</h3>
        </div>
        <ul class="atlas-links" role="list">
          ${cur.links.map(l => `<li><a href="notices.html"><span>${esc(l[lang])}</span><span aria-hidden="true">↗</span></a></li>`).join('')}
        </ul>
      `;
    }
  }

  // ---------------- Proof-Sheet Photo Stories ----------------
  function renderStories() {
    const s = GALLERY_SLIDES[storyIdx];
    if (!s) return;
    const img = document.getElementById('story-img');
    const tag = document.getElementById('story-tag');
    const date = document.getElementById('story-date');
    const title = document.getElementById('story-title');
    const desc = document.getElementById('story-desc');
    const counter = document.getElementById('story-counter');
    const strip = document.getElementById('proof-strip');

    if (img) { img.src = s.src; img.alt = s.title[lang]; }
    if (tag) tag.textContent = s.tag[lang];
    if (date) date.textContent = s.date[lang];
    if (title) title.textContent = s.title[lang];
    if (desc) desc.textContent = s.desc[lang];
    if (counter) counter.textContent = `0${storyIdx + 1} / 0${GALLERY_SLIDES.length}`;

    if (strip) {
      strip.innerHTML = GALLERY_SLIDES.map((it, i) => `
        <button type="button" class="proof-btn ${i === storyIdx ? 'is-active' : ''}" role="tab" aria-selected="${i === storyIdx}" aria-label="Photo ${i + 1}" data-story-idx="${i}">
          <img src="${it.src}" alt="" width="180" height="112" loading="lazy">
        </button>
      `).join('');
      strip.querySelectorAll('[data-story-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          storyIdx = Number(btn.dataset.storyIdx);
          renderStories();
        });
      });
    }
  }

  // ---------------- Emergency Strip & Footer Agencies ----------------
  function renderHelplinesStrip() {
    const grid = document.getElementById('help-grid');
    if (!grid) return;
    grid.innerHTML = CORE_HELPLINES.map(h => `
      <a href="tel:${h.num}" class="help-tile">
        <span class="help-dial ${h.urgent ? '' : 'is-civic'}">${esc(lang === 'bn' ? h.bnNum : h.num)}</span>
        <div>
          <strong>${esc(h[lang])}</strong>
          <span>${esc(lang === 'bn' ? '২৪ ঘণ্টা জরুরি কল' : 'Tap to call nationwide')}</span>
        </div>
      </a>
    `).join('');
  }

  function renderFooterAgencies() {
    const ul = document.getElementById('footer-ag-grid');
    if (!ul) return;
    ul.innerHTML = SUBORDINATE_AGENCIES.map(a => `
      <li>
        <a href="${a.url}" target="_blank" rel="noopener">
          <strong>${esc(a.code)} ↗</strong>
          <span>${esc(a[lang])}</span>
        </a>
      </li>
    `).join('');
  }

  // ---------------- Modal / Drawer Helpers ----------------
  function openOverlay(el, trigger) {
    if (!el) return;
    lastTrigger = trigger || document.activeElement;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    const focusEl = el.querySelector('input, button:not(.icon-close), a');
    setTimeout(() => focusEl?.focus(), 20);
  }
  function closeOverlay(el) {
    if (!el || el.hidden) return;
    el.hidden = true;
    if (!document.querySelector('.overlay:not([hidden])')) {
      document.body.style.overflow = '';
    }
    lastTrigger?.focus?.();
  }

  document.querySelectorAll('.overlay').forEach(ov => {
    ov.addEventListener('click', e => { if (e.target === ov) closeOverlay(ov); });
    ov.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => closeOverlay(ov)));
  });

  // ---------------- Biography Slide-Over Drawer ----------------
  function openBioDrawer(idx, trigger) {
    const b = BIOS[idx];
    const photos = ['assets/minister.jpg', 'assets/state-minister.jpg', 'assets/secretary.jpg'];
    const ov = document.getElementById('bio-overlay');
    const body = document.getElementById('bio-drawer-body');
    const nameEl = document.getElementById('bio-drawer-title');
    if (!ov || !body || !b) return;
    nameEl.textContent = b.name;
    body.innerHTML = `
      <div class="bio-drawer-photo"><img src="${photos[idx]}" alt="${esc(b.name)}" width="280" height="280"></div>
      <p class="bio-drawer-role">${esc(b.role[lang])}</p>
      <p class="bio-drawer-text">${esc(b.bio[lang])}</p>
      <p class="bio-drawer-text" style="font-size:0.88rem;color:var(--ink-muted);">${esc(UI[lang].lead_org)}</p>
    `;
    openOverlay(ov, trigger);
  }

  // ---------------- Searchable 23-Helpline Drawer ----------------
  function renderHelpDrawer(q = '') {
    const listEl = document.getElementById('help-drawer-list');
    if (!listEl) return;
    const all = [...CORE_HELPLINES, ...MORE_HELPLINES];
    const needle = q.trim().toLowerCase();
    const hits = needle ? all.filter(h => (h.en + ' ' + h.bn + ' ' + h.num + ' ' + h.bnNum).toLowerCase().includes(needle)) : all;
    listEl.innerHTML = hits.length
      ? hits.map(h => `<li><a href="tel:${h.num}"><span>${esc(h[lang])}</span><span class="help-drawer-num ${h.urgent ? 'is-urgent' : ''}">${esc(lang === 'bn' ? h.bnNum : h.num)}</span></a></li>`).join('')
      : `<li style="padding:1.5rem 0;color:var(--ink-muted);">${esc(UI[lang].cmd_empty)}</li>`;
  }

  // ---------------- Unified Command Palette (/) ----------------
  const cmdOverlay = document.getElementById('cmd-overlay');
  const cmdInput = document.getElementById('cmd-input');
  const cmdResults = document.getElementById('cmd-results');
  const cmdPortalSel = document.getElementById('cmd-portal-sel');

  function populatePortalSelect() {
    if (!cmdPortalSel) return;
    const opts = Object.values(PORTAL_OFFICES).flatMap(g => g.items);
    cmdPortalSel.innerHTML = opts.map(it => `<option value="${it.url}">${esc(it.label[lang])}</option>`).join('');
  }

  function renderCmdResults(q = '') {
    if (!cmdResults) return;
    const needle = q.trim().toLowerCase();
    const match = s => !needle || s.toLowerCase().includes(needle);

    const notices = ARCHIVE_RECORDS.filter(r => match(r.title.en + r.title.bn + r.memo + r.badge.en + r.badge.bn)).slice(0, 5);
    const services = DIRECTORY.filter(d => match(d.title.en + d.title.bn + d.links.map(l => l.en + l.bn).join(' '))).slice(0, 4);
    const helplines = [...CORE_HELPLINES, ...MORE_HELPLINES].filter(h => match(h.en + h.bn + h.num + h.bnNum)).slice(0, 4);
    const agencies = SUBORDINATE_AGENCIES.filter(a => match(a.en + a.bn + a.code)).slice(0, 5);

    let html = '';
    if (notices.length) {
      html += `<div class="cmd-group-lbl">${esc(UI[lang].cmd_grp_notices)}</div>`;
      html += notices.map(r => `<a href="notice-pdf.html?id=${encodeURIComponent(r.id)}&lang=${lang}" target="_blank" rel="noopener" class="cmd-item"><span>${esc(r.title[lang].slice(0, 82))}${r.title[lang].length > 82 ? '…' : ''}</span><span class="cmd-item-sub mono">${esc(r.date[lang])}</span></a>`).join('');
    }
    if (services.length) {
      html += `<div class="cmd-group-lbl">${esc(UI[lang].cmd_grp_services)}</div>`;
      html += services.map(d => `<a href="#disclosures" class="cmd-item" data-jump-atlas="${esc(d.title.en)}"><span>${esc(d.title[lang])}</span><span class="cmd-item-sub">${d.links.length}</span></a>`).join('');
    }
    if (helplines.length) {
      html += `<div class="cmd-group-lbl">${esc(UI[lang].cmd_grp_help)}</div>`;
      html += helplines.map(h => `<a href="tel:${h.num}" class="cmd-item"><span>${esc(h[lang])}</span><span class="cmd-item-sub mono">${esc(lang === 'bn' ? h.bnNum : h.num)}</span></a>`).join('');
    }
    if (agencies.length) {
      html += `<div class="cmd-group-lbl">${esc(UI[lang].cmd_grp_ag)}</div>`;
      html += agencies.map(a => `<a href="${a.url}" target="_blank" rel="noopener" class="cmd-item"><span>${esc(a[lang])}</span><span class="cmd-item-sub">↗</span></a>`).join('');
    }
    cmdResults.innerHTML = html || `<div class="cmd-empty">${esc(UI[lang].cmd_empty)}</div>`;
    cmdResults.querySelectorAll('[data-jump-atlas]').forEach(a => {
      a.addEventListener('click', () => {
        atlasFilter = 'all';
        atlasActiveIdx = DIRECTORY.findIndex(d => d.title.en === a.dataset.jumpAtlas);
        if (atlasActiveIdx < 0) atlasActiveIdx = 0;
        renderAtlas();
        closeOverlay(cmdOverlay);
      });
    });
  }

  // ---------------- Accessibility Controls ----------------
  let a11yState = {};
  let fontScale = 1;
  try { a11yState = JSON.parse(localStorage.getItem(A11Y_KEY) || '{}'); } catch {}
  try { fontScale = Number(localStorage.getItem(SCALE_KEY)) || 1; } catch {}

  function applyScale(next) {
    fontScale = Math.min(1.24, Math.max(0.84, Number(next.toFixed(2))));
    document.documentElement.style.setProperty('--font-scale', String(fontScale));
    try { localStorage.setItem(SCALE_KEY, String(fontScale)); } catch {}
    const out = document.getElementById('scale-readout');
    if (out) out.textContent = `${Math.round(fontScale * 100)}%`;
  }

  function applyA11y() {
    const classMap = {
      monochrome: 'a11y-monochrome',
      invert: 'a11y-invert',
      'high-contrast': 'high-contrast',
      'big-cursor': 'a11y-big-cursor',
      'highlight-links': 'a11y-highlight-links',
      'highlight-headings': 'a11y-highlight-headings',
      'lite-mode': 'a11y-lite-mode',
    };
    let activeCount = 0;
    Object.entries(classMap).forEach(([k, cls]) => {
      const on = !!a11yState[k];
      document.documentElement.classList.toggle(cls, on);
      if (on) activeCount++;
    });
    const ruler = document.getElementById('reading-ruler');
    const guideOn = !!a11yState['reading-guide'];
    if (ruler) ruler.hidden = !guideOn;
    if (guideOn) activeCount++;

    document.querySelectorAll('[data-a11y-opt]').forEach(cb => {
      cb.checked = !!a11yState[cb.dataset.a11yOpt];
    });
    const badge = document.getElementById('a11y-count');
    if (badge) { badge.textContent = String(activeCount); badge.hidden = activeCount === 0; }
    try { localStorage.setItem(A11Y_KEY, JSON.stringify(a11yState)); } catch {}
  }

  // ---------------- Language Switcher ----------------
  function setLanguage(next) {
    lang = next;
    document.documentElement.lang = next;
    try { localStorage.setItem(LANG_KEY, next); } catch {}
    const d = UI[next];
    document.querySelectorAll('[data-ui]').forEach(el => {
      if (d[el.dataset.ui]) el.textContent = d[el.dataset.ui];
    });
    document.querySelectorAll('[data-ui-ph]').forEach(el => {
      if (d[el.dataset.uiPh]) el.placeholder = d[el.dataset.uiPh];
    });
    const langTxt = document.getElementById('lang-txt');
    if (langTxt) langTxt.textContent = next === 'en' ? 'বাংলা' : 'English';

    renderPinned();
    renderRoles();
    renderDesk();
    renderLeadership();
    renderAtlas();
    renderStories();
    renderHelplinesStrip();
    renderFooterAgencies();
    populatePortalSelect();
    renderHelpDrawer(document.getElementById('help-search')?.value || '');
    renderCmdResults(cmdInput?.value || '');
  }

  // ---------------- Event Wiring ----------------
  document.getElementById('lang-btn')?.addEventListener('click', () => setLanguage(lang === 'en' ? 'bn' : 'en'));
  document.getElementById('hdr-search-btn')?.addEventListener('click', e => { openOverlay(cmdOverlay, e.currentTarget); renderCmdResults(''); });
  document.getElementById('hero-cmd-btn')?.addEventListener('click', e => { openOverlay(cmdOverlay, e.currentTarget); renderCmdResults(''); });
  cmdInput?.addEventListener('input', () => renderCmdResults(cmdInput.value));
  document.getElementById('cmd-portal-go')?.addEventListener('click', () => {
    if (cmdPortalSel?.value) window.open(cmdPortalSel.value, '_blank', 'noopener');
  });

  document.getElementById('a11y-btn')?.addEventListener('click', e => openOverlay(document.getElementById('a11y-overlay'), e.currentTarget));
  document.getElementById('mob-open')?.addEventListener('click', e => openOverlay(document.getElementById('mob-overlay'), e.currentTarget));
  document.getElementById('help-open-btn')?.addEventListener('click', e => {
    renderHelpDrawer('');
    openOverlay(document.getElementById('help-overlay'), e.currentTarget);
  });
  document.getElementById('help-search')?.addEventListener('input', e => renderHelpDrawer(e.target.value));

  document.querySelectorAll('[data-role]').forEach(btn => {
    btn.addEventListener('click', () => { role = btn.dataset.role; renderRoles(); });
  });
  document.querySelectorAll('[data-desk-cat]').forEach(btn => {
    btn.addEventListener('click', () => { deskCat = btn.dataset.deskCat; renderDesk(); });
  });
  document.querySelectorAll('[data-atlas-filter]').forEach(btn => {
    btn.addEventListener('click', () => { atlasFilter = btn.dataset.atlasFilter; atlasActiveIdx = 0; renderAtlas(); });
  });

  document.getElementById('story-prev')?.addEventListener('click', () => {
    storyIdx = (storyIdx - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length;
    renderStories();
  });
  document.getElementById('story-next')?.addEventListener('click', () => {
    storyIdx = (storyIdx + 1) % GALLERY_SLIDES.length;
    renderStories();
  });

  // Schoolhouse Manual Time-of-Day Switch
  const deltaSvg = document.getElementById('deltaSvg');
  document.querySelectorAll('[data-scene-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.sceneMode;
      if (deltaSvg) {
        deltaSvg.classList.remove('theme-morning', 'theme-golden', 'theme-monsoon');
        deltaSvg.classList.add(mode);
      }
      document.querySelectorAll('[data-scene-mode]').forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
    });
  });

  // Accessibility events
  document.getElementById('a-dec')?.addEventListener('click', () => applyScale(fontScale - 0.08));
  document.getElementById('a-inc')?.addEventListener('click', () => applyScale(fontScale + 0.08));
  document.querySelectorAll('[data-a11y-opt]').forEach(cb => {
    cb.addEventListener('change', () => { a11yState[cb.dataset.a11yOpt] = cb.checked; applyA11y(); });
  });
  document.getElementById('a11y-reset')?.addEventListener('click', () => {
    a11yState = {};
    applyScale(1);
    applyA11y();
    try { window.speechSynthesis?.cancel(); } catch {}
  });
  const speakBtn = document.getElementById('a11y-speak');
  speakBtn?.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) return;
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      speakBtn.textContent = UI[lang].a11y_speak;
      speakBtn.setAttribute('aria-pressed', 'false');
    } else {
      const txt = document.querySelector('main')?.innerText?.slice(0, 1400) || '';
      const utt = new SpeechSynthesisUtterance(txt);
      utt.lang = lang === 'bn' ? 'bn-BD' : 'en-US';
      utt.onend = () => { speakBtn.textContent = UI[lang].a11y_speak; speakBtn.setAttribute('aria-pressed', 'false'); };
      window.speechSynthesis.speak(utt);
      speakBtn.textContent = UI[lang].a11y_stop;
      speakBtn.setAttribute('aria-pressed', 'true');
    }
  });

  document.addEventListener('pointermove', e => {
    const ruler = document.getElementById('reading-ruler');
    if (ruler && !ruler.hidden) ruler.style.top = `${Math.max(0, e.clientY - 21)}px`;
  });

  // Mobile drawer link close
  document.querySelectorAll('#mob-overlay a').forEach(a => a.addEventListener('click', () => closeOverlay(document.getElementById('mob-overlay'))));

  // Global keyboard shortcuts: '/' opens Command Palette, 'Esc' closes overlays
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.overlay:not([hidden])').forEach(closeOverlay);
    } else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName || '')) {
      e.preventDefault();
      openOverlay(cmdOverlay, document.activeElement);
      renderCmdResults('');
    }
  });

  applyScale(fontScale);
  applyA11y();
  setLanguage(lang);
})();
