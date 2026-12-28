(() => {
  const DICT = {
    bn: {
      title: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয় — Hero Experiment',
      skip: 'মূল বিষয়বস্তুতে যান',
      nav_home: 'হোম',
      nav_about: 'পরিচিতি',
      nav_officers: 'কর্মকর্তাবৃন্দ',
      nav_services: 'সেবাসমূহ',
      nav_depts: 'অধীনস্থ দপ্তর',
      nav_projects: 'প্রকল্প',
      nav_notices: 'নোটিশ',
      search_label: 'পোর্টাল অনুসন্ধান করুন',
      search_ph: 'পোর্টাল অনুসন্ধান করুন...',
      search_go: 'খুঁজুন',
      gov_label: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
      h_line1: 'প্রাথমিক ও',
      h_line2: 'গণশিক্ষা',
      h_line3: 'মন্ত্রণালয়',
      lead: 'প্রাথমিক বিদ্যালয়ের নোটিশ, অনলাইন শিক্ষক বদলি, আইপিইএমআইএস এবং সরকারি প্রাথমিক শিক্ষাসেবার প্রকৃত ডিজিটাল প্রবেশদ্বার।',
      cta_primary: 'ডিজিটাল সেবা দেখুন',
      cta_secondary: 'সর্বশেষ নোটিশ',
      kpi1_num: '৬৫,৫৬৬+',
      kpi1_lbl: 'সরকারি প্রাথমিক বিদ্যালয়',
      kpi2_num: '৩,৮৪,০০০+',
      kpi2_lbl: 'শিক্ষক ও কর্মচারী',
      kpi3_num: '৬৪ জেলা',
      kpi3_lbl: 'সারাদেশে কার্যক্রম',
      footer_note: 'পরীক্ষামূলক হিরো সেকশন — মূল পোর্টাল বা v2 ফ্ল্যাগশিপ অপরিবর্তিত আছে।',
      link_main: 'মূল পোর্টাল দেখুন',
      link_v2: 'v2 ফ্ল্যাগশিপ দেখুন',
      toggle_btn: 'EN',
      toast_empty: 'অনুসন্ধানের জন্য একটি শব্দ লিখুন।',
      toast_prefix: 'অনুসন্ধান করা হচ্ছে: ',
    },
    en: {
      title: 'Ministry of Primary and Mass Education — Hero Experiment',
      skip: 'Skip to main content',
      nav_home: 'Home',
      nav_about: 'About',
      nav_officers: 'Officers',
      nav_services: 'Services',
      nav_depts: 'Departments',
      nav_projects: 'Projects',
      nav_notices: 'Notices',
      search_label: 'Search portal',
      search_ph: 'Search portal...',
      search_go: 'Go',
      gov_label: 'Government of Bangladesh',
      h_line1: 'Primary &',
      h_line2: 'Mass',
      h_line3: 'Education',
      lead: 'Official portal for primary school notices, online teacher transfers, IPEMIS records, and public education services across Bangladesh.',
      cta_primary: 'Explore services',
      cta_secondary: 'Latest notices',
      kpi1_num: '65,566+',
      kpi1_lbl: 'Govt Primary Schools',
      kpi2_num: '384,000+',
      kpi2_lbl: 'Teachers & Officers',
      kpi3_num: '64 Districts',
      kpi3_lbl: 'Coverage Nationwide',
      footer_note: 'Experimental hero prototype — main portal and v2 flagship are untouched.',
      link_main: 'Open main portal',
      link_v2: 'Open v2 flagship',
      toggle_btn: 'বাংলা',
      toast_empty: 'Enter a keyword to search.',
      toast_prefix: 'Searching for: ',
    },
  };

  let lang = 'bn';
  const langToggle = document.getElementById('langToggle');
  const mobBtn = document.getElementById('mobMenuBtn');
  const mobDrawer = document.getElementById('mobDrawer');
  const toast = document.getElementById('expToast');
  let toastTimer = null;

  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'bn';
    const d = DICT[lang];
    document.documentElement.lang = lang;
    document.title = d.title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (d[k]) el.setAttribute('placeholder', d[k]);
    });
    if (langToggle) langToggle.textContent = d.toggle_btn;
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLang(lang === 'bn' ? 'en' : 'bn');
    });
  }

  if (mobBtn && mobDrawer) {
    mobBtn.addEventListener('click', () => {
      const open = mobDrawer.hidden;
      mobDrawer.hidden = !open;
      mobBtn.setAttribute('aria-expanded', String(open));
    });
    mobDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobDrawer.hidden = true;
        mobBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  ['expSearchForm', 'expMobSearchForm'].forEach((id) => {
    const form = document.getElementById(id);
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="search"]');
      const q = (input?.value || '').trim();
      if (!q) {
        showToast(DICT[lang].toast_empty);
        return;
      }
      showToast(DICT[lang].toast_prefix + q);
    });
  });

  applyLang('bn');
})();
