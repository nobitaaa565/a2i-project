(() => {
  /* ========================================================================
     1. CONTENT DATA (Full bilingual BN + EN MoPME Homepage Inventory)
     ======================================================================== */
  const DICT = {
    bn: {
      title: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয় — গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
      skip: 'মূল বিষয়বস্তুতে যান',
      nav_home: 'হোম',
      nav_about: 'পরিচিতি',
      nav_officers: 'কর্মকর্তাবৃন্দ',
      nav_services: 'সেবাসমূহ',
      nav_depts: 'অধীনস্থ দপ্তর',
      nav_projects: 'প্রকল্প',
      nav_notices: 'নোটিশ',
      nav_gallery: 'ফটোগ্যালারি',
      nav_helplines: 'জরুরি যোগাযোগ',
      dd_history: 'ইতিহাস ও পটভূমি',
      dd_vision: 'রূপকল্প ও অভিলক্ষ্য',
      dd_functions: 'প্রধান কার্যাবলি',
      dd_organogram: 'সাংগঠনিক কাঠামো',
      dd_leadership: 'মন্ত্রণালয়ের নেতৃত্ব',
      dd_officers: 'কর্মকর্তাবৃন্দের তালিকা',
      dd_work: 'কর্মবণ্টন',
      dd_grs: 'তথ্য ও জিআরএস কর্মকর্তা',
      dd_transfer: 'অনলাইন শিক্ষক বদলি',
      dd_ipemis: 'আইপিইএমআইএস পোর্টাল',
      dd_scholar: 'প্রাথমিক বৃত্তির ফলাফল',
      dd_charter: 'সিটিজেন চার্টার',
      dd_dpe: 'প্রাথমিক শিক্ষা অধিদপ্তর (DPE) ↗',
      dd_bnfe: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো (BNFE) ↗',
      dd_nape: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (NAPE) ↗',
      dd_skt: 'শিশু কল্যাণ ট্রাস্ট (SKT) ↗',
      search_label: 'পোর্টাল অনুসন্ধান করুন',
      search_ph: 'পোর্টাল অনুসন্ধান করুন...',
      search_go: 'খুঁজুন',
      gov_label: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
      brand_title: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়',
      h_line1: 'প্রাথমিক ও',
      h_line2: 'গণশিক্ষা',
      h_line3: 'মন্ত্রণালয়',
      lead: 'প্রাথমিক বিদ্যালয়ের নোটিশ, অনলাইন শিক্ষক বদলি, আইপিইএমআইএস এবং সরকারি প্রাথমিক শিক্ষাসেবার প্রকৃত ডিজিটাল প্রবেশদ্বার।',
      cta_primary: 'ডিজিটাল সেবা দেখুন',
      cta_secondary: 'সর্বশেষ নোটিশ',
      kpi1_num: '৬৫,৫৬৬+',
      kpi1_lbl: 'সরকারি প্রাথমিক বিদ্যালয়',
      kpi2_num: '৩,৮৪,০০০+',
      kpi2_lbl: 'শিক্ষক ও কর্মকর্তা',
      kpi3_num: '৬৪ জেলা',
      kpi3_lbl: 'সারাদেশে কার্যক্রম',
      quick_title: 'দ্রুত ডিজিটাল সেবা',
      quick_sub: 'আপনার ভূমিকা বেছে নিয়ে প্রয়োজনীয় সরকারি প্রাথমিক শিক্ষাসেবায় সরাসরি প্রবেশ করুন।',
      p_teachers: 'শিক্ষকবৃন্দ',
      p_students: 'অভিভাবক ও শিক্ষার্থী',
      p_officers: 'কর্মকর্তা ও নাগরিক',
      p_recent: 'সম্প্রতি দেখা',
      quick_mode_recent: 'আপনার সম্প্রতি পরিদর্শন করা সেবাসমূহ',
      quick_clear: 'তালিকা মুছুন',
      recent_empty: 'আপনি এখনো কোনো সেবা পরিদর্শন করেননি। যেকোনো সেবা খুললে সেটি এখানে সংরক্ষিত হবে।',
      not_title: 'নোটিশ বোর্ড',
      not_sub: 'মন্ত্রণালয়ের সর্বশেষ প্রজ্ঞাপন, পরিপত্র, অফিস আদেশ ও গুরুত্বপূর্ণ ঘোষণাসমূহ।',
      not_updated: 'হালনাগাদ ২৪ ডিসেম্বর ২০২৬',
      tab_notices: 'নোটিশ',
      tab_circulars: 'পরিপত্র',
      tab_orders: 'অফিস আদেশ',
      tab_news: 'খবর',
      not_filter_ph: 'এই তালিকায় খুঁজুন...',
      not_all: 'সকল নোটিশ দেখুন',
      not_read: 'পড়ুন',
      not_new: 'নতুন',
      not_empty: 'এই অনুসন্ধানে কোনো নোটিশ পাওয়া যায়নি।',
      lead_title: 'মন্ত্রণালয়ের নেতৃত্ব',
      lead_sub: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়ের নীতিনির্ধারণ ও প্রশাসনিক নেতৃত্বে নিয়োজিত কর্মকর্তাবৃন্দ।',
      lead_all: 'সকল কর্মকর্তার তালিকা',
      details_btn: 'বিস্তারিত',
      dir_title: 'মন্ত্রণালয়ের সেবাসমূহ ও প্রকাশযোগ্য তথ্য',
      dir_desc: 'প্রতিটি দাপ্তরিক বিভাগের সকল উপ-বিভাগে সরাসরি এক-ক্লিক প্রবেশাধিকার।',
      f_all: 'সকল (১৩)',
      f_orders: 'আদেশ ও ই-সেবা',
      f_account: 'জবাবদিহিতা',
      f_innov: 'উদ্ভাবন, বাজেট ও অন্যান্য',
      dir_show_all: 'সকল ১৩টি বিভাগ দেখুন',
      dir_show_less: 'সংক্ষিপ্ত তালিকা দেখুন',
      gal_title: 'মন্ত্রণালয়ের কার্যক্রম ও ফটোগ্যালারি',
      gal_sub: 'সাম্প্রতিক দাপ্তরিক সভা, জাতীয় দিবস উদযাপন এবং মাঠ পর্যায়ের প্রাথমিক শিক্ষা কার্যক্রম।',
      ag_title: 'অধীনস্থ দপ্তর ও সংস্থাসমূহ',
      ag_sub: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়ের আওতাধীন দপ্তর, ব্যুরো, একাডেমি ও ট্রাস্টের অফিসিয়াল ওয়েবসাইট।',
      ag_visit: 'ওয়েবসাইট দেখুন',
      help_title: 'জাতীয় জরুরি যোগাযোগ ও হেল্পলাইন',
      help_sub: 'সকল সরকারি তথ্য ও জরুরি নাগরিক সেবার ২৪/৭ হটলাইন নম্বরসমূহ।',
      num_333: '৩৩৩',
      h_333: 'সরকারি তথ্য',
      num_999: '৯৯৯',
      h_999: 'জরুরি সেবা',
      num_102: '১০২',
      h_102: 'ফায়ার সার্ভিস',
      help_expand: 'অন্যান্য ২০টি জাতীয় হেল্পলাইন দেখুন (মোট ২৩টি)',
      portal_kicker: 'বাংলাদেশ জাতীয় তথ্য বাতায়ন',
      portal_go: 'যান',
      opt_mopme: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়',
      opt_dpe: 'প্রাথমিক শিক্ষা অধিদপ্তর (DPE)',
      opt_bnfe: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো (BNFE)',
      opt_moe: 'শিক্ষা মন্ত্রণালয়',
      opt_cab: 'মন্ত্রিপরিষদ বিভাগ',
      ft_disclaimer: 'এই ওয়েবসাইটে প্রকাশিত সকল তথ্য সংশ্লিষ্ট সরকারি দপ্তর কর্তৃক নিয়মিত হালনাগাদ করা হয়। তথ্যের নির্ভুলতা ও নির্ভরযোগ্যতা নিশ্চিত করতে দপ্তর সর্বাত্মক চেষ্টা করে।',
      ft_terms: 'ব্যবহারের শর্তাবলি',
      ft_contact: 'যোগাযোগ',
      ft_glance: 'একনজরে',
      ft_privacy: 'গোপনীয়তা নীতিমালা',
      ft_updated: 'সাইটটি শেষ হালনাগাদ করা হয়েছে: বৃহস্পতিবার, ২৪ ডিসেম্বর ২০২৬',
      ft_plan: 'পরিকল্পনা ও বাস্তবায়নে: মন্ত্রিপরিষদ বিভাগ, এটুআই, বিসিসি, ডিওআইসিটি ও বেসিস',
      ft_support: 'কারিগরি সহায়তায়',
      a11y_h: 'অ্যাক্সেসিবিলিটি টুলস',
      a11y_sub: 'দৃষ্টি, পাঠযোগ্যতা এবং কম গতির ইন্টারনেট নিয়ন্ত্রণ',
      a11y_size: 'অক্ষরের আকার',
      sw_mono: 'মনোক্রোম (সাদাকালো)',
      sw_inv: 'রঙ উল্টান',
      sw_hc: 'উচ্চ কনট্রাস্ট',
      sw_cur: 'বড় কার্সার',
      sw_lnk: 'লিংক হাইলাইট',
      sw_hdg: 'শিরোনাম হাইলাইট',
      sw_gd: 'রিডিং গাইড',
      sw_lt: 'অ্যানিমেশন কমান (লাইট মোড)',
      a11y_speak: 'পাতাটি শুনুন',
      a11y_stop: 'পাঠ বন্ধ করুন',
      a11y_reset: 'রিসেট করুন',
      a11y_nvda: 'বিনামূল্যে স্ক্রিন রিডার ডাউনলোড (NVDA) ↗',
      toggle_btn: 'EN',
      toast_empty: 'অনুসন্ধানের জন্য একটি শব্দ লিখুন।',
      search_results_title: 'পোর্টাল অনুসন্ধানের ফলাফল',
      search_no_match: 'আপনার অনুসন্ধানের সাথে মিলে এমন কোনো তথ্য পাওয়া যায়নি।',
      close_btn: 'বন্ধ করুন',
      print_btn: 'প্রিন্ট করুন',
      open_portal_btn: 'সংশ্লিষ্ট পোর্টাল খুলুন ↗',
      all_notices_title: 'সকল নোটিশ, পরিপত্র ও অফিস আদেশ',
    },
    en: {
      title: 'Ministry of Primary and Mass Education — Government of Bangladesh',
      skip: 'Skip to main content',
      nav_home: 'Home',
      nav_about: 'About',
      nav_officers: 'Officers',
      nav_services: 'Services',
      nav_depts: 'Departments',
      nav_projects: 'Projects',
      nav_notices: 'Notices',
      nav_gallery: 'Gallery',
      nav_helplines: 'Helplines',
      dd_history: 'History & Background',
      dd_vision: 'Vision & Mission',
      dd_functions: 'Main Functions',
      dd_organogram: 'Organogram & Structure',
      dd_leadership: 'Ministry Leadership',
      dd_officers: 'Officers Directory',
      dd_work: 'Work Distribution',
      dd_grs: 'Info & GRS Officers',
      dd_transfer: 'Online Teacher Transfer',
      dd_ipemis: 'IPEMIS Management Portal',
      dd_scholar: 'Primary Scholarship Results',
      dd_charter: 'Citizen Charter',
      dd_dpe: 'Directorate of Primary Education (DPE) ↗',
      dd_bnfe: 'Bureau of Non-Formal Education (BNFE) ↗',
      dd_nape: 'National Academy (NAPE) ↗',
      dd_skt: 'Shishu Kollyan Trust (SKT) ↗',
      search_label: 'Search portal',
      search_ph: 'Search portal...',
      search_go: 'Go',
      gov_label: 'Government of Bangladesh',
      brand_title: 'Ministry of Primary & Mass Education',
      h_line1: 'Primary &',
      h_line2: 'Mass',
      h_line3: 'Education',
      lead: 'Official digital gateway for primary school notices, online teacher transfers, IPEMIS records, and public education services across Bangladesh.',
      cta_primary: 'Explore services',
      cta_secondary: 'Latest notices',
      kpi1_num: '65,566+',
      kpi1_lbl: 'Govt Primary Schools',
      kpi2_num: '384,000+',
      kpi2_lbl: 'Teachers & Officers',
      kpi3_num: '64 Districts',
      kpi3_lbl: 'Coverage Nationwide',
      quick_title: 'Quick Access Services',
      quick_sub: 'Choose your role to jump directly into essential public primary education services.',
      p_teachers: 'Teachers',
      p_students: 'Parents & Students',
      p_officers: 'Officers & Citizens',
      p_recent: 'Recently Visited',
      quick_mode_recent: 'Services you recently opened on this device',
      quick_clear: 'Clear list',
      recent_empty: 'You have not opened any service yet. Select any quick service to save it here.',
      not_title: 'Notice Board',
      not_sub: 'Latest government orders, circulars, office orders, and official ministry updates.',
      not_updated: 'Verified 24 Dec 2026',
      tab_notices: 'Notices',
      tab_circulars: 'Circulars',
      tab_orders: 'Office Orders',
      tab_news: 'News',
      not_filter_ph: 'Filter this list...',
      not_all: 'Browse all notices',
      not_read: 'Read',
      not_new: 'New',
      not_empty: 'No notices match your filter.',
      lead_title: 'Ministry Leadership',
      lead_sub: 'Senior leadership guiding national primary education policy and administration.',
      lead_all: 'All officers directory',
      details_btn: 'Details',
      dir_title: 'Ministry Services & Public Disclosures',
      dir_desc: 'All 13 official portal categories with direct one-click access to every subsection.',
      f_all: 'All (13)',
      f_orders: 'Orders & e-Services',
      f_account: 'Accountability',
      f_innov: 'Innovation, Budget & More',
      dir_show_all: 'Show all 13 sections',
      dir_show_less: 'Show fewer sections',
      gal_title: 'Ministry Activities & Photo Gallery',
      gal_sub: 'Recent official meetings, national observances, and primary education field initiatives.',
      ag_title: 'Subordinate Agencies & Institutions',
      ag_sub: 'Official portals of directorates, bureaus, academies, and trusts under the ministry.',
      ag_visit: 'Visit portal',
      help_title: 'Emergency Contacts & National Helplines',
      help_sub: '24/7 government information and emergency civic hotline numbers across Bangladesh.',
      num_333: '333',
      h_333: 'Govt Info',
      num_999: '999',
      h_999: 'Emergency',
      num_102: '102',
      h_102: 'Fire Service',
      help_expand: 'View 20 additional national helplines (23 total)',
      portal_kicker: 'Bangladesh National Portal',
      portal_go: 'Show',
      opt_mopme: 'Primary & Mass Education',
      opt_dpe: 'Directorate of Primary Education (DPE)',
      opt_bnfe: 'Bureau of Non-Formal Education (BNFE)',
      opt_moe: 'Ministry of Education',
      opt_cab: 'Cabinet Division',
      ft_disclaimer: 'All information published on this website is regularly updated by the respective government office. The office makes every effort to ensure that the information is accurate, correct, and reliable.',
      ft_terms: 'Terms of Use',
      ft_contact: 'Contact',
      ft_glance: 'At a Glance',
      ft_privacy: 'Privacy Policy',
      ft_updated: 'Site was last updated on: Thursday, December 24, 2026',
      ft_plan: 'Planning and Implementation: Cabinet Division, a2i, BCC, DOICT, BASIS',
      ft_support: 'Technical Support',
      a11y_h: 'Accessibility Tools',
      a11y_sub: 'Display, vision, and low-bandwidth controls',
      a11y_size: 'Text Size',
      sw_mono: 'Monochrome',
      sw_inv: 'Invert Colors',
      sw_hc: 'High Contrast',
      sw_cur: 'Big Cursor',
      sw_lnk: 'Highlight Links',
      sw_hdg: 'Highlight Headings',
      sw_gd: 'Reading Guide',
      sw_lt: 'Reduce Animations (Lite Mode)',
      a11y_speak: 'Read Aloud',
      a11y_stop: 'Stop Reading',
      a11y_reset: 'Reset All',
      a11y_nvda: 'Download Free Screen Reader (NVDA) ↗',
      toggle_btn: 'বাংলা',
      toast_empty: 'Enter a keyword to search.',
      search_results_title: 'Portal Search Results',
      search_no_match: 'No matching notices, services, or directory items found.',
      close_btn: 'Close',
      print_btn: 'Print',
      open_portal_btn: 'Open Official Service ↗',
      all_notices_title: 'All Notices, Circulars & Office Orders',
    },
  };

  /* Duotone SVG icons harmonized strictly to the hero emerald/gold palette */
  const PERSONA_SERVICES = {
    teachers: [
      {
        id: 'teacher-transfer',
        svg: '<path d="M16 4l4 4-4 4V9H5V7h11V4z" fill="#006A4E"/><path d="M8 20l-4-4 4-4v3h11v2H8v3z" fill="#F4B400"/>',
        title: { bn: 'অনলাইন শিক্ষক বদলি', en: 'Online Teacher Transfer' },
        desc: { bn: 'সরকারি প্রাথমিক বিদ্যালয়ের শিক্ষকদের বদলির আবেদন ও অগ্রগতি যাচাই।', en: 'Submit and track government primary teacher transfer applications.' },
        url: 'https://dpe.gov.bd/',
      },
      {
        id: 'ipemis',
        svg: '<path d="M12 3L2 8l10 5 10-5-10-5z" fill="#006A4E"/><path d="M2 13l10 5 10-5v3l-10 5-10-5v-3z" fill="#43A047"/><circle cx="12" cy="8" r="1.8" fill="#F4B400"/>',
        title: { bn: 'আইপিইএমআইএস পোর্টাল', en: 'IPEMIS School Portal' },
        desc: { bn: 'বিদ্যালয়, শিক্ষার্থী ও শিক্ষকদের সমন্বিত তথ্য ব্যবস্থাপনা।', en: 'Integrated Primary Education Management Information System records.' },
        url: 'https://ipemis.dpe.gov.bd/',
      },
      {
        id: 'gradation',
        svg: '<rect x="3" y="13" width="4.5" height="8" rx="1.2" fill="#43A047"/><rect x="9.75" y="9" width="4.5" height="12" rx="1.2" fill="#F4B400"/><rect x="16.5" y="4" width="4.5" height="17" rx="1.2" fill="#006A4E"/>',
        title: { bn: 'সমন্বিত গ্রেডেশন তালিকা', en: 'Integrated Gradation' },
        desc: { bn: 'প্রধান ও সহকারী শিক্ষকদের জ্যেষ্ঠতা ও পদোন্নতি তালিকা।', en: 'Official seniority and promotion list across districts.' },
        url: 'https://dpe.gov.bd/',
      },
      {
        id: 'ex-leave',
        svg: '<circle cx="12" cy="12" r="9.5" fill="#006A4E"/><path d="M2.5 12h19M12 2.5c2.6 2.8 4 6 4 9.5s-1.4 6.7-4 9.5c-2.6-2.8-4-6-4-9.5s1.4-6.7 4-9.5z" stroke="#FAFBF8" stroke-width="1.5" fill="none"/><circle cx="17.5" cy="7" r="2.2" fill="#F4B400"/>',
        title: { bn: 'বহিঃবাংলাদেশ ছুটি ও এনওসি', en: 'Ex-Bangladesh Leave & NOC' },
        desc: { bn: 'বিদেশ ভ্রমণের সরকারি আদেশ (জিও) ও পাসপোর্ট অনাপত্তিপত্র।', en: 'Foreign travel government orders and passport NOC portal.' },
        url: 'https://mopme.gov.bd/',
      },
    ],
    students: [
      {
        id: 'scholarship',
        svg: '<path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3 6.2 20.4l1.1-6.5-4.7-4.6 6.5-.9L12 2.5z" fill="#F4B400"/><circle cx="12" cy="12" r="3" fill="#006A4E"/>',
        title: { bn: 'বৃত্তি পরীক্ষার ফলাফল', en: 'Scholarship Results' },
        desc: { bn: 'প্রাথমিক বৃত্তি পরীক্ষার ব্যক্তিগত ও উপজেলাভিত্তিক মেধা ফলাফল।', en: 'Lookup primary scholarship exam outcomes and upazila merit lists.' },
        url: 'https://dpe.gov.bd/',
      },
      {
        id: 'stipend',
        svg: '<path d="M12 2L4 5.5v6.2c0 5.1 3.4 9.6 8 10.8 4.6-1.2 8-5.7 8-10.8V5.5L12 2z" fill="#006A4E"/><path d="M9 12l2 2 4-4" stroke="#F4B400" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
        title: { bn: 'উপবৃত্তি ও বিদ্যালয় তথ্য', en: 'Stipend & School Info' },
        desc: { bn: 'প্রাথমিক শিক্ষা উপবৃত্তি বিতরণ ও জেলাভিত্তিক বিদ্যালয়ের নির্দেশিকা।', en: 'Primary student stipend distribution notices and school guidelines.' },
        url: 'https://dpe.gov.bd/',
      },
      {
        id: 'citizen-charter',
        svg: '<circle cx="9" cy="8" r="3.5" fill="#006A4E"/><path d="M2.5 19.5c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5v1h-13v-1z" fill="#006A4E"/><circle cx="16.8" cy="9" r="2.7" fill="#F4B400"/><path d="M14.5 19.5v-1c0-2 1.8-3.8 4.2-4.2" stroke="#43A047" stroke-width="2" stroke-linecap="round" fill="none"/>',
        title: { bn: 'সিটিজেন চার্টার', en: 'Citizen Charter' },
        desc: { bn: 'মন্ত্রণালয়ের নাগরিক সেবার নির্ধারিত সময়সীমা ও সেবা প্রাপ্তির অধিকার।', en: 'Published public service delivery timelines and citizen rights.' },
        url: '#directory',
      },
      {
        id: 'grs',
        svg: '<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#006A4E"/><rect x="11" y="7" width="2" height="5.5" rx="1" fill="#FAFBF8"/><circle cx="12" cy="14.8" r="1.3" fill="#F4B400"/>',
        title: { bn: 'মতামত ও অভিযোগ (GRS)', en: 'Parent Feedback & GRS' },
        desc: { bn: 'সরকারি প্রাথমিক শিক্ষাসেবা বিষয়ে অনলাইনে অভিযোগ ও মতামত দাখিল।', en: 'Submit and track online civic grievances through national GRS.' },
        url: 'https://grs.gov.bd/',
      },
    ],
    officers: [
      {
        id: 'pds',
        svg: '<circle cx="10" cy="8" r="4" fill="#006A4E"/><path d="M3 20c0-3.5 3.1-6 7-6s7 2.5 7 6v1H3v-1z" fill="#006A4E"/><circle cx="18" cy="11" r="3" fill="#F4B400"/>',
        title: { bn: 'কর্মকর্তাদের পিডিএস', en: 'Field Officer PDS' },
        desc: { bn: 'জেলা ও উপজেলা পর্যায়ের শিক্ষা কর্মকর্তাদের ব্যক্তিগত তথ্যভাণ্ডার।', en: 'Personnel Data Sheet profiles for district and upazila education officers.' },
        url: 'https://dpe.gov.bd/',
      },
      {
        id: 'estore',
        svg: '<path d="M12 2L3 6.5v11L12 22l9-4.5v-11L12 2z" fill="#006A4E"/><path d="M12 11.5L3 6.5l9-4.5 9 4.5-9 5z" fill="#43A047"/><circle cx="12" cy="15.5" r="2" fill="#F4B400"/>',
        title: { bn: 'ই-স্টোর ব্যবস্থাপনা', en: 'e-Store Management' },
        desc: { bn: 'শিক্ষা উপকরণ ও দাপ্তরিক সরঞ্জামের মজুত ও বিতরণ পর্যবেক্ষণ।', en: 'Digital inventory and distribution management for academic supplies.' },
        url: 'https://mopme.gov.bd/',
      },
      {
        id: 'rti',
        svg: '<circle cx="12" cy="12" r="9.5" fill="#006A4E"/><circle cx="12" cy="7.5" r="1.6" fill="#F4B400"/><rect x="10.8" y="10.5" width="2.4" height="6.5" rx="1.2" fill="#FAFBF8"/>',
        title: { bn: 'তথ্য অধিকার (RTI)', en: 'Right to Information (RTI)' },
        desc: { bn: 'দায়িত্বপ্রাপ্ত তথ্য কর্মকর্তা, আপিল কর্তৃপক্ষ ও তথ্য প্রাপ্তির ফরম।', en: 'Designated RTI officers, proactive disclosures, and application forms.' },
        url: '#directory',
      },
      {
        id: 'gpms',
        svg: '<path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#006A4E"/><rect x="7" y="10" width="8" height="2" rx="1" fill="#FAFBF8"/><rect x="7" y="14" width="6" height="2" rx="1" fill="#F4B400"/>',
        title: { bn: 'জিপিএমএস ও শুদ্ধাচার', en: 'GPMS & NIS Reports' },
        desc: { bn: 'বার্ষিক কর্মসম্পাদন চুক্তি (এপিএ) ফলাফল ও শুদ্ধাচার কর্মপরিকল্পনা।', en: 'Governance performance monitoring results and integrity workplans.' },
        url: '#directory',
      },
    ],
  };

  const BULLETINS = {
    notices: [
      {
        id: 'n1',
        memo: '38.00.0000.001.19.014.26-412',
        date: { bn: '২২ ডিসেম্বর ২০২৬', en: '22 Dec 2026' },
        cat: { bn: 'যোগদানপত্র', en: 'Joining Endorsement' },
        isNew: true,
        title: {
          bn: 'যোগদানপত্রের পৃষ্ঠাংকন — জনাব জান্নাতুল ফেরদৌস স্বর্ণা, পরিসংখ্যান কর্মকর্তা, প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়।',
          en: 'Joining Endorsement — Ms. Jannatul Ferdous Swarna, Statistics Officer, Ministry of Primary and Mass Education.',
        },
        summary: {
          bn: 'জনাব জান্নাতুল ফেরদৌস স্বর্ণা, পরিসংখ্যান কর্মকর্তা-এর প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়ে যোগদানপত্র যথাযথ কর্তৃপক্ষের অনুমোদনক্রমে পৃষ্ঠাংকন ও সংশ্লিষ্ট দপ্তরসমূহে প্রেরণ করা হয়েছে।',
          en: 'The joining endorsement for Ms. Jannatul Ferdous Swarna, Statistics Officer at the Ministry of Primary and Mass Education, has been formally approved and circulated to the relevant accounts and administrative offices.',
        },
      },
      {
        id: 'n2',
        memo: '38.00.0000.002.08.009.26-389',
        date: { bn: '১৫ ডিসেম্বর ২০২৬', en: '15 Dec 2026' },
        cat: { bn: 'বহিঃবাংলাদেশ ছুটি', en: 'Ex-Bangladesh Leave' },
        isNew: false,
        title: {
          bn: 'জনাব মোঃ আখতারুল ইসলাম, উপজেলা প্রাথমিক শিক্ষা অফিসার, ভূরুঙ্গামারী, কুড়িগ্রাম-কে পবিত্র ওমরা পালনের জন্য বহিঃবাংলাদেশ অর্জিত ছুটি মঞ্জুর।',
          en: 'Earned leave (Ex-Bangladesh) granted to Mr. Md. Akhtarul Islam, Upazila Primary Education Officer, Bhurungamari, Kurigram for Holy Umrah.',
        },
        summary: {
          bn: 'পবিত্র ওমরা হজ পালনের উদ্দেশ্যে সৌদি আরব ভ্রমণের জন্য ১৫ (পনেরো) দিনের বহিঃবাংলাদেশ অর্জিত ছুটি শর্তসাপেক্ষে মঞ্জুর করা হয়েছে।',
          en: 'Fifteen (15) days of Ex-Bangladesh earned leave has been granted to travel to Saudi Arabia for performing Holy Umrah, subject to standard government travel terms.',
        },
      },
      {
        id: 'n3',
        memo: '38.00.0000.004.11.021.26-374',
        date: { bn: '১৪ ডিসেম্বর ২০২৬', en: '14 Dec 2026' },
        cat: { bn: 'নিয়োগ ও পদায়ন', en: 'Appointment' },
        isNew: false,
        title: {
          bn: 'প্রাথমিক শিক্ষা অধিদপ্তরের পিটিআই ইন্সট্রাক্টর পদে নিয়োগপূর্বক পদায়ন সংক্রান্ত প্রজ্ঞাপন।',
          en: 'Appointment and posting order for PTI Instructor positions under the Directorate of Primary Education (DPE).',
        },
        summary: {
          bn: 'বাংলাদেশ সরকারি কর্ম কমিশনের সুপারিশক্রমে নবনিয়োগপ্রাপ্ত পিটিআই ইন্সট্রাক্টরগণকে সংশ্লিষ্ট প্রাইমারি টিচার্স ট্রেনিং ইনস্টিটিউটে (পিটিআই) পদায়ন করা হয়েছে।',
          en: 'Newly appointed PTI Instructors recommended by the Bangladesh Public Service Commission have been posted to their respective Primary Teachers Training Institutes.',
        },
      },
      {
        id: 'n4',
        memo: '38.00.0000.005.11.008.26-370',
        date: { bn: '১৪ ডিসেম্বর ২০২৬', en: '14 Dec 2026' },
        cat: { bn: 'নিয়োগ ও পদায়ন', en: 'Appointment' },
        isNew: false,
        title: {
          bn: 'উপানুষ্ঠানিক শিক্ষা ব্যুরোর সহকারী পরিচালক পদে নিয়োগপূর্বক পদায়ন সংক্রান্ত প্রজ্ঞাপন।',
          en: 'Appointment and posting order for Assistant Director positions under the Bureau of Non-Formal Education (BNFE).',
        },
        summary: {
          bn: 'উপানুষ্ঠানিক শিক্ষা ব্যুরোর অধীনে সহকারী পরিচালক পদে নির্বাচিত কর্মকর্তাদের পদায়ন ও যোগদান নির্দেশনা জারি করা হয়েছে।',
          en: 'Posting and joining instructions have been issued for newly selected Assistant Directors serving under the Bureau of Non-Formal Education (BNFE).',
        },
      },
    ],
    circulars: [
      {
        id: 'c1',
        memo: '38.00.0000.009.16.004.26-352',
        date: { bn: '১১ ডিসেম্বর ২০২৬', en: '11 Dec 2026' },
        cat: { bn: 'নীতিমালা', en: 'Policy' },
        isNew: false,
        title: {
          bn: '২০২৭ শিক্ষাবর্ষের প্রাথমিক বিদ্যালয়ের শিক্ষা উপকরণ বিতরণ ও আইপিইএমআইএস মজুত ব্যবস্থাপনা সংক্রান্ত সংশোধিত নির্দেশিকা।',
          en: 'Revised operational guidelines for primary school academic supply distribution and IPEMIS inventory tracking (2027).',
        },
        summary: {
          bn: 'সকল জেলা ও উপজেলা প্রাথমিক শিক্ষা অফিসকে ২০২৭ শিক্ষাবর্ষের পাঠ্যবই ও শিখন সামগ্রী বিতরণ তথ্য আইপিইএমআইএস সিস্টেমে হালনাগাদ করার নির্দেশনা দেওয়া হয়েছে।',
          en: 'All District and Upazila Primary Education Offices are instructed to update 2027 academic textbook and learning supply receipts in real time inside IPEMIS.',
        },
      },
      {
        id: 'c2',
        memo: '38.00.0000.008.22.011.26-331',
        date: { bn: '০৮ ডিসেম্বর ২০২৬', en: '08 Dec 2026' },
        cat: { bn: 'বৃত্তি পরীক্ষা', en: 'Scholarship' },
        isNew: false,
        title: {
          bn: 'প্রাথমিক বৃত্তি পরীক্ষার ফলাফল যাচাইকরণ এবং উপজেলাভিত্তিক মেধাতালিকা সংক্রান্ত পরিপত্র।',
          en: 'Notification regarding Primary Scholarship Examination result verification and upazila merit lists.',
        },
        summary: {
          bn: 'উপজেলাভিত্তিক প্রাথমিক বৃত্তির মেধাতালিকা চূড়ান্তকরণ ও অভিভাবকদের জন্য অনলাইন ফলাফল যাচাই প্রক্রিয়া এই পরিপত্রে উল্লেখ করা হয়েছে।',
          en: 'Details the verification schedule for upazila merit lists and the public lookup procedure for parents and primary schools.',
        },
      },
    ],
    orders: [
      {
        id: 'o1',
        memo: '38.00.0000.011.06.003.26-346',
        date: { bn: '১০ ডিসেম্বর ২০২৬', en: '10 Dec 2026' },
        cat: { bn: 'অফিস আদেশ', en: 'Office Order' },
        isNew: false,
        title: {
          bn: 'প্রাথমিক শিক্ষা উন্নয়ন কর্মসূচি (পিইডিপি-৪) এর বিভাগীয় পরিবীক্ষণ কমিটি গঠন সংক্রান্ত অফিস আদেশ।',
          en: 'Formation of Divisional Monitoring Committees for Primary Education Development Program (PEDP-4).',
        },
        summary: {
          bn: 'পিইডিপি-৪ এর মাঠ পর্যায়ের অবকাঠামো ও গুণগত শিক্ষা কার্যক্রম তদারকির জন্য ৮টি বিভাগে পরিবীক্ষণ কমিটি গঠন করা হয়েছে।',
          en: 'Divisional monitoring committees across all 8 administrative divisions have been constituted to review PEDP-4 school infrastructure and learning quality milestones.',
        },
      },
      {
        id: 'o2',
        memo: '38.00.0000.004.19.017.26-318',
        date: { bn: '০৫ ডিসেম্বর ২০২৬', en: '05 Dec 2026' },
        cat: { bn: 'পদায়ন', en: 'Transfer' },
        isNew: false,
        title: {
          bn: 'সহকারী উপজেলা শিক্ষা অফিসারদের (ব্যাচ ২০২৬) যোগদান ও পদায়ন সংক্রান্ত অফিস আদেশ।',
          en: 'Joining endorsement and posting order for Assistant Upazila Education Officers (Batch 2026).',
        },
        summary: {
          bn: 'ব্যাচ ২০২৬-এর সহকারী উপজেলা শিক্ষা অফিসারগণের জেলাভিত্তিক পদায়ন তালিকা ও নির্ধারিত তারিখের মধ্যে যোগদানের নির্দেশনা প্রকাশ করা হয়েছে।',
          en: 'District-wise posting allocations and joining deadlines for Batch 2026 Assistant Upazila Education Officers.',
        },
      },
    ],
    news: [
      {
        id: 'w1',
        memo: 'Press Release / APSC-2026',
        date: { bn: '১৮ ডিসেম্বর ২০২৬', en: '18 Dec 2026' },
        cat: { bn: 'মূল সংবাদ', en: 'Highlight' },
        isNew: true,
        title: {
          bn: 'পিইডিপি-৪ বার্ষিক প্রাথমিক বিদ্যালয় শুমারি (এপিএসসি) ২০২৬ সারসংক্ষেপ ও আইপিইএমআইএস যাচাই নির্দেশিকা প্রকাশিত।',
          en: 'PEDP-4 Annual Primary School Census (APSC) 2026 national summary and IPEMIS verification guidelines published.',
        },
        summary: {
          bn: 'দেশের ৬৫,৫৬৬টিরও বেশি সরকারি প্রাথমিক বিদ্যালয়ের শিক্ষার্থী উপস্থিতি, শিক্ষক অনুপাত ও শ্রেণিকক্ষ অবকাঠামোর জাতীয় সারসংক্ষেপ প্রকাশ করা হয়েছে।',
          en: 'The national summary of attendance, teacher ratios, and school readiness across 65,566+ government primary schools is now available for review.',
        },
      },
    ],
  };

  const LEADERSHIP = [
    {
      img: 'assets/minister.jpg',
      name: { bn: 'ড. আ ন ম এহছানুল হক মিলন', en: 'Dr. A N M Ehsanul Hoque Milon' },
      role: { bn: 'মাননীয় মন্ত্রী', en: 'Honorable Minister' },
      bio: {
        bn: 'দেশের ৬৫,৫৬৬টিরও বেশি সরকারি প্রাথমিক বিদ্যালয়ের নীতি-নির্ধারণ, সর্বজনীন সাক্ষরতা ও প্রাথমিক শিক্ষার মানোন্নয়নে নেতৃত্ব দিচ্ছেন।',
        en: 'Leads national policy for 65,566+ government primary schools, universal literacy, and primary education modernization across Bangladesh.',
      },
    },
    {
      img: 'assets/state-minister.jpg',
      name: { bn: 'জনাব ববি হাজ্জাজ', en: 'Mr. Bobby Hajjaj' },
      role: { bn: 'মাননীয় প্রতিমন্ত্রী', en: 'Honorable State Minister' },
      bio: {
        bn: 'প্রাথমিক শিক্ষাক্রম আধুনিকায়ন, শিক্ষকদের দক্ষতা উন্নয়ন এবং অন্তর্ভুক্তিমূলক ডিজিটাল শিক্ষা নিশ্চিতে কাজ করছেন।',
        en: 'Supports primary curriculum modernization, teacher capacity building, and inclusive digital education delivery.',
      },
    },
    {
      img: 'assets/secretary.jpg',
      name: { bn: 'মোঃ দাউদ মিয়া এনডিসি', en: 'Md. Daud Miah ndc' },
      role: { bn: 'সচিব', en: 'Secretary' },
      bio: {
        bn: 'মন্ত্রণালয়ের প্রশাসনিক কার্যক্রম, পিইডিপি-৪ বাস্তবায়ন এবং মাঠ পর্যায়ের প্রাথমিক শিক্ষা ব্যবস্থাপনা তদারকি করছেন।',
        en: 'Oversees ministry administration, PEDP-4 implementation, and field-level primary education governance nationwide.',
      },
    },
  ];

  const DIRECTORY = [
    {
      group: 'orders',
      svg: '<path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#006A4E"/><path d="M14 2v5h5l-5-5z" fill="#43A047"/><rect x="7" y="10" width="7" height="1.8" rx="0.9" fill="#FAFBF8"/><rect x="7" y="13.5" width="9" height="1.8" rx="0.9" fill="#FAFBF8"/><circle cx="15.5" cy="17.5" r="2.2" fill="#F4B400"/>',
      title: { bn: 'প্রজ্ঞাপন, পরিপত্র ও অফিস আদেশ', en: 'GO / Circular / Notice / Order' },
      links: [
        { bn: 'প্রজ্ঞাপন ও পরিপত্র', en: 'Government Order' },
        { bn: 'অফিস আদেশ', en: 'Office Order' },
        { bn: 'বিদেশ ভ্রমণের জিও ও পাসপোর্ট এনওসি', en: 'Ex-Bangladesh GO / NOC for Passport' },
        { bn: 'দরপত্র, নিয়োগ ও অন্যান্য বিজ্ঞপ্তি', en: 'Tender / Circular / Notice' },
      ],
    },
    {
      group: 'orders',
      svg: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 16.5v-11z" fill="#006A4E"/><path d="M6.5 16.5H20V20a1 1 0 0 1-1 1H6.5a2.5 2.5 0 0 1 0-5z" fill="#F4B400"/><rect x="8" y="6.5" width="8" height="1.8" rx="0.9" fill="#FAFBF8"/><rect x="8" y="10" width="6" height="1.8" rx="0.9" fill="#FAFBF8"/>',
      title: { bn: 'আইন, বিধি, নীতিমালা ও প্রকাশনা', en: 'Laws, Rules, Policies & Publications' },
      links: [
        { bn: 'আইন ও বিধিমালাসমূহ', en: 'Acts & Rules' },
        { bn: 'নীতিমালা, নির্দেশিকা ও ম্যানুয়াল', en: 'Policies / Guidelines / Manuals' },
        { bn: 'বার্ষিক প্রতিবেদন', en: 'Annual Report' },
        { bn: 'অন্যান্য প্রকাশনা', en: 'Other Publications' },
      ],
    },
    {
      group: 'orders',
      svg: '<rect x="3" y="4" width="18" height="12" rx="2.5" fill="#006A4E"/><rect x="5.5" y="6.5" width="13" height="7" rx="1" fill="#FAFBF8"/><path d="M9.5 9.8l1.6 1.6 3.4-3.4" stroke="#006A4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M8 19.5h8" stroke="#F4B400" stroke-width="2.4" stroke-linecap="round"/>',
      title: { bn: 'নাগরিক ই-সেবা', en: 'e-Service' },
      links: [
        { bn: 'আইপিইএমআইএস সিস্টেম', en: 'IPEMIS System' },
        { bn: 'অনলাইন শিক্ষক বদলি', en: 'Online Teachers Transfer' },
        { bn: 'বহিঃবাংলাদেশ ছুটি ব্যবস্থাপনা', en: 'Ex-Leave Management System' },
        { bn: 'সমন্বিত গ্রেডেশন ব্যবস্থাপনা', en: 'Integrated Gradation Management' },
      ],
    },
    {
      group: 'accountability',
      svg: '<circle cx="9" cy="8" r="3.5" fill="#006A4E"/><path d="M2.5 19.5c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5v1h-13v-1z" fill="#006A4E"/><circle cx="16.8" cy="9" r="2.7" fill="#F4B400"/>',
      title: { bn: 'সিটিজেন চার্টার', en: 'Citizen Charter' },
      links: [
        { bn: 'মন্ত্রণালয়ের সিটিজেন চার্টার', en: 'Citizen Charter' },
        { bn: 'ফোকাল পয়েন্ট ও পরিবীক্ষণ কমিটি', en: 'Focal Point / Committee' },
        { bn: 'ত্রৈমাসিক ও বার্ষিক মূল্যায়ন প্রতিবেদন', en: 'Quarterly / Annual Monitoring Report' },
        { bn: 'আইন, বিধি ও পরিপত্রসমূহ', en: 'Laws / Policies / Circulars' },
      ],
    },
    {
      group: 'accountability',
      svg: '<rect x="3" y="13" width="4.2" height="8" rx="1.2" fill="#43A047"/><rect x="9.9" y="9" width="4.2" height="12" rx="1.2" fill="#F4B400"/><rect x="16.8" y="4" width="4.2" height="17" rx="1.2" fill="#006A4E"/>',
      title: { bn: 'সরকারি কর্মসম্পাদন পরিবীক্ষণ (GPMS)', en: 'Governance Performance Monitoring (GPMS)' },
      links: [
        { bn: 'জিপিএমএস নির্দেশিকা ও ফোকাল পয়েন্ট', en: 'GPMS Guidelines / Team / Focal Point' },
        { bn: 'স্ব স্ব অফিসের জিপিএমএস ও ফলাফল', en: 'GPMS & Result' },
        { bn: 'পরিবীক্ষণ ও মূল্যায়ন প্রতিবেদন', en: 'Monitoring & Evaluation Report' },
        { bn: 'জিপিএমএস সফটওয়্যার লিংক', en: 'GPMS Software Link' },
      ],
    },
    {
      group: 'accountability',
      svg: '<path d="M12 2L4 5.5v6.2c0 5.1 3.4 9.6 8 10.8 4.6-1.2 8-5.7 8-10.8V5.5L12 2z" fill="#006A4E"/><path d="M9 12l2 2 4-4" stroke="#F4B400" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
      title: { bn: 'জাতীয় শুদ্ধাচার কৌশল (NIS)', en: 'National Integrity Strategy (NIS)' },
      links: [
        { bn: 'শুদ্ধাচার কৌশল কর্মপরিকল্পনা', en: 'NIS Annual Work-plan' },
        { bn: 'ত্রৈমাসিক বাস্তবায়ন অগ্রগতি', en: 'Quarterly Progress' },
        { bn: 'প্রজ্ঞাপন, নীতিমালা ও কার্যবিবরণী', en: 'GO / Policy / Circular / Minutes' },
        { bn: 'শুদ্ধাচার ফোকাল পয়েন্ট ও কমিটি', en: 'NIS Focal Point' },
      ],
    },
    {
      group: 'accountability',
      svg: '<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#006A4E"/><rect x="11" y="7" width="2" height="5.5" rx="1" fill="#FAFBF8"/><circle cx="12" cy="14.8" r="1.25" fill="#F4B400"/>',
      title: { bn: 'অভিযোগ প্রতিকার ব্যবস্থাপনা (GRS)', en: 'Grievance Redress System (GRS)' },
      links: [
        { bn: 'অভিযোগ নিষ্পত্তি ও আপিল কর্মকর্তা', en: 'GRS Officers' },
        { bn: 'মাসিক ও বার্ষিক পরিবীক্ষণ প্রতিবেদন', en: 'Monthly / Quarterly / Annual Report' },
        { bn: 'অনলাইনে অভিযোগ দাখিল', en: 'Grievance Submission' },
        { bn: 'অভিযোগ প্রতিকার বিধি ও নির্দেশিকা', en: 'Laws / Rules / Policies / Guidelines' },
      ],
    },
    {
      group: 'accountability',
      svg: '<circle cx="12" cy="12" r="9.5" fill="#006A4E"/><circle cx="12" cy="7.5" r="1.5" fill="#F4B400"/><rect x="10.8" y="10.5" width="2.4" height="6.5" rx="1.2" fill="#FAFBF8"/>',
      title: { bn: 'তথ্য অধিকার (RTI)', en: 'Right to Information (RTI)' },
      links: [
        { bn: 'তথ্য প্রদানকারী ও আপিল কর্মকর্তা', en: 'Responsible Officer & Appellate Authority' },
        { bn: 'তথ্য অধিকার আইন, বিধি ও নির্দেশিকা', en: 'Act / Rules / Guidelines' },
        { bn: 'স্বতঃপ্রণোদিত প্রকাশযোগ্য তথ্যসমূহ', en: 'Proactively Disclosed Information' },
        { bn: 'তথ্য প্রাপ্তির আবেদন ও আপিল ফরম', en: 'Application / Appeal / Complain Forms' },
      ],
    },
    {
      group: 'innovation',
      svg: '<path d="M12 2a7 7 0 0 0-4.4 12.4c.7.6 1.1 1.4 1.2 2.3h6.4c.1-.9.5-1.7 1.2-2.3A7 7 0 0 0 12 2z" fill="#F4B400"/><rect x="9" y="17.8" width="6" height="2" rx="1" fill="#006A4E"/><rect x="10" y="20.5" width="4" height="1.8" rx="0.9" fill="#004E39"/>',
      title: { bn: 'ইনোভেশন কার্যক্রম', en: 'Innovation Activity' },
      links: [
        { bn: 'প্রজ্ঞাপন, নীতিমালা ও প্রতিবেদন', en: 'Notification / Policies / Publication / Report' },
        { bn: 'ইনোভেশন টিম', en: 'Innovation Team' },
        { bn: 'ইনোভেশন কর্মপরিকল্পনা', en: 'Innovation Workplan' },
        { bn: 'উদ্ভাবনী সেবাসমূহ', en: 'Innovative Services' },
      ],
    },
    {
      group: 'innovation',
      svg: '<circle cx="12" cy="12" r="9.5" fill="#006A4E"/><path d="M7.5 12.2l3 3 6-6.2" stroke="#FAFBF8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="18" cy="18" r="3" fill="#F4B400"/>',
      title: { bn: 'সেবা সহজিকরণ', en: 'Service Simplification' },
      links: [
        { bn: 'সেবা সহজিকরণ ম্যানুয়াল', en: 'Service Simplification Manual' },
        { bn: 'সহজিকৃত সেবার তালিকা', en: 'List of Simplified Services' },
      ],
    },
    {
      group: 'innovation',
      svg: '<circle cx="11" cy="13" r="7.5" fill="#006A4E"/><text x="11" y="16.5" text-anchor="middle" fill="#F4B400" font-size="11" font-weight="700">৳</text><rect x="15" y="4" width="6" height="2.2" rx="1.1" fill="#43A047"/>',
      title: { bn: 'বাজেট ও প্রকল্প', en: 'Budget & Tender' },
      links: [
        { bn: 'বাজেট', en: 'Budget' },
        { bn: 'বার্ষিক ক্রয় পরিকল্পনা', en: 'Annual Procurement Plan' },
        { bn: 'অন্যান্য বাজেট তথ্য', en: 'Other Budget Information' },
        { bn: 'ক্রয় সংক্রান্ত নথিপত্র', en: 'Procurement Documents' },
      ],
    },
    {
      group: 'innovation',
      svg: '<circle cx="12" cy="12" r="9" fill="none" stroke="#006A4E" stroke-width="3" stroke-dasharray="14 43"/><circle cx="12" cy="12" r="9" fill="none" stroke="#43A047" stroke-width="3" stroke-dasharray="14 43" stroke-dashoffset="-19"/><circle cx="12" cy="12" r="9" fill="none" stroke="#F4B400" stroke-width="3" stroke-dasharray="14 43" stroke-dashoffset="-38"/><circle cx="12" cy="12" r="4" fill="#006A4E"/>',
      title: { bn: 'এসডিজি ও উন্নয়ন কর্মপরিকল্পনা', en: 'SDG and Dev Plan' },
      links: [
        { bn: 'মন্ত্রণালয়ের এসডিজি', en: 'SDGs of Ministry' },
        { bn: 'এসডিজি ফোকাল পয়েন্ট', en: 'SDG Focal / Alternative Focal Point' },
        { bn: 'কর্মপরিকল্পনা', en: 'Action Plan' },
        { bn: 'এসডিজি ট্র্যাকার', en: 'SDG Tracker' },
      ],
    },
    {
      group: 'innovation',
      svg: '<rect x="3" y="3" width="8" height="8" rx="2.2" fill="#006A4E"/><rect x="13" y="3" width="8" height="8" rx="2.2" fill="#43A047"/><rect x="3" y="13" width="8" height="8" rx="2.2" fill="#F4B400"/><rect x="13" y="13" width="8" height="8" rx="2.2" fill="#004E39"/>',
      title: { bn: 'বিবিধ', en: 'Various' },
      links: [
        { bn: 'জাতীয়করণ', en: 'Nationalization' },
        { bn: 'নিয়োগ', en: 'Recruitment' },
        { bn: 'গ্রন্থাগারের গুরুত্বপূর্ণ বই', en: 'Important Books in the Library' },
        { bn: 'অন্যান্য', en: 'Others' },
      ],
    },
  ];

  const GALLERY_SLIDES = [
    {
      src: 'assets/gallery/slide-1.jpg',
      date: { bn: '২০ ডিসেম্বর ২০২৬', en: '20 Dec 2026' },
      tag: { bn: 'শিক্ষাক্রম ও শিখন', en: 'Curriculum & Learning' },
      title: {
        bn: 'সরকারি প্রাথমিক বিদ্যালয়ের শিক্ষার্থীদের শিক্ষাক্রমের সাথে সামঞ্জস্যপূর্ণ ক্রীড়া ও শিখন সামগ্রী চূড়ান্তকরণ সভা',
        en: 'Coordination meeting on curriculum-aligned sports & learning materials for government primary schools',
      },
      desc: {
        bn: 'মন্ত্রণালয়ের কর্মকর্তাবৃন্দ ও অংশীজনদের উপস্থিতিতে শ্রেণিকক্ষের শিখন উপকরণ ও ক্রীড়াসামগ্রীর মানদণ্ড পর্যালোচনা করা হয়।',
        en: 'Ministry officials and education partners reviewed quality standards for classroom learning aids and co-curricular sports kits.',
      },
    },
    {
      src: 'assets/gallery/slide-2.jpg',
      date: { bn: '১৬ ডিসেম্বর ২০২৬', en: '16 Dec 2026' },
      tag: { bn: 'জাতীয় উৎসব', en: 'National Festival' },
      title: {
        bn: 'পাঠ্যপুস্তক বিতরণ উৎসব-২০২৭ উপলক্ষে দেশব্যাপী প্রাথমিক বিদ্যালয়ের প্রস্তুতি কার্যক্রম',
        en: 'National Primary Education Material & Book Distribution Festival 2027 preparations across Bangladesh',
      },
      desc: {
        bn: 'শিক্ষার্থী, শিক্ষক ও অভিভাবকদের অংশগ্রহণে সময়মতো শিক্ষা উপকরণ পৌঁছে দেওয়ার জাতীয় উদ্যোগ।',
        en: 'Celebration with students, teachers, and parents ensuring timely academic resources for every primary learner nationwide.',
      },
    },
    {
      src: 'assets/gallery/slide-3.jpg',
      date: { bn: '০৮ সেপ্টেম্বর ২০২৬', en: '08 Sep 2026' },
      tag: { bn: 'জাতীয় দিবস', en: 'National Observance' },
      title: {
        bn: 'আন্তর্জাতিক সাক্ষরতা দিবস-২০২৬ উদযাপন ও জাতীয় আলোচনা সভা',
        en: 'International Literacy Day 2026 national observance and discussion seminar in Dhaka',
      },
      desc: {
        bn: 'মন্ত্রণালয়ের নেতৃত্ব ও মাঠ পর্যায়ের কর্মকর্তাগণ সর্বজনীন সাক্ষরতা ও মৌলিক শিক্ষার অগ্রগতি তুলে ধরেন।',
        en: 'Ministry leadership and field officers highlighted non-formal literacy milestones and foundational learning goals.',
      },
    },
    {
      src: 'assets/gallery/slide-4.jpg',
      date: { bn: '১২ ডিসেম্বর ২০২৬', en: '12 Dec 2026' },
      tag: { bn: 'শিক্ষার্থী কার্যক্রম', en: 'Student Outreach' },
      title: {
        bn: 'মডেল সরকারি প্রাথমিক বিদ্যালয়ে শিক্ষার্থীদের মাঝে নতুন শিক্ষাবর্ষের বই ও উপকরণ বিতরণ',
        en: 'Primary students receiving new academic year learning sets at model government primary school',
      },
      desc: {
        bn: 'আনন্দঘন পরিবেশে নতুন শিক্ষাবর্ষে প্রাথমিক বিদ্যালয়ের শিক্ষার্থীদের স্বাগত জানানো হয়।',
        en: 'Joyful classroom engagement welcoming primary school students into the new academic session.',
      },
    },
    {
      src: 'assets/gallery/slide-5.jpg',
      date: { bn: '০৮ সেপ্টেম্বর ২০২৬', en: '08 Sep 2026' },
      tag: { bn: 'গণশিক্ষা কার্যক্রম', en: 'Mass Education' },
      title: {
        bn: 'আন্তর্জাতিক সাক্ষরতা দিবস-২০২৬ উপলক্ষে বর্ণাঢ্য র‍্যালি ও জনসচেতনতা কর্মসূচি',
        en: 'International Literacy Day 2026 colorful rally and community awareness programme',
      },
      desc: {
        bn: 'শিক্ষক, শিক্ষার্থী ও উপানুষ্ঠানিক শিক্ষা ব্যুরোর প্রতিনিধিগণ দেশব্যাপী সাক্ষরতা অভিযানে অংশগ্রহণ করেন।',
        en: 'Teachers, students, and Bureau of Non-Formal Education (BNFE) representatives joined the nationwide literacy drive.',
      },
    },
  ];

  const AGENCIES = [
    { abbr: 'DPE', url: 'https://dpe.gov.bd/', name: { bn: 'প্রাথমিক শিক্ষা অধিদপ্তর (DPE)', en: 'Directorate of Primary Education (DPE)' } },
    { abbr: 'BNFE', url: 'https://bnfe.gov.bd/', name: { bn: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো (BNFE)', en: 'Bureau of Non-Formal Education (BNFE)' } },
    { abbr: 'NAPE', url: 'https://nape.gov.bd/', name: { bn: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (NAPE)', en: 'National Academy for Primary Education (NAPE)' } },
    { abbr: 'CPEIMU', url: 'https://cpeimu.gov.bd/', name: { bn: 'বাধ্যতামূলক প্রাথমিক শিক্ষা বাস্তবায়ন ইউনিট (CPEIMU)', en: 'Compulsory Primary Education Unit (CPEIMU)' } },
    { abbr: 'SKT', url: 'https://skt.gov.bd/', name: { bn: 'শিশু কল্যাণ ট্রাস্ট (SKT)', en: 'Shishu Kollyan Trust (SKT)' } },
  ];

  const PORTAL_OFFICES = {
    ministry: {
      label: { bn: 'মন্ত্রণালয়', en: 'Ministry' },
      items: [
        { label: { bn: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়', en: 'Primary & Mass Education' }, url: 'https://mopme.gov.bd/' },
        { label: { bn: 'শিক্ষা মন্ত্রণালয়', en: 'Ministry of Education' }, url: 'https://shed.gov.bd/' },
        { label: { bn: 'অর্থ মন্ত্রণালয়', en: 'Ministry of Finance' }, url: 'https://mof.gov.bd/' },
        { label: { bn: 'মন্ত্রিপরিষদ বিভাগ', en: 'Cabinet Division' }, url: 'https://cabinet.gov.bd/' },
        { label: { bn: 'জনপ্রশাসন মন্ত্রণালয়', en: 'Ministry of Public Administration' }, url: 'https://mopa.gov.bd/' },
      ],
    },
    directorate: {
      label: { bn: 'অধিদপ্তর', en: 'Directorate' },
      items: [
        { label: { bn: 'প্রাথমিক শিক্ষা অধিদপ্তর (DPE)', en: 'Primary Education (DPE)' }, url: 'https://dpe.gov.bd/' },
        { label: { bn: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো (BNFE)', en: 'Non-Formal Education (BNFE)' }, url: 'https://bnfe.gov.bd/' },
        { label: { bn: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (NAPE)', en: 'National Academy (NAPE)' }, url: 'https://nape.gov.bd/' },
        { label: { bn: 'বাধ্যতামূলক প্রাথমিক শিক্ষা ইউনিট (CPEIMU)', en: 'Compulsory Primary Ed. Unit (CPEIMU)' }, url: 'https://cpeimu.gov.bd/' },
        { label: { bn: 'শিশু কল্যাণ ট্রাস্ট (SKT)', en: 'Shishu Kollyan Trust (SKT)' }, url: 'https://skt.gov.bd/' },
        { label: { bn: 'এনসিটিবি (NCTB)', en: 'NCTB Textbooks' }, url: 'https://nctb.gov.bd/' },
      ],
    },
    division: {
      label: { bn: 'বিভাগ', en: 'Division' },
      items: [
        { label: { bn: 'ঢাকা বিভাগ', en: 'Dhaka Division' }, url: 'https://dhakadiv.gov.bd/' },
        { label: { bn: 'চট্টগ্রাম বিভাগ', en: 'Chattogram Division' }, url: 'https://chittagongdiv.gov.bd/' },
        { label: { bn: 'রাজশাহী বিভাগ', en: 'Rajshahi Division' }, url: 'https://rajshahidiv.gov.bd/' },
        { label: { bn: 'খুলনা বিভাগ', en: 'Khulna Division' }, url: 'https://khulnadiv.gov.bd/' },
        { label: { bn: 'বরিশাল বিভাগ', en: 'Barishal Division' }, url: 'https://barisaldiv.gov.bd/' },
        { label: { bn: 'সিলেট বিভাগ', en: 'Sylhet Division' }, url: 'https://sylhetdiv.gov.bd/' },
        { label: { bn: 'রংপুর বিভাগ', en: 'Rangpur Division' }, url: 'https://rangpurdiv.gov.bd/' },
        { label: { bn: 'ময়মনসিংহ বিভাগ', en: 'Mymensingh Division' }, url: 'https://mymensinghdiv.gov.bd/' },
      ],
    },
  };

  const MORE_HELPLINES = [
    { num: '16107', bnNum: '১৬১০৭', en: 'BRTA Service Portal (BSP)', bn: 'বিআরটিএ সার্ভিস পোর্টাল (বিএসপি)' },
    { num: '103', bnNum: '১০৩', en: 'Supreme Court Helpline', bn: 'সুপ্রীম কোর্ট হেল্পলাইন' },
    { num: '109', bnNum: '১০৯', en: 'Women & Child Violence Prevention', bn: 'নারী ও শিশু নির্যাতন প্রতিরোধ' },
    { num: '106', bnNum: '১০৬', en: 'Anti-Corruption Commission (ACC)', bn: 'দুদক' },
    { num: '1090', bnNum: '১০৯০', en: 'Disaster Early Warning', bn: 'দুর্যোগের আগাম বার্তা' },
    { num: '16122', bnNum: '১৬১২২', en: 'Smart Land Services', bn: 'স্মার্ট ভূমি সেবা' },
    { num: '1098', bnNum: '১০৯৮', en: 'Child Helpline', bn: 'শিশু সহায়তা লাইন' },
    { num: '16109', bnNum: '১৬১০৯', en: 'Bangladesh Employees Welfare Board', bn: 'বাংলাদেশ কর্মচারী কল্যাণ বোর্ড হটলাইন' },
    { num: '01908888888', bnNum: '০১৯০৮৮৮৮৮৮৮', en: 'Narcotics Control Hotline', bn: 'মাদকদ্রব্য নিয়ন্ত্রণ হটলাইন' },
    { num: '16113', bnNum: '১৬১১৩', en: 'Inland Water Transport Emergency', bn: 'জরুরী অভ্যন্তরীণ নৌ-পরিবহন হটলাইন' },
    { num: '16445', bnNum: '১৬৪৪৫', en: 'Passport Services Hotline', bn: 'পাসপোর্ট বাতায়ন হটলাইন' },
    { num: '16171', bnNum: '১৬১৭১', en: 'Freedom Fighters Welfare Trust', bn: 'বাংলাদেশ মুক্তিযোদ্ধা কল্যাণ ট্রাস্ট' },
    { num: '16135', bnNum: '১৬১৩৫', en: 'Expatriate Call Center', bn: 'প্রবাসী কল সেন্টার' },
    { num: '16575', bnNum: '১৬৫৭৫', en: 'e-GP Emergency Hotline', bn: 'ই-জিপি ইমার্জেন্সি হটলাইন' },
    { num: '100', bnNum: '১০০', en: 'Telecommunication Services', bn: 'বাংলাদেশ টেলিযোগাযোগ সেবা হটলাইন' },
    { num: '16999', bnNum: '১৬৯৯৯', en: 'Power Division Services', bn: 'বিদ্যুৎ বিভাগ সেবা হটলাইন' },
    { num: '16699', bnNum: '১৬৬৯৯', en: 'Legal Aid Helpline', bn: 'লিগ্যাল এইড হেল্পলাইন' },
    { num: '16357', bnNum: '১৬৩৫৭', en: 'Workers Helpline', bn: 'শ্রমিক হেল্পলাইন' },
    { num: '16131', bnNum: '১৬১৩১', en: 'Universal Pension Scheme', bn: 'সর্বজনীন পেনশন স্কিম হটলাইন' },
    { num: '16111', bnNum: '১৬১১১', en: 'Bangladesh Coast Guard', bn: 'বাংলাদেশ কোস্ট গার্ড হটলাইন' },
  ];

  /* ========================================================================
     2. STATE & UTILITIES
     ======================================================================== */
  let lang = 'bn';
  let activePersona = 'teachers';
  let lastPersonaIdx = 1;
  let servicesTabSwitch = false;
  let activeNoticeTab = 'notices';
  let noticeQuery = '';
  let dirFilter = 'all';
  let dirExpanded = false;
  let slideIdx = 0;
  let galPaused = false;
  let galTimer = null;
  let galInView = false;
  let fontScale = 100;
  let speaking = false;
  let toastTimer = null;

  /* ========================================================================
     SCROLL-REVEAL OBSERVER (Smooth staggered section & card entrances)
     ======================================================================== */
  document.documentElement.classList.add('js-reveal');
  const revealedNodes = new WeakSet();
  let revealObserver = null;

  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          revealedNodes.add(entry.target);
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -36px 0px' }
    );
  }

  function registerReveal(el, { delayMs = 0, variant = 'up', immediate = false } = {}) {
    if (!el) return;
    el.setAttribute('data-reveal', variant);
    el.style.setProperty('--reveal-delay', `${delayMs}ms`);
    if (immediate || !revealObserver || revealedNodes.has(el)) {
      el.classList.add('is-revealed');
      revealedNodes.add(el);
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
      el.classList.add('is-revealed');
      revealedNodes.add(el);
      return;
    }
    revealObserver.observe(el);
  }

  function setupStaticReveals() {
    document.querySelectorAll('.kpi-item').forEach((el, i) => registerReveal(el, { delayMs: i * 85, variant: 'up' }));
    document.querySelectorAll('.band-head, .notice-aside, .helplines-block, .gal-viewport, .footer-top, .footer-bottom').forEach((el) => {
      const variant = el.classList.contains('gal-viewport') || el.classList.contains('helplines-block') ? 'scale' : 'up';
      registerReveal(el, { delayMs: 0, variant });
    });
  }

  function bindDynamicReveals(container, itemSelector, { stepMs = 65, variant = 'scale' } = {}) {
    if (!container) return;
    const section = container.closest('section, footer');
    const head = section?.querySelector('[data-reveal]');
    const sectionAlreadyVisible = Boolean(head && head.classList.contains('is-revealed'));
    container.querySelectorAll(itemSelector).forEach((el, i) => {
      el.style.setProperty('--stagger', String(i));
      registerReveal(el, {
        delayMs: Math.min(i, 8) * stepMs,
        variant,
        immediate: sectionAlreadyVisible,
      });
    });
  }

  function pulseListRefresh(container) {
    if (!container) return;
    container.classList.remove('is-list-refreshing');
    void container.offsetWidth;
    container.classList.add('is-list-refreshing');
  }

  const RECENT_KEY = 'mopme_hero_exp_recent_v1';

  const toBnDigits = (val) => String(val).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
  const fmtNum = (val) => (lang === 'bn' ? toBnDigits(val) : String(val));

  function getRecentIds() {
    try {
      const raw = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function recordRecent(serviceId) {
    try {
      const next = [serviceId, ...getRecentIds().filter((id) => id !== serviceId)].slice(0, 4);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota / privacy errors
    }
  }

  function allServicesFlat() {
    return [...PERSONA_SERVICES.teachers, ...PERSONA_SERVICES.students, ...PERSONA_SERVICES.officers];
  }

  const toast = document.getElementById('expToast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  /* ========================================================================
     3. DIALOG HELPER + SAFARI LIGHT-DISMISS FALLBACK (Modern Web Guidance)
     ======================================================================== */
  const detailDialog = document.getElementById('detailDialog');
  const detailEyebrow = document.getElementById('detailDialogEyebrow');
  const detailTitle = document.getElementById('detailDialogTitle');
  const detailBody = document.getElementById('detailDialogBody');
  const detailFoot = document.getElementById('detailDialogFoot');

  function openDetailDialog({ eyebrow = '', title = '', bodyHtml = '', footHtml = '' }) {
    if (!detailDialog) return;
    detailEyebrow.textContent = eyebrow;
    detailTitle.textContent = title;
    detailBody.innerHTML = bodyHtml;
    detailFoot.innerHTML = footHtml;
    if (!detailDialog.open) detailDialog.showModal();
  }

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dlg) => {
      let pressedOutside = false;
      dlg.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dlg);
      });
      dlg.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dlg)) dlg.close();
      });
    });
  }

  /* ========================================================================
     4. RENDER FUNCTIONS
     ======================================================================== */
  function renderServices() {
    const grid = document.getElementById('serviceGrid');
    const recentToolbar = document.getElementById('recentToolbar');
    if (!grid) return;

    let items = [];
    if (activePersona === 'recent') {
      const ids = getRecentIds();
      const map = new Map(allServicesFlat().map((s) => [s.id, s]));
      items = ids.map((id) => map.get(id)).filter(Boolean);
      if (recentToolbar) recentToolbar.hidden = false;
    } else {
      items = PERSONA_SERVICES[activePersona] || [];
      if (recentToolbar) recentToolbar.hidden = true;
    }

    grid.setAttribute('aria-labelledby', `tab-${activePersona}`);

    if (!items.length) {
      grid.innerHTML = `<div class="service-empty" style="--stagger:0">${DICT[lang].recent_empty}</div>`;
    } else {
      grid.innerHTML = items
        .map(
          (item, i) => `
      <button type="button" class="service-tile" style="--stagger:${i}" data-service-id="${item.id}">
        <div class="service-tile-top">
          <div class="service-emblem" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">${item.svg}</svg>
          </div>
          <span class="service-go-ic" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
          </span>
        </div>
        <div>
          <h3>${item.title[lang]}</h3>
          <p>${item.desc[lang]}</p>
        </div>
      </button>
    `
        )
        .join('');
    }

    if (servicesTabSwitch) {
      grid.classList.remove('is-switching');
      void grid.offsetWidth;
      grid.classList.add('is-switching');
      grid.querySelectorAll('.service-tile, .service-empty').forEach((el) => {
        el.classList.add('is-revealed');
      });
    } else {
      grid.classList.remove('is-switching');
      bindDynamicReveals(grid, '.service-tile, .service-empty', { stepMs: 70, variant: 'scale' });
    }
    servicesTabSwitch = false;

    grid.querySelectorAll('.service-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        const svc = allServicesFlat().find((s) => s.id === btn.dataset.serviceId);
        if (!svc) return;
        recordRecent(svc.id);
        if (svc.url.startsWith('#')) {
          const target = document.querySelector(svc.url);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
          showToast(svc.title[lang]);
        } else {
          openDetailDialog({
            eyebrow: DICT[lang].quick_title,
            title: svc.title[lang],
            bodyHtml: `<p>${svc.desc[lang]}</p><p class="mono" style="font-size:0.86rem;color:var(--ink-muted)">${svc.url}</p>`,
            footHtml: `
              <form method="dialog"><button type="submit" class="exp-btn exp-btn-secondary">${DICT[lang].close_btn}</button></form>
              <a href="${svc.url}" target="_blank" rel="noopener noreferrer" class="exp-btn exp-btn-primary">${DICT[lang].open_portal_btn}</a>
            `,
          });
        }
      });
    });
  }

  function renderNotices() {
    const list = document.getElementById('noticeList');
    if (!list) return;

    const raw = BULLETINS[activeNoticeTab] || [];
    const q = noticeQuery.trim().toLowerCase();
    const filtered = q
      ? raw.filter(
          (n) =>
            n.title.bn.toLowerCase().includes(q) ||
            n.title.en.toLowerCase().includes(q) ||
            n.cat.bn.toLowerCase().includes(q) ||
            n.cat.en.toLowerCase().includes(q)
        )
      : raw;

    if (!filtered.length) {
      list.innerHTML = `<li style="padding:2rem 0.5rem;color:var(--ink-muted)">${DICT[lang].not_empty}</li>`;
      return;
    }

    list.innerHTML = filtered
      .map(
        (item) => `
      <li class="notice-row">
        <button type="button" class="notice-row-btn" data-notice-id="${item.id}">
          <span class="notice-date">${item.date[lang]}</span>
          <span class="notice-main">
            <span class="notice-badges">
              <span class="notice-cat">${item.cat[lang]}</span>
              ${item.isNew ? `<span class="notice-new">${DICT[lang].not_new}</span>` : ''}
            </span>
            <span class="notice-headline">${item.title[lang]}</span>
          </span>
          <span class="notice-read-pill">${DICT[lang].not_read}</span>
        </button>
      </li>
    `
      )
      .join('');

    list.querySelectorAll('.notice-row-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const all = Object.values(BULLETINS).flat();
        const item = all.find((n) => n.id === btn.dataset.noticeId);
        if (item) openNoticeReader(item);
      });
    });

    bindDynamicReveals(list, '.notice-row', { stepMs: 60, variant: 'up' });
  }

  function openNoticeReader(item) {
    openDetailDialog({
      eyebrow: `${item.cat[lang]} · ${item.date[lang]}`,
      title: item.title[lang],
      bodyHtml: `
        <p class="mono" style="font-size:0.84rem;color:var(--ink-muted)">Ref: ${item.memo}</p>
        <p>${item.summary[lang]}</p>
      `,
      footHtml: `
        <button type="button" class="exp-btn exp-btn-secondary" id="printNoticeBtn">${DICT[lang].print_btn}</button>
        <form method="dialog"><button type="submit" class="exp-btn exp-btn-primary">${DICT[lang].close_btn}</button></form>
      `,
    });
    document.getElementById('printNoticeBtn')?.addEventListener('click', () => window.print());
  }

  function renderLeadership() {
    const grid = document.getElementById('leadershipGrid');
    if (!grid) return;

    grid.innerHTML = LEADERSHIP.map(
      (person, idx) => `
      <article class="leader-card">
        <div class="leader-portrait-ring">
          <img src="${person.img}" alt="${person.name[lang]}" width="122" height="122" loading="lazy">
        </div>
        <span class="leader-role-pill">${person.role[lang]}</span>
        <h3 class="leader-name">${person.name[lang]}</h3>
        <p class="leader-ministry">${DICT[lang].brand_title}</p>
        <p class="leader-bio-snippet">${person.bio[lang]}</p>
        <button type="button" class="exp-btn exp-btn-secondary leader-detail-btn" data-leader-idx="${idx}">${DICT[lang].details_btn}</button>
      </article>
    `
    ).join('');

    grid.querySelectorAll('.leader-detail-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = LEADERSHIP[Number(btn.dataset.leaderIdx)];
        if (!p) return;
        openDetailDialog({
          eyebrow: p.role[lang],
          title: p.name[lang],
          bodyHtml: `
            <div class="dialog-bio-hero">
              <img src="${p.img}" alt="${p.name[lang]}" width="84" height="84">
              <div>
                <strong>${p.role[lang]}</strong>
                <div style="font-size:0.9rem;color:var(--ink-muted)">${DICT[lang].brand_title}</div>
              </div>
            </div>
            <p>${p.bio[lang]}</p>
          `,
          footHtml: `<form method="dialog"><button type="submit" class="exp-btn exp-btn-primary">${DICT[lang].close_btn}</button></form>`,
        });
      });
    });

    bindDynamicReveals(grid, '.leader-card', { stepMs: 90, variant: 'scale' });
  }

  function renderDirectory() {
    const grid = document.getElementById('directoryGrid');
    const expandWrap = document.getElementById('dirExpandWrap');
    const expandBtn = document.getElementById('dirExpandBtn');
    if (!grid) return;

    const matching = dirFilter === 'all' ? DIRECTORY : DIRECTORY.filter((d) => d.group === dirFilter);
    const shouldCollapse = dirFilter === 'all' && !dirExpanded && matching.length > 6;
    const visible = shouldCollapse ? matching.slice(0, 6) : matching;

    grid.innerHTML = visible
      .map(
        (cat) => `
      <article class="dir-entry">
        <div class="dir-entry-head">
          <div class="dir-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">${cat.svg}</svg>
          </div>
          <h3>${cat.title[lang]}</h3>
        </div>
        <ul class="dir-link-list">
          ${cat.links
            .map(
              (lnk) => `
            <li>
              <button type="button" class="dir-sublink" data-cat="${cat.title[lang]}" data-sub="${lnk[lang]}">
                <span>${lnk[lang]}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </li>
          `
            )
            .join('')}
        </ul>
      </article>
    `
      )
      .join('');

    grid.querySelectorAll('.dir-sublink').forEach((btn) => {
      btn.addEventListener('click', () => {
        openDetailDialog({
          eyebrow: btn.dataset.cat,
          title: btn.dataset.sub,
          bodyHtml: `<p>${
            lang === 'bn'
              ? `প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়ের "${btn.dataset.cat}" বিভাগের আওতাধীন "${btn.dataset.sub}" সম্পর্কিত হালনাগাদ সরকারি নথিপত্র ও তথ্যসমূহ জাতীয় তথ্য বাতায়নে সংরক্ষিত রয়েছে।`
              : `Official ministry documents and public records for "${btn.dataset.sub}" under "${btn.dataset.cat}" are published through the Bangladesh National Portal.`
          }</p>`,
          footHtml: `
            <form method="dialog"><button type="submit" class="exp-btn exp-btn-secondary">${DICT[lang].close_btn}</button></form>
            <a href="https://mopme.gov.bd/" target="_blank" rel="noopener noreferrer" class="exp-btn exp-btn-primary">${DICT[lang].open_portal_btn}</a>
          `,
        });
      });
    });

    if (expandWrap && expandBtn) {
      expandWrap.hidden = dirFilter !== 'all';
      expandBtn.textContent = dirExpanded ? DICT[lang].dir_show_less : DICT[lang].dir_show_all;
      expandBtn.setAttribute('aria-expanded', String(dirExpanded));
    }

    bindDynamicReveals(grid, '.dir-entry', { stepMs: 55, variant: 'up' });
  }

  function renderGallery() {
    const slide = GALLERY_SLIDES[slideIdx];
    const img = document.getElementById('galImg');
    const tag = document.getElementById('galTag');
    const date = document.getElementById('galDate');
    const title = document.getElementById('galTitle');
    const desc = document.getElementById('galDesc');
    const counter = document.getElementById('galCounter');
    const thumbs = document.getElementById('galThumbs');
    if (!slide || !img) return;

    img.src = slide.src;
    img.alt = slide.title[lang];
    tag.textContent = slide.tag[lang];
    date.textContent = slide.date[lang];
    title.textContent = slide.title[lang];
    desc.textContent = slide.desc[lang];
    counter.textContent = `${fmtNum(slideIdx + 1)} / ${fmtNum(GALLERY_SLIDES.length)}`;

    if (thumbs) {
      thumbs.innerHTML = GALLERY_SLIDES.map(
        (s, i) => `
        <button type="button" class="gal-thumb ${i === slideIdx ? 'is-active' : ''}" data-slide="${i}" aria-label="${s.title[lang]}" aria-current="${i === slideIdx ? 'true' : 'false'}">
          <img src="${s.src}" alt="" width="240" height="140" loading="lazy">
        </button>
      `
      ).join('');

      thumbs.querySelectorAll('.gal-thumb').forEach((btn) => {
        btn.addEventListener('click', () => {
          slideIdx = Number(btn.dataset.slide);
          renderGallery();
          restartGalTimer();
        });
      });

      bindDynamicReveals(thumbs, '.gal-thumb', { stepMs: 50, variant: 'scale' });
    }
  }

  function restartGalTimer() {
    clearInterval(galTimer);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-litemode');
    if (galPaused || !galInView || reduced) return;
    galTimer = setInterval(() => {
      slideIdx = (slideIdx + 1) % GALLERY_SLIDES.length;
      renderGallery();
    }, 5500);
  }

  function renderAgencies() {
    const strip = document.getElementById('agencyStrip');
    if (!strip) return;

    strip.innerHTML = AGENCIES.map(
      (ag) => `
      <li class="agency-row">
        <a href="${ag.url}" target="_blank" rel="noopener noreferrer" class="agency-row-link">
          <span class="agency-abbr mono">${ag.abbr}</span>
          <span class="agency-name">${ag.name[lang]}</span>
          <span class="agency-ext">${DICT[lang].ag_visit} ↗</span>
        </a>
      </li>
    `
    ).join('');

    bindDynamicReveals(strip, '.agency-row', { stepMs: 60, variant: 'up' });
  }

  function renderMoreHelplines() {
    const grid = document.getElementById('moreHelplinesGrid');
    if (!grid) return;

    grid.innerHTML = MORE_HELPLINES.map(
      (h) => `
      <a href="tel:${h.num}" class="helpline-mini">
        <span>${h[lang]}</span>
        <strong class="mono">${lang === 'bn' ? h.bnNum : h.num}</strong>
      </a>
    `
    ).join('');
  }

  let portalType = 'ministry';
  let portalOfficeIdx = 0;

  function renderPortalSwitcher() {
    const typeSel = document.getElementById('portalTypeSelect');
    const officeSel = document.getElementById('portalOfficeSelect');
    if (!typeSel || !officeSel) return;

    typeSel.innerHTML = Object.entries(PORTAL_OFFICES)
      .map(([key, group]) => `<option value="${key}" ${key === portalType ? 'selected' : ''}>${group.label[lang]}</option>`)
      .join('');

    const items = PORTAL_OFFICES[portalType]?.items || [];
    if (portalOfficeIdx >= items.length) portalOfficeIdx = 0;

    officeSel.innerHTML = items
      .map((item, idx) => `<option value="${item.url}" ${idx === portalOfficeIdx ? 'selected' : ''}>${item.label[lang]}</option>`)
      .join('');
  }

  function renderAllDynamic() {
    renderServices();
    renderNotices();
    renderLeadership();
    renderDirectory();
    renderGallery();
    renderAgencies();
    renderMoreHelplines();
    renderPortalSwitcher();
  }

  /* ========================================================================
     5. LANGUAGE SWITCHING (Default BN <-> EN)
     ======================================================================== */
  const langToggle = document.getElementById('langToggle');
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

    renderAllDynamic();
  }

  langToggle?.addEventListener('click', () => applyLang(lang === 'bn' ? 'en' : 'bn'));

  /* ========================================================================
     6. NAVIGATION, STICKY HEADER, DROPDOWNS & GLOBAL PORTAL SEARCH
     ======================================================================== */
  const siteHeader = document.getElementById('siteHeader');
  const syncHeaderScroll = () => {
    siteHeader?.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  // Accessible click toggle for navbar dropdowns + Escape dismissal
  const navDropdownItems = [...document.querySelectorAll('.exp-nav-item.has-dropdown')];
  function closeAllDropdowns() {
    navDropdownItems.forEach((item) => {
      item.classList.remove('is-open');
      item.querySelector('button.exp-link')?.setAttribute('aria-expanded', 'false');
    });
  }
  navDropdownItems.forEach((item) => {
    const btn = item.querySelector('button.exp-link');
    btn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !item.classList.contains('is-open');
      closeAllDropdowns();
      if (willOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
  document.addEventListener('click', closeAllDropdowns);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllDropdowns();
  });

  // Dropdown shortcut jump links (set directory filter or persona smoothly)
  document.querySelectorAll('[data-dir-jump]').forEach((a) => {
    a.addEventListener('click', () => {
      const targetFilter = a.getAttribute('data-dir-jump') || 'all';
      dirFilter = targetFilter;
      dirExpanded = targetFilter === 'all';
      document.querySelectorAll('#dirFilters .pill-chip').forEach((c) => {
        const active = c.dataset.filter === dirFilter;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      renderDirectory();
      closeAllDropdowns();
    });
  });

  document.querySelectorAll('[data-persona-jump]').forEach((a) => {
    a.addEventListener('click', () => {
      const p = a.getAttribute('data-persona-jump');
      if (p) selectPersona(p);
      closeAllDropdowns();
    });
  });

  // Mobile menu drawer
  const mobBtn = document.getElementById('mobMenuBtn');
  const mobDrawer = document.getElementById('mobDrawer');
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

  // Global portal search across notices, services, directory, textbooks, helplines
  function runPortalSearch(queryRaw) {
    const q = queryRaw.trim().toLowerCase();
    if (!q) {
      showToast(DICT[lang].toast_empty);
      return;
    }

    const matches = [];
    Object.values(BULLETINS)
      .flat()
      .forEach((n) => {
        if (n.title.bn.toLowerCase().includes(q) || n.title.en.toLowerCase().includes(q) || n.cat.bn.toLowerCase().includes(q) || n.cat.en.toLowerCase().includes(q)) {
          matches.push({ label: n.title[lang], tag: DICT[lang].not_title, action: () => openNoticeReader(n) });
        }
      });

    allServicesFlat().forEach((s) => {
      if (s.title.bn.toLowerCase().includes(q) || s.title.en.toLowerCase().includes(q) || s.desc.bn.toLowerCase().includes(q) || s.desc.en.toLowerCase().includes(q)) {
        matches.push({
          label: s.title[lang],
          tag: DICT[lang].quick_title,
          action: () => {
            detailDialog.close();
            document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
          },
        });
      }
    });

    DIRECTORY.forEach((d) => {
      if (d.title.bn.toLowerCase().includes(q) || d.title.en.toLowerCase().includes(q) || d.links.some((l) => l.bn.toLowerCase().includes(q) || l.en.toLowerCase().includes(q))) {
        matches.push({
          label: d.title[lang],
          tag: DICT[lang].nav_services,
          action: () => {
            dirFilter = 'all';
            dirExpanded = true;
            renderDirectory();
            detailDialog.close();
            document.getElementById('directory')?.scrollIntoView({ behavior: 'smooth' });
          },
        });
      }
    });

    MORE_HELPLINES.forEach((h) => {
      if (h.bn.toLowerCase().includes(q) || h.en.toLowerCase().includes(q) || h.num.includes(q) || h.bnNum.includes(q)) {
        matches.push({
          label: `${h[lang]} (${lang === 'bn' ? h.bnNum : h.num})`,
          tag: DICT[lang].nav_helplines,
          action: () => {
            detailDialog.close();
            const det = document.getElementById('helplineDetails');
            if (det) det.open = true;
            document.getElementById('helplines')?.scrollIntoView({ behavior: 'smooth' });
          },
        });
      }
    });

    const bodyHtml = matches.length
      ? `<ul class="dialog-result-list">${matches
          .slice(0, 12)
          .map(
            (m, i) => `
          <li>
            <button type="button" class="dialog-result-btn" data-res-idx="${i}">
              <span>${m.label}</span>
              <span class="dialog-result-tag">${m.tag}</span>
            </button>
          </li>`
          )
          .join('')}</ul>`
      : `<p>${DICT[lang].search_no_match}</p>`;

    openDetailDialog({
      eyebrow: `"${queryRaw.trim()}"`,
      title: DICT[lang].search_results_title,
      bodyHtml,
      footHtml: `<form method="dialog"><button type="submit" class="exp-btn exp-btn-primary">${DICT[lang].close_btn}</button></form>`,
    });

    detailBody.querySelectorAll('.dialog-result-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        matches[Number(btn.dataset.resIdx)]?.action();
      });
    });
  }

  ['expSearchForm', 'expMobSearchForm'].forEach((id) => {
    document.getElementById(id)?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = e.currentTarget.querySelector('input[type="search"]');
      if (mobDrawer && !mobDrawer.hidden) {
        mobDrawer.hidden = true;
        mobBtn?.setAttribute('aria-expanded', 'false');
      }
      runPortalSearch(input?.value || '');
    });
  });

  /* ========================================================================
     7. INTERACTIVE CONTROLS (Tabs, Directory, Gallery, Footer, Accessibility)
     ======================================================================== */
  // Persona tabs + keyboard arrow navigation + directional switch animation
  const personaTabButtons = [...document.querySelectorAll('#personaTabs [role="tab"]')];
  function selectPersona(next, { animate = false } = {}) {
    const nextIdx = personaTabButtons.findIndex((b) => b.dataset.persona === next);
    const dir = nextIdx >= lastPersonaIdx ? 1 : -1;
    const grid = document.getElementById('serviceGrid');
    if (grid) {
      grid.style.setProperty('--enter-x', `${dir * 20}px`);
    }
    servicesTabSwitch = animate && next !== activePersona;
    activePersona = next;
    if (nextIdx >= 0) lastPersonaIdx = nextIdx;
    personaTabButtons.forEach((b) => {
      const selected = b.dataset.persona === next;
      b.setAttribute('aria-selected', String(selected));
      if (selected && animate) {
        b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });
    renderServices();
  }
  personaTabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectPersona(btn.dataset.persona, { animate: true }));
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + personaTabButtons.length) % personaTabButtons.length;
      personaTabButtons[nextIdx].focus();
      selectPersona(personaTabButtons[nextIdx].dataset.persona, { animate: true });
    });
  });

  document.getElementById('clearRecentBtn')?.addEventListener('click', () => {
    localStorage.removeItem(RECENT_KEY);
    servicesTabSwitch = true;
    renderServices();
  });

  // Notice tabs + filter + browse all modal
  const noticeTabButtons = [...document.querySelectorAll('#noticeTabs [role="tab"]')];
  noticeTabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      activeNoticeTab = btn.dataset.tab;
      noticeTabButtons.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      renderNotices();
      pulseListRefresh(document.getElementById('noticeList'));
    });
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + noticeTabButtons.length) % noticeTabButtons.length;
      noticeTabButtons[nextIdx].focus();
      noticeTabButtons[nextIdx].click();
    });
  });

  document.getElementById('noticeFilterInput')?.addEventListener('input', (e) => {
    noticeQuery = e.target.value || '';
    renderNotices();
  });

  document.getElementById('allNoticesBtn')?.addEventListener('click', () => {
    const all = Object.values(BULLETINS).flat();
    openDetailDialog({
      eyebrow: DICT[lang].not_updated,
      title: DICT[lang].all_notices_title,
      bodyHtml: `<ul class="dialog-result-list">${all
        .map(
          (n, i) => `
        <li>
          <button type="button" class="dialog-result-btn" data-all-n="${i}">
            <span><strong>${n.date[lang]}</strong> — ${n.title[lang]}</span>
            <span class="dialog-result-tag">${n.cat[lang]}</span>
          </button>
        </li>`
        )
        .join('')}</ul>`,
      footHtml: `<form method="dialog"><button type="submit" class="exp-btn exp-btn-primary">${DICT[lang].close_btn}</button></form>`,
    });
    detailBody.querySelectorAll('[data-all-n]').forEach((b) => {
      b.addEventListener('click', () => openNoticeReader(all[Number(b.dataset.allN)]));
    });
  });

  // Directory filters & expand
  document.querySelectorAll('#dirFilters .pill-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      dirFilter = chip.dataset.filter;
      document.querySelectorAll('#dirFilters .pill-chip').forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      renderDirectory();
      pulseListRefresh(document.getElementById('directoryGrid'));
    });
  });

  document.getElementById('dirExpandBtn')?.addEventListener('click', () => {
    dirExpanded = !dirExpanded;
    renderDirectory();
    pulseListRefresh(document.getElementById('directoryGrid'));
  });

  // Gallery navigation + IntersectionObserver offscreen auto-pause
  document.getElementById('galPrev')?.addEventListener('click', () => {
    slideIdx = (slideIdx - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length;
    renderGallery();
    restartGalTimer();
  });
  document.getElementById('galNext')?.addEventListener('click', () => {
    slideIdx = (slideIdx + 1) % GALLERY_SLIDES.length;
    renderGallery();
    restartGalTimer();
  });
  const playPauseBtn = document.getElementById('galPlayPause');
  playPauseBtn?.addEventListener('click', () => {
    galPaused = !galPaused;
    playPauseBtn.setAttribute('aria-pressed', String(galPaused));
    playPauseBtn.querySelector('.icon-pause').hidden = galPaused;
    playPauseBtn.querySelector('.icon-play').hidden = !galPaused;
    restartGalTimer();
  });

  const galStageShell = document.getElementById('galStageShell');
  if (galStageShell && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        galInView = entries[0].isIntersecting;
        restartGalTimer();
      },
      { threshold: 0.25 }
    ).observe(galStageShell);
  }

  // Footer Bangladesh National Portal cascading switcher & info modals
  document.getElementById('portalTypeSelect')?.addEventListener('change', (e) => {
    portalType = e.target.value;
    portalOfficeIdx = 0;
    renderPortalSwitcher();
  });

  document.getElementById('portalOfficeSelect')?.addEventListener('change', (e) => {
    portalOfficeIdx = e.target.selectedIndex;
  });

  document.getElementById('portalJumpForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const items = PORTAL_OFFICES[portalType]?.items || [];
    const target = items[portalOfficeIdx] || items[0];
    if (target?.url) {
      showToast(`${target.label[lang]} ↗`);
      window.open(target.url, '_blank', 'noopener,noreferrer');
    }
  });

  document.querySelectorAll('[data-info-modal]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const kind = link.getAttribute('data-info-modal');
      const isTerms = kind === 'terms';
      openDetailDialog({
        eyebrow: DICT[lang].brand_title,
        title: isTerms ? DICT[lang].ft_terms : DICT[lang].ft_privacy,
        bodyHtml: `<p>${DICT[lang].ft_disclaimer}</p><p>${DICT[lang].ft_plan}</p>`,
        footHtml: `<form method="dialog"><button type="submit" class="exp-btn exp-btn-primary">${DICT[lang].close_btn}</button></form>`,
      });
    });
  });

  // Accessibility Tools Non-Modal Right-Side Panel (zero display dimming)
  const a11yDialog = document.getElementById('a11yDialog');
  const a11yOpenBtn = document.getElementById('a11yOpenBtn');
  const a11yCloseBtn = document.getElementById('a11yCloseBtn');
  const a11yCount = document.getElementById('a11yCount');
  const readingGuide = document.getElementById('readingGuide');

  const supportsPopover = Object.hasOwn(HTMLElement.prototype, 'popover');
  function isA11yOpen() {
    if (!a11yDialog) return false;
    return supportsPopover ? a11yDialog.matches(':popover-open') : a11yDialog.open;
  }
  function openA11y() {
    if (!a11yDialog || isA11yOpen()) return;
    if (supportsPopover) a11yDialog.showPopover();
    else a11yDialog.show();
    a11yOpenBtn?.setAttribute('aria-expanded', 'true');
  }
  function closeA11y() {
    if (!a11yDialog || !isA11yOpen()) return;
    if (supportsPopover) a11yDialog.hidePopover();
    else a11yDialog.close();
    a11yOpenBtn?.setAttribute('aria-expanded', 'false');
  }

  function updateA11yCount() {
    const checked = document.querySelectorAll('[data-a11y]:checked').length;
    const total = checked + (fontScale !== 100 ? 1 : 0);
    if (a11yCount) {
      a11yCount.textContent = fmtNum(total);
      a11yCount.hidden = total === 0;
    }
  }

  a11yOpenBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isA11yOpen()) closeA11y();
    else openA11y();
  });
  a11yCloseBtn?.addEventListener('click', closeA11y);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isA11yOpen()) closeA11y();
  });

  document.getElementById('fontDec')?.addEventListener('click', () => {
    fontScale = Math.max(85, fontScale - 8);
    document.documentElement.style.fontSize = `${fontScale}%`;
    updateA11yCount();
  });
  document.getElementById('fontReset')?.addEventListener('click', () => {
    fontScale = 100;
    document.documentElement.style.fontSize = '';
    updateA11yCount();
  });
  document.getElementById('fontInc')?.addEventListener('click', () => {
    fontScale = Math.min(130, fontScale + 8);
    document.documentElement.style.fontSize = `${fontScale}%`;
    updateA11yCount();
  });

  document.querySelectorAll('[data-a11y]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const mode = cb.dataset.a11y;
      if (mode === 'readingguide') {
        if (readingGuide) readingGuide.hidden = !cb.checked;
      } else {
        document.documentElement.classList.toggle(`a11y-${mode}`, cb.checked);
      }
      if (mode === 'litemode') restartGalTimer();
      updateA11yCount();
    });
  });

  window.addEventListener('pointermove', (e) => {
    if (readingGuide && !readingGuide.hidden) {
      readingGuide.style.top = `${e.clientY}px`;
    }
  });

  const readAloudBtn = document.getElementById('readAloudBtn');
  readAloudBtn?.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) {
      showToast('Speech synthesis is unavailable in this browser.');
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      speaking = false;
      readAloudBtn.textContent = DICT[lang].a11y_speak;
      return;
    }
    const text = `${DICT[lang].brand_title}. ${DICT[lang].lead}`;
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = lang === 'bn' ? 'bn-BD' : 'en-US';
    utt.onend = () => {
      speaking = false;
      readAloudBtn.textContent = DICT[lang].a11y_speak;
    };
    speaking = true;
    readAloudBtn.textContent = DICT[lang].a11y_stop;
    window.speechSynthesis.speak(utt);
  });

  document.getElementById('a11yResetBtn')?.addEventListener('click', () => {
    fontScale = 100;
    document.documentElement.style.fontSize = '';
    document.querySelectorAll('[data-a11y]').forEach((cb) => {
      cb.checked = false;
      document.documentElement.classList.remove(`a11y-${cb.dataset.a11y}`);
    });
    if (readingGuide) readingGuide.hidden = true;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    speaking = false;
    if (readAloudBtn) readAloudBtn.textContent = DICT[lang].a11y_speak;
    updateA11yCount();
  });

  // Initialize static scroll-reveal observers
  setupStaticReveals();

  // Default Quick Access tab: open "Recently Visited" when items exist, otherwise fall back to "Teachers"
  const validServiceIds = new Set(allServicesFlat().map((s) => s.id));
  const hasRecent = getRecentIds().some((id) => validServiceIds.has(id));
  selectPersona(hasRecent ? 'recent' : 'teachers');

  // Initial render in Bengali (matching original hero-experiment)
  applyLang('bn');
})();
