/* ==========================================================================
   NOTICES, CIRCULARS & OFFICE ORDERS HUB — INTERACTIVE LOGIC (notices.js)
   Strictly synced with hero-experiment theme, BN<->EN, Accessibility & Drawers
   ========================================================================== */
(() => {
  'use strict';

  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const toBnDigits = (v) => String(v).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);

  const DICT = {
    bn: {
      page_title: 'নোটিশ, পরিপত্র ও অফিস আদেশ — প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়',
      skip: 'মূল বিষয়বস্তুতে যান',
      nav_home: 'হোম',
      nav_about: 'পরিচিতি',
      nav_officers: 'কর্মকর্তাবৃন্দ',
      nav_services: 'সেবাসমূহ',
      nav_depts: 'অধীনস্থ দপ্তর',
      nav_projects: 'প্রকল্প',
      nav_notices: 'নোটিশ',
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
      search_label: 'নোটিশ অনুসন্ধান করুন',
      nh_search_ph_short: 'নোটিশ খুঁজুন...',
      search_go: 'খুঁজুন',
      gov_label: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
      brand_title: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়',
      nh_bc_current: 'নোটিশ, পরিপত্র ও অফিস আদেশ',
      nh_title: 'নোটিশ, পরিপত্র ও অফিস আদেশ',
      nh_sub: 'সরকারি প্রাথমিক বিদ্যালয়, শিক্ষক বদলি, নিয়োগ, বৃত্তি, জিও এবং মন্ত্রণালয়ের সকল দাপ্তরিক প্রজ্ঞাপন তাৎক্ষণিকভাবে অনুসন্ধান, পাঠ ও ডাউনলোড করুন।',
      nh_stat_total: 'মোট নথি',
      nh_stat_new: 'নতুন প্রকাশিত',
      nh_stat_date_val: '২৪ ডিসেম্বর',
      nh_stat_verified: 'হালনাগাদ',
      nh_pinned_lbl: 'জরুরি প্রজ্ঞাপন',
      nh_quick_read: 'বিস্তারিত পড়ুন',
      nh_download_pdf: 'PDF ডাউনলোড',
      nh_cat_all: 'সকল',
      ntab_notices: 'নোটিশ',
      ntab_circulars: 'পরিপত্র',
      ntab_orders: 'অফিস আদেশ',
      ntab_news: 'সংবাদ',
      not_updated: 'হালনাগাদ ২৪ ডিসেম্বর ২০২৬',
      not_new: 'নতুন',
      nh_search_label: 'শিরোনাম বা কীওয়ার্ড দিয়ে অনুসন্ধান করুন',
      nh_search_ph: 'শিরোনাম বা কীওয়ার্ড লিখুন...',
      nh_clear_search: 'অনুসন্ধান মুছুন',
      nh_reset_filters: 'ফিল্টার মুছুন',
      nh_custom_range: 'ক্যালেন্ডার থেকে সময়কাল',
      nh_date_from: 'শুরুর তারিখ',
      nh_date_to: 'শেষ তারিখ',
      nh_date_clear: 'মুছুন',
      nh_date_apply: 'প্রয়োগ করুন',
      nh_filter_btn: 'ফিল্টার',
      nh_fdrawer_title: 'ফিল্টার ও সাজানো',
      nh_sort_lbl: 'সাজানোর ক্রম',
      nh_pagesize_lbl: 'একসাথে প্রদর্শন',
      tt_nh_mob_filter: 'ফিল্টার ও সাজানোর অপশন খুলুন',
      tt_nh_fdrawer_close: 'ফিল্টার প্যানেল বন্ধ করুন',
      tt_nh_pagesize: 'একসাথে কতটি নথি দেখবেন তা নির্বাচন করুন',
      nh_empty_title: 'কোনো প্রজ্ঞাপন পাওয়া যায়নি',
      nh_empty_sub: 'আপনার নির্বাচিত ফিল্টার বা কীওয়ার্ডের সাথে মিলে এমন কোনো দাপ্তরিক নথি পাওয়া যায়নি।',
      nh_memo_lbl: 'স্মারক নং',
      nh_date_lbl: 'প্রকাশের তারিখ',
      nh_type_lbl: 'ধরন',
      nh_topic_lbl: 'বিষয়',
      nh_issuer_lbl: 'প্রকাশক শাখা',
      nh_file_lbl: 'সংযুক্ত নথি',
      nh_prev_page: 'পূর্ববর্তী',
      nh_next_page: 'পরবর্তী',
      nh_help_title: 'প্রজ্ঞাপন যাচাই বা জরুরি সহায়তার প্রয়োজন?',
      nh_help_sub: 'যেকোনো সরকারি তথ্য, অভিযোগ প্রতিকার বা জরুরি প্রয়োজনে ২৪/৭ জাতীয় হেল্পলাইনে কল করুন।',
      num_333: '৩৩৩',
      h_333: 'সরকারি তথ্য',
      num_999: '৯৯৯',
      h_999: 'জরুরি সেবা',
      num_102: '১০২',
      h_102: 'ফায়ার সার্ভিস',
      portal_kicker: 'বাংলাদেশ জাতীয় তথ্য বাতায়ন',
      portal_go: 'যান',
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
      close_btn: 'বন্ধ করুন',
      print_btn: 'প্রিন্ট / PDF সংরক্ষণ',
      pdf_toast: 'দাপ্তরিক নথির মুদ্রণযোগ্য সংস্করণ খোলা হয়েছে',
      alt_crest: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের জাতীয় প্রতীক',
      alt_support: 'এটুআই, মন্ত্রিপরিষদ বিভাগ, তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ এবং ইউএনডিপি কারিগরি সহায়তা',
      tt_home: 'হোমপেজে ফিরে যান',
      tt_nav_about: 'মন্ত্রণালয় পরিচিতি মেনু খুলুন',
      tt_nav_officers: 'কর্মকর্তাবৃন্দ মেনু খুলুন',
      tt_nav_services: 'ডিজিটাল সেবাসমূহ মেনু খুলুন',
      tt_nav_depts: 'অধীনস্থ দপ্তর মেনু খুলুন',
      tt_nav_projects: 'উদ্ভাবন, বাজেট ও প্রকল্পসমূহ দেখুন',
      tt_nav_notices: 'সর্বশেষ নোটিশ বোর্ডে যান',
      tt_dd_dpe: 'প্রাথমিক শিক্ষা অধিদপ্তর (DPE) ওয়েবসাইট নতুন ট্যাবে খুলুন',
      tt_dd_bnfe: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো (BNFE) ওয়েবসাইট নতুন ট্যাবে খুলুন',
      tt_dd_nape: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (NAPE) ওয়েবসাইট নতুন ট্যাবে খুলুন',
      tt_dd_skt: 'শিশু কল্যাণ ট্রাস্ট (SKT) ওয়েবসাইট নতুন ট্যাবে খুলুন',
      tt_a11y_open: 'অ্যাক্সেসিবিলিটি টুলস খুলুন',
      tt_a11y_close: 'অ্যাক্সেসিবিলিটি প্যানেল বন্ধ করুন',
      tt_lang_toggle: 'ইংরেজি ভাষায় পরিবর্তন করুন',
      tt_mob_menu: 'মোবাইল নেভিগেশন মেনু খুলুন',
      tt_mob_close: 'নেভিগেশন মেনু বন্ধ করুন',
      tt_nh_pinned_read: 'জরুরি প্রজ্ঞাপনটি বিস্তারিত পড়ুন',
      tt_nh_download: 'দাপ্তরিক পিডিএফ সংস্করণ ডাউনলোড বা প্রিন্ট করুন',
      tt_nh_cat_all: 'সকল নোটিশ, পরিপত্র ও আদেশ দেখুন',
      tt_ntab_notices: 'সাধারণ নোটিশ দেখুন',
      tt_ntab_circulars: 'সরকারি পরিপত্র দেখুন',
      tt_ntab_orders: 'অফিস আদেশ দেখুন',
      tt_ntab_news: 'মন্ত্রণালয়ের সর্বশেষ সংবাদ দেখুন',
      tt_nh_topic: 'বিষয় অনুযায়ী ফিল্টার করুন',
      tt_nh_period: 'সময়কাল নির্বাচন করুন',
      tt_nh_sort: 'সাজানোর ক্রম নির্বাচন করুন',
      tt_nh_reset: 'সকল ফিল্টার রিসেট করুন',
      tt_call_333: 'কল করুন ৩৩৩ — সরকারি তথ্য ও সেবা',
      tt_call_999: 'কল করুন ৯৯৯ — জাতীয় জরুরি সেবা',
      tt_call_102: 'কল করুন ১০২ — ফায়ার সার্ভিস ও সিভিল ডিফেন্স',
      tt_portal_type: 'দপ্তরের ধরন নির্বাচন করুন',
      tt_portal_office: 'সংশ্লিষ্ট সরকারি ওয়েবসাইট নির্বাচন করুন',
      tt_portal_go: 'নির্বাচিত সরকারি পোর্টাল নতুন ট্যাবে খুলুন',
      tt_ft_terms: 'ওয়েবসাইট ব্যবহারের শর্তাবলি পড়ুন',
      tt_ft_contact: 'যোগাযোগ ও জরুরি হেল্পলাইন দেখুন',
      tt_ft_glance: 'একনজরে মন্ত্রণালয়ের সেবাসমূহ দেখুন',
      tt_ft_privacy: 'গোপনীয়তা নীতিমালা পড়ুন',
      tt_close_dialog: 'বিস্তারিত উইন্ডো বন্ধ করুন',
      tt_print: 'এই প্রজ্ঞাপনটি প্রিন্ট বা পিডিএফ হিসেবে সংরক্ষণ করুন',
      tt_font_dec: 'অক্ষরের আকার ছোট করুন',
      tt_font_reset: 'অক্ষরের স্বাভাবিক আকার ফিরিয়ে আনুন',
      tt_font_inc: 'অক্ষরের আকার বড় করুন',
      tt_sw_mono: 'পাতাটি সাদাকালো মোডে দেখুন',
      tt_sw_inv: 'পাতার রঙ উল্টে দেখুন',
      tt_sw_hc: 'পাতার কনট্রাস্ট বাড়ান',
      tt_sw_cur: 'মাউস কার্সারের আকার বড় করুন',
      tt_sw_lnk: 'পাতার সকল লিংক ও বাটন চিহ্নিত করুন',
      tt_sw_hdg: 'পাতার সকল শিরোনাম হাইলাইট করুন',
      tt_sw_gd: 'পড়ার সুবিধার্থে অনুভূমিক গাইড রেখা চালু করুন',
      tt_sw_lt: 'সকল অ্যানিমেশন বন্ধ করে হালকা মোড চালু করুন',
      tt_a11y_speak: 'পাতার মূল পরিচিতি উচ্চস্বরে শুনুন',
      tt_a11y_stop: 'উচ্চস্বরে পাঠ বন্ধ করুন',
      tt_a11y_reset: 'সকল অ্যাক্সেসিবিলিটি সেটিংস স্বাভাবিক অবস্থায় ফিরিয়ে আনুন',
      tt_a11y_nvda: 'NVDA বিনামূল্যের স্ক্রিন রিডার সফটওয়্যার ডাউনলোড পেজ নতুন ট্যাবে খুলুন',
      theme_lbl: 'থিম মোড',
      theme_light: 'লাইট',
      theme_dark: 'ডার্ক',
      tt_theme_light: 'লাইট মোড চালু করুন',
      tt_theme_dark: 'ডার্ক মোড চালু করুন',
    },
    en: {
      page_title: 'Notices, Circulars & Office Orders — Ministry of Primary & Mass Education',
      skip: 'Skip to main content',
      nav_home: 'Home',
      nav_about: 'About',
      nav_officers: 'Officers',
      nav_services: 'Services',
      nav_depts: 'Departments',
      nav_projects: 'Projects',
      nav_notices: 'Notices',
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
      search_label: 'Search notices',
      nh_search_ph_short: 'Search notices...',
      search_go: 'Go',
      gov_label: 'Government of Bangladesh',
      brand_title: 'Ministry of Primary & Mass Education',
      nh_bc_current: 'Notices, Circulars & Office Orders',
      nh_title: 'Notices, Circulars & Office Orders',
      nh_sub: 'Search, filter, read, and download verified notices, circulars, office orders, and announcements issued by the Ministry of Primary and Mass Education.',
      nh_stat_total: 'Total Docs',
      nh_stat_new: 'New Recent',
      nh_stat_date_val: '24 Dec',
      nh_stat_verified: 'Verified',
      nh_pinned_lbl: 'Urgent Circular',
      nh_quick_read: 'Quick Read',
      nh_download_pdf: 'Download PDF',
      nh_cat_all: 'All',
      ntab_notices: 'Notices',
      ntab_circulars: 'Circulars',
      ntab_orders: 'Office Orders',
      ntab_news: 'News',
      not_updated: 'Verified 24 Dec 2026',
      not_new: 'New',
      nh_search_label: 'Search by title or keyword',
      nh_search_ph: 'Search notices by title or keyword...',
      nh_clear_search: 'Clear search',
      nh_reset_filters: 'Reset filters',
      nh_custom_range: 'Custom Calendar Range',
      nh_date_from: 'From date',
      nh_date_to: 'To date',
      nh_date_clear: 'Clear',
      nh_date_apply: 'Apply',
      nh_filter_btn: 'Filter',
      nh_fdrawer_title: 'Filter & Sort',
      nh_sort_lbl: 'Sort Order',
      nh_pagesize_lbl: 'Records per page',
      tt_nh_mob_filter: 'Open filter and sort options',
      tt_nh_fdrawer_close: 'Close filter panel',
      tt_nh_pagesize: 'Select how many records to display at once',
      nh_empty_title: 'No matching official notices',
      nh_empty_sub: 'Try clearing a filter or searching with another keyword or memo reference number.',
      nh_memo_lbl: 'Memo Ref',
      nh_date_lbl: 'Published',
      nh_type_lbl: 'Category',
      nh_topic_lbl: 'Topic',
      nh_issuer_lbl: 'Issuing Wing',
      nh_file_lbl: 'Attachment',
      nh_prev_page: 'Previous',
      nh_next_page: 'Next',
      nh_help_title: 'Need notice verification or citizen assistance?',
      nh_help_sub: 'Call Bangladesh 24/7 national helplines for verified government guidance and emergency support.',
      num_333: '333',
      h_333: 'Govt Info',
      num_999: '999',
      h_999: 'Emergency',
      num_102: '102',
      h_102: 'Fire Service',
      portal_kicker: 'Bangladesh National Portal',
      portal_go: 'Show',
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
      close_btn: 'Close',
      print_btn: 'Print / Save PDF',
      pdf_toast: 'Opened official printable PDF view',
      alt_crest: 'National Emblem of the Government of Bangladesh',
      alt_support: 'Technical support by a2i, Cabinet Division, ICT Division, and UNDP',
      tt_home: 'Return to homepage',
      tt_nav_about: 'Open About Ministry menu',
      tt_nav_officers: 'Open Officers & Leadership menu',
      tt_nav_services: 'Open Digital Services menu',
      tt_nav_depts: 'Open Subordinate Departments menu',
      tt_nav_projects: 'View Innovation, Budget & Projects directory',
      tt_nav_notices: 'Notices, Circulars & Office Orders Hub',
      tt_dd_dpe: 'Open Directorate of Primary Education (DPE) website in a new tab',
      tt_dd_bnfe: 'Open Bureau of Non-Formal Education (BNFE) website in a new tab',
      tt_dd_nape: 'Open National Academy for Primary Education (NAPE) website in a new tab',
      tt_dd_skt: 'Open Shishu Kollyan Trust (SKT) website in a new tab',
      tt_a11y_open: 'Open Accessibility Tools panel',
      tt_a11y_close: 'Close Accessibility Tools panel',
      tt_lang_toggle: 'Switch language to Bengali (বাংলা)',
      tt_mob_menu: 'Toggle mobile navigation menu',
      tt_mob_close: 'Close navigation menu',
      tt_nh_pinned_read: 'Read the pinned urgent circular',
      tt_nh_download: 'Download or print the official PDF document',
      tt_nh_cat_all: 'Show all official notices, circulars, orders, and news',
      tt_ntab_notices: 'Filter by general notices',
      tt_ntab_circulars: 'Filter by official circulars',
      tt_ntab_orders: 'Filter by office orders',
      tt_ntab_news: 'Filter by ministry news',
      tt_nh_topic: 'Filter documents by subject topic',
      tt_nh_period: 'Filter documents by publication period',
      tt_nh_sort: 'Change document sort order',
      tt_nh_reset: 'Reset all active search and filter selections',
      tt_call_333: 'Call 333 — National Government Information & Services',
      tt_call_999: 'Call 999 — National Emergency Service',
      tt_call_102: 'Call 102 — Fire Service & Civil Defence',
      tt_portal_type: 'Select Bangladesh government office category',
      tt_portal_office: 'Select a government office portal',
      tt_portal_go: 'Open the selected government portal in a new tab',
      tt_ft_terms: 'Read website Terms of Use',
      tt_ft_contact: 'Jump to Emergency Contacts & Helplines',
      tt_ft_glance: 'View Ministry Services & Disclosures at a Glance',
      tt_ft_privacy: 'Read website Privacy Policy',
      tt_close_dialog: 'Close detail dialog',
      tt_print: 'Print or save this official document as PDF',
      tt_font_dec: 'Decrease page text size',
      tt_font_reset: 'Reset page text size to default',
      tt_font_inc: 'Increase page text size',
      tt_sw_mono: 'Display page in monochrome grayscale',
      tt_sw_inv: 'Invert page colors',
      tt_sw_hc: 'Enable high contrast display',
      tt_sw_cur: 'Enable large high-visibility cursor',
      tt_sw_lnk: 'Highlight all clickable links and buttons',
      tt_sw_hdg: 'Highlight all section headings',
      tt_sw_gd: 'Show a horizontal reading guide bar',
      tt_sw_lt: 'Reduce all animations (Lite Mode)',
      tt_a11y_speak: 'Read page overview aloud',
      tt_a11y_stop: 'Stop reading aloud',
      tt_a11y_reset: 'Reset all accessibility settings to default',
      tt_a11y_nvda: 'Open NVDA free screen reader download page in a new tab',
      theme_lbl: 'Theme Mode',
      theme_light: 'Light',
      theme_dark: 'Dark',
      tt_theme_light: 'Switch to Light Mode',
      tt_theme_dark: 'Switch to Dark Mode',
    },
  };

  const TOPICS = [
    { id: 'all', bn: 'সকল বিষয়', en: 'All Topics' },
    { id: 'transfer', bn: 'শিক্ষক বদলি ও পদায়ন', en: 'Transfer & Posting' },
    { id: 'recruitment', bn: 'নিয়োগ ও যোগদান', en: 'Recruitment & Joining' },
    { id: 'leave', bn: 'ছুটি ও জিও (GO)', en: 'Leave & Foreign GO' },
    { id: 'scholarship', bn: 'বৃত্তি ও শিক্ষাক্রম', en: 'Scholarship & Curriculum' },
    { id: 'tender', bn: 'দরপত্র ও ই-জিপি', en: 'Tender & e-GP' },
    { id: 'policy', bn: 'নীতিমালা ও প্রশিক্ষণ', en: 'Policy & Training' },
  ];

  const PERIODS = [
    { id: 'all', bn: 'সকল সময়কাল', en: 'All Dates' },
    { id: '2026-12', bn: 'ডিসেম্বর ২০২৬', en: 'December 2026' },
    { id: '2026-11', bn: 'নভেম্বর ২০২৬', en: 'November 2026' },
    { id: 'earlier', bn: 'অক্টোবর ২০২৬', en: 'October 2026' },
  ];

  const PAGE_SIZES = [
    { id: '5', bn: '৫টি নথি', en: '5 records', shortBn: '৫টি', shortEn: 'Show: 5' },
    { id: '10', bn: '১০টি নথি', en: '10 records', shortBn: '১০টি', shortEn: 'Show: 10' },
    { id: '15', bn: '১৫টি নথি', en: '15 records', shortBn: '১৫টি', shortEn: 'Show: 15' },
    { id: 'all', bn: 'সকল নথি', en: 'Show all', shortBn: 'সকল', shortEn: 'Show: All' },
  ];

  const MONTHS_BN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
  const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const SORTS = [
    { id: 'newest', bn: 'সর্বশেষ প্রথমে', en: 'Newest first' },
    { id: 'oldest', bn: 'পুরাতন প্রথমে', en: 'Oldest first' },
  ];

  /* 16 authentic MoPME bilingual official documents */
  const DOCUMENTS = [
    {
      id: 'c-1',
      type: 'circulars',
      topic: 'transfer',
      period: '2026-12',
      isoDate: '2026-12-23',
      pinned: true,
      isNew: true,
      day: { bn: '২৩ ডিসে', en: '23 Dec' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '২৩ ডিসেম্বর ২০২৬', en: '23 Dec 2026' },
      typeLabel: { bn: 'পরিপত্র', en: 'Circular' },
      catTag: { bn: 'সমন্বিত বদলি নীতিমালা', en: 'Teacher Transfer' },
      memo: '38.00.0000.008.22.004.26-441',
      issuer: { bn: 'বিদ্যালয়-২ অধিশাখা, প্রাগশিম', en: 'School-2 Wing, MoPME' },
      pdfSize: { bn: '৫৪০ কেবি', en: '540 KB' },
      title: {
        bn: 'সরকারি প্রাথমিক বিদ্যালয়ের সহকারী ও প্রধান শিক্ষকদের সমন্বিত অনলাইন বদলি নীতিমালা ২০২৬ (সংশোধিত) বাস্তবায়ন পরিপত্র',
        en: 'Implementation Circular for Integrated Online Teacher Transfer Policy 2026 (Revised) for Government Primary Schools',
      },
      summary: {
        bn: 'সকল জেলা ও উপজেলা প্রাথমিক শিক্ষা অফিসকে আইপিইএমআইএস পোর্টালের মাধ্যমে ২০২৬ শিক্ষাবর্ষের আন্তঃউপজেলা ও আন্তঃজেলা অনলাইন শিক্ষক বদলি কার্যক্রম নির্ধারিত সময়সূচি অনুযায়ী সম্পন্ন করার নির্দেশনা প্রদান করা হলো।',
        en: 'All District and Upazila Primary Education Offices are instructed to execute inter-upazila and inter-district teacher transfers strictly through the IPEMIS portal per the 2026 schedule.',
      },
      points: {
        bn: [
          'অনলাইন আবেদন গ্রহণ: ০১ জানুয়ারি ২০২৭ থেকে ১৫ জানুয়ারি ২০২৭ পর্যন্ত শুধুমাত্র ipemis.dpe.gov.bd পোর্টালে।',
          'প্রধান শিক্ষক ও সহকারী উপজেলা শিক্ষা কর্মকর্তাগণ ৩ কার্যদিবসের মধ্যে অনলাইনে যাচাই সম্পন্ন করবেন।',
          'কোনো ধরনের অফলাইন বা সরাসরি কাগজের আবেদন গ্রহণযোগ্য হবে না।',
        ],
        en: [
          'Online applications accepted from 01 Jan 2027 to 15 Jan 2027 exclusively via ipemis.dpe.gov.bd.',
          'Head teachers and AUEOs must complete online verification within 3 working days.',
          'No manual or paper-based transfer applications will be entertained.',
        ],
      },
    },
    {
      id: 'n-1',
      type: 'notices',
      topic: 'recruitment',
      period: '2026-12',
      isoDate: '2026-12-22',
      isNew: true,
      day: { bn: '২২ ডিসে', en: '22 Dec' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '২২ ডিসেম্বর ২০২৬', en: '22 Dec 2026' },
      typeLabel: { bn: 'নোটিশ', en: 'Notice' },
      catTag: { bn: 'যোগদানপত্র গ্রহণ', en: 'Joining Endorsement' },
      memo: '38.00.0000.001.19.015.26-412',
      issuer: { bn: 'প্রশাসন-১ শাখা, প্রাগশিম', en: 'Admin-1 Section, MoPME' },
      pdfSize: { bn: '৩১০ কেবি', en: '310 KB' },
      title: {
        bn: 'যোগদানপত্র গ্রহণ — জনাব জান্নাতুল ফেরদৌস স্বর্ণা, পরিসংখ্যান কর্মকর্তা, প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়।',
        en: 'Joining Endorsement — Ms. Jannatul Ferdous Swarna, Statistics Officer, Ministry of Primary and Mass Education.',
      },
      summary: {
        bn: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়ে পরিসংখ্যান কর্মকর্তা পদে জনাব জান্নাতুল ফেরদৌস স্বর্ণার যোগদানপত্র আনুষ্ঠানিকভাবে গৃহীত ও অনুমোদিত হয়েছে।',
        en: 'Official approval and endorsement of the joining report submitted by Ms. Jannatul Ferdous Swarna as Statistics Officer at the Ministry of Primary and Mass Education.',
      },
      points: {
        bn: [
          'কার্যকর তারিখ: ২২ ডিসেম্বর ২০২৬ পূর্বাহ্ণ থেকে মন্ত্রণালয়ের পরিসংখ্যান ও তথ্য ব্যবস্থাপনা সেলে ন্যস্ত।',
          'সংশ্লিষ্ট প্রধান হিসাবরক্ষণ ও অর্থ কর্মকর্তার কার্যালয়ে অনুলিপি প্রেরিত হয়েছে।',
        ],
        en: [
          'Effective 22 December 2026 (forenoon), attached to the Statistics & Information Cell.',
          'Copy forwarded to the Chief Accounts and Finance Officer for salary disbursement.',
        ],
      },
    },
    {
      id: 'nw-1',
      type: 'news',
      topic: 'scholarship',
      period: '2026-12',
      isoDate: '2026-12-20',
      isNew: true,
      day: { bn: '২০ ডিসে', en: '20 Dec' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '২০ ডিসেম্বর ২০২৬', en: '20 Dec 2026' },
      typeLabel: { bn: 'সংবাদ', en: 'News' },
      catTag: { bn: 'শিক্ষাক্রম ও শিখন', en: 'Curriculum & Learning' },
      memo: 'MOPME-PR-2026-1220',
      issuer: { bn: 'জনসংযোগ অধিশাখা, প্রাগশিম', en: 'Public Relations Wing, MoPME' },
      pdfSize: { bn: '৪৮৫ কেবি', en: '485 KB' },
      title: {
        bn: 'সরকারি প্রাথমিক বিদ্যালয়ের শিক্ষার্থীদের শিক্ষাক্রমের সাথে সামঞ্জস্যপূর্ণ ক্রীড়া ও শিখন সামগ্রী চূড়ান্তকরণ সভা অনুষ্ঠিত',
        en: 'Coordination Meeting Held to Finalize Curriculum-Aligned Sports and Learning Materials for Government Primary Schools',
      },
      summary: {
        bn: '৬৫,৫৬৬+ সরকারি প্রাথমিক বিদ্যালয়ে মানসম্মত সহ-শিক্ষা ও ক্রীড়া সামগ্রী সরবরাহের মানদণ্ড চূড়ান্ত করতে মন্ত্রণালয়ের সম্মেলন কক্ষে সমন্বয় সভা অনুষ্ঠিত হয়েছে।',
        en: 'A coordination meeting finalized quality standards for distributing co-curricular sports and classroom learning kits across 65,566+ government primary schools.',
      },
      points: {
        bn: [
          'প্রাক-প্রাথমিক থেকে পঞ্চম শ্রেণি পর্যন্ত বয়সোপযোগী শিখন উপকরণ অন্তর্ভুক্ত করা হয়েছে।',
          'প্রাথমিক শিক্ষা অধিদপ্তর (DPE) ও নেপ (NAPE) যৌথভাবে মাঠ পর্যায়ের মান তদারকি করবে।',
        ],
        en: [
          'Age-appropriate learning aids included for Pre-Primary through Class 5.',
          'DPE and NAPE will jointly oversee field-level quality assurance.',
        ],
      },
    },
    {
      id: 'o-1',
      type: 'orders',
      topic: 'transfer',
      period: '2026-12',
      isoDate: '2026-12-19',
      isNew: true,
      day: { bn: '১৯ ডিসে', en: '19 Dec' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '১৯ ডিসেম্বর ২০২৬', en: '19 Dec 2026' },
      typeLabel: { bn: 'অফিস আদেশ', en: 'Office Order' },
      catTag: { bn: 'পদায়ন ও বদলি', en: 'Posting Order' },
      memo: '38.00.0000.002.11.008.26-409',
      issuer: { bn: 'প্রশাসন-২ অধিশাখা, প্রাগশিম', en: 'Admin-2 Wing, MoPME' },
      pdfSize: { bn: '৩৭৫ কেবি', en: '375 KB' },
      title: {
        bn: 'অফিস আদেশ: উপজেলা ও থানা প্রাথমিক শিক্ষা কর্মকর্তাদের প্রশাসনিক পদায়ন ও কর্মস্থল পুনর্বিন্যাস।',
        en: 'Office Order: Administrative Posting and Duty Reassignment of Upazila and Thana Primary Education Officers.',
      },
      summary: {
        bn: 'জনস্বার্থে এবং প্রাথমিক শিক্ষা কার্যক্রম গতিশীল করার লক্ষ্যে বর্ণিত ১২ জন উপজেলা প্রাথমিক শিক্ষা কর্মকর্তাকে নতুন কর্মস্থলে বদলি ও পদায়ন করা হলো।',
        en: 'In the public interest and to strengthen field administration, 12 Upazila Primary Education Officers are reassigned to new stations.',
      },
      points: {
        bn: [
          'বদলিকৃত কর্মকর্তাগণ আগামী ৭ কর্মদিবসের মধ্যে বর্তমান কর্মস্থল হতে অবমুক্ত হয়ে নতুন কর্মস্থলে যোগদান করবেন।',
          'আইপিইএমআইএস ও পিডিএস (PDS) প্রোফাইল অবিলম্বে হালনাগাদ করতে হবে।',
        ],
        en: [
          'Transferred officers must obtain release and join their new stations within 7 working days.',
          'PDS and IPEMIS officer profiles must be updated immediately upon joining.',
        ],
      },
    },
    {
      id: 'c-2',
      type: 'circulars',
      topic: 'scholarship',
      period: '2026-12',
      isoDate: '2026-12-18',
      isNew: true,
      day: { bn: '১৮ ডিসে', en: '18 Dec' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '১৮ ডিসেম্বর ২০২৬', en: '18 Dec 2026' },
      typeLabel: { bn: 'পরিপত্র', en: 'Circular' },
      catTag: { bn: 'প্রাথমিক বৃত্তি', en: 'Scholarship' },
      memo: '38.00.0000.007.31.002.26-389',
      issuer: { bn: 'বিদ্যালয়-১ অধিশাখা, প্রাগশিম', en: 'School-1 Wing, MoPME' },
      pdfSize: { bn: '৬২০ কেবি', en: '620 KB' },
      title: {
        bn: '২০২৬ শিক্ষাবর্ষের প্রাথমিক শিক্ষা বৃত্তি ও উপবৃত্তি বিতরণ সংক্রান্ত সমন্বিত পরিপত্র ও ইএফটি (EFT) নির্দেশিকা।',
        en: 'Integrated Circular and Electronic Fund Transfer (EFT) Guidelines for Primary Education Scholarship & Stipend Disbursement 2026.',
      },
      summary: {
        bn: 'সকল সরকারি প্রাথমিক বিদ্যালয়ের যোগ্য শিক্ষার্থীদের অভিভাবকদের নিবন্ধিত মোবাইল ব্যাংকিং/ব্যাংক হিসাবে সরাসরি ইএফটি পদ্ধতিতে উপবৃত্তি প্রেরণের নির্দেশিকা জারি করা হলো।',
        en: 'Issued operational guidelines for direct EFT disbursement of primary scholarships and stipends to verified guardian MFS and bank accounts.',
      },
      points: {
        bn: [
          'শিক্ষার্থীর ১৭-ডিজিটের অনলাইন জন্ম নিবন্ধন নম্বর ও মায়ের এনআইডি যাচাই বাধ্যতামূলক।',
          'উপবৃত্তি সংক্রান্ত যেকোনো সহায়তার জন্য ৩৩৩ বা সংশ্লিষ্ট উপজেলা শিক্ষা অফিসে যোগাযোগ করুন।',
        ],
        en: [
          '17-digit online birth registration number and verified mother NID are mandatory.',
          'For stipend assistance, dial 333 or contact the respective Upazila Education Office.',
        ],
      },
    },
    {
      id: 'nw-2',
      type: 'news',
      topic: 'scholarship',
      period: '2026-12',
      isoDate: '2026-12-16',
      isNew: false,
      day: { bn: '১৬ ডিসে', en: '16 Dec' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '১৬ ডিসেম্বর ২০২৬', en: '16 Dec 2026' },
      typeLabel: { bn: 'সংবাদ', en: 'News' },
      catTag: { bn: 'জাতীয় উৎসব', en: 'National Festival' },
      memo: 'MOPME-PR-2026-1216',
      issuer: { bn: 'জনসংযোগ অধিশাখা, প্রাগশিম', en: 'Public Relations Wing, MoPME' },
      pdfSize: { bn: '৪১০ কেবি', en: '410 KB' },
      title: {
        bn: 'পাঠ্যপুস্তক বিতরণ উৎসব ২০২৭ উপলক্ষে দেশব্যাপী ৬৪ জেলায় শতভাগ নতুন বই প্রেরণ প্রস্তুতি চূড়ান্ত।',
        en: 'Nationwide Preparation Completed Across 64 Districts for Free Primary Textbook Distribution Festival 2027.',
      },
      summary: {
        bn: 'প্রাক-প্রাথমিক থেকে পঞ্চম শ্রেণির শিক্ষার্থীদের মাঝে ১ জানুয়ারি নতুন পাঠ্যপুস্তক পৌঁছে দিতে ৬৪ জেলায় মুদ্রণ ও পরিবহন তদারকি জোরদার করা হয়েছে।',
        en: 'Printing and logistics monitoring across all 64 districts has been completed to ensure timely delivery of free textbooks on 1 January.',
      },
      points: {
        bn: [
          'ক্ষুদ্র নৃ-গোষ্ঠীর ৫টি মাতৃভাষায় প্রাক-প্রাথমিক ও প্রাথমিক পাঠ্যপুস্তক অন্তর্ভুক্ত রয়েছে।',
          'দৃষ্টি প্রতিবন্ধী শিক্ষার্থীদের জন্য ব্রেইল পাঠ্যপুস্তক জেলা পর্যায়ে প্রেরণ নিশ্চিত করা হয়েছে।',
        ],
        en: [
          'Includes mother-tongue textbooks for 5 ethnic minority communities.',
          'Braille textbooks for visually impaired students dispatched to all district offices.',
        ],
      },
    },
    {
      id: 'n-2',
      type: 'notices',
      topic: 'leave',
      period: '2026-12',
      isoDate: '2026-12-15',
      isNew: false,
      day: { bn: '১৫ ডিসে', en: '15 Dec' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '১৫ ডিসেম্বর ২০২৬', en: '15 Dec 2026' },
      typeLabel: { bn: 'নোটিশ', en: 'Notice' },
      catTag: { bn: 'বহিঃবাংলাদেশ ছুটি', en: 'Ex-Bangladesh Leave' },
      memo: '38.00.0000.004.25.018.26-364',
      issuer: { bn: 'প্রশাসন-২ অধিশাখা, প্রাগশিম', en: 'Admin-2 Wing, MoPME' },
      pdfSize: { bn: '২৯০ কেবি', en: '290 KB' },
      title: {
        bn: 'জনাব মোঃ আখতারুল ইসলাম, উপজেলা প্রাথমিক শিক্ষা অফিসার-এর অর্জিত ছুটি (বহিঃবাংলাদেশ) মঞ্জুর প্রসঙ্গে।',
        en: 'Sanction of Earned Leave (Ex-Bangladesh) in Favor of Mr. Md. Akhtarul Islam, Upazila Primary Education Officer.',
      },
      summary: {
        bn: 'সরকারি কর্মচারী বিধিমালা অনুযায়ী শর্তসাপেক্ষে ১৫ দিনের অর্জিত ছুটি (বহিঃবাংলাদেশ) মঞ্জুর করা হয়েছে।',
        en: 'Sanctioned 15 days of earned ex-Bangladesh leave subject to standard government travel and financial rules.',
      },
      points: {
        bn: [
          'এ ভ্রমণে বাংলাদেশ সরকারের কোনো আর্থিক সংশ্লেষ থাকবে না।',
          'ছুটি শেষে নির্ধারিত তারিখে কর্মস্থলে যোগদান করে মন্ত্রণালয়কে অবহিত করতে হবে।',
        ],
        en: [
          'No financial involvement of the Government of Bangladesh applies to this travel.',
          'Must resume duty on the stipulated date and submit a joining intimation.',
        ],
      },
    },
    {
      id: 'n-3',
      type: 'notices',
      topic: 'recruitment',
      period: '2026-12',
      isoDate: '2026-12-14',
      isNew: false,
      day: { bn: '১৪ ডিসে', en: '14 Dec' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '১৪ ডিসেম্বর ২০২৬', en: '14 Dec 2026' },
      typeLabel: { bn: 'নোটিশ', en: 'Notice' },
      catTag: { bn: 'নিয়োগ ও পদায়ন', en: 'Appointment' },
      memo: '38.00.0000.003.11.007.26-341',
      issuer: { bn: 'প্রশিক্ষণ অধিশাখা, প্রাগশিম', en: 'Training Wing, MoPME' },
      pdfSize: { bn: '৪৬০ কেবি', en: '460 KB' },
      title: {
        bn: 'প্রাথমিক শিক্ষা অধিদপ্তরের আওতাধীন পিটিআই ইন্সট্রাক্টর পদে নবনিয়োগ ও পদায়ন সংক্রান্ত প্রজ্ঞাপন।',
        en: 'Notification of Appointment and Posting Order for PTI Instructor Positions under the Directorate of Primary Education.',
      },
      summary: {
        bn: 'বাংলাদেশ সরকারি কর্ম কমিশনের সুপারিশক্রমে পিটিআই ইন্সট্রাক্টর (সাধারণ ও বিজ্ঞান) পদে নির্বাচিত প্রার্থীদের নিয়োগ ও জেলাভিত্তিক পদায়ন আদেশ জারি করা হলো।',
        en: 'Appointment and district-wise posting order issued for newly recommended PTI Instructors (General & Science) through BPSC.',
      },
      points: {
        bn: [
          'নিয়োগপ্রাপ্ত কর্মকর্তাগণ ২৫ ডিসেম্বর ২০২৬ তারিখের মধ্যে সংশ্লিষ্ট পিটিআই সুপারিনটেনডেন্টের নিকট যোগদান করবেন।',
          'পুলিশ ভেরিফিকেশন ও স্বাস্থ্য পরীক্ষার মূল সনদ সাথে আনতে হবে।',
        ],
        en: [
          'Appointed instructors must join before the respective PTI Superintendent by 25 Dec 2026.',
          'Original medical fitness and police verification documents must be presented.',
        ],
      },
    },
    {
      id: 'o-2',
      type: 'orders',
      topic: 'policy',
      period: '2026-12',
      isoDate: '2026-12-11',
      isNew: false,
      day: { bn: '১১ ডিসে', en: '11 Dec' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '১১ ডিসেম্বর ২০২৬', en: '11 Dec 2026' },
      typeLabel: { bn: 'অফিস আদেশ', en: 'Office Order' },
      catTag: { bn: 'জিআরএস ও তথ্য অধিকার', en: 'GRS & RTI' },
      memo: '38.00.0000.009.06.003.26-318',
      issuer: { bn: 'সমন্বয় অধিশাখা, প্রাগশিম', en: 'Coordination Wing, MoPME' },
      pdfSize: { bn: '৩২৫ কেবি', en: '325 KB' },
      title: {
        bn: 'অভিযোগ প্রতিকার ব্যবস্থা (GRS) ও তথ্য অধিকার (RTI) ফোকাল পয়েন্ট কর্মকর্তা হালনাগাদকরণ অফিস আদেশ।',
        en: 'Office Order Updating Focal Point Officers for Grievance Redress System (GRS) and Right to Information (RTI).',
      },
      summary: {
        bn: 'মন্ত্রণালয় ও অধীনস্থ ৫টি দপ্তরের নাগরিক অভিযোগ নিষ্পত্তি ও তথ্য অধিকার সেবা দ্রুততর করতে হালনাগাদ ফোকাল পয়েন্ট কর্মকর্তাদের তালিকা প্রকাশ করা হলো।',
        en: 'Published the updated roster of GRS and RTI focal point officers across the ministry and its 5 subordinate agencies to expedite citizen redressal.',
      },
      points: {
        bn: [
          'প্রতি মাসের প্রথম বুধবার মন্ত্রণালয়ের সম্মেলন কক্ষে নাগরিক গণশুনানি অনুষ্ঠিত হবে।',
          'অনলাইন অভিযোগ দাখিলের ঠিকানা: grs.gov.bd।',
        ],
        en: [
          'Monthly citizen public hearings will be held on the first Wednesday of each month.',
          'Submit online grievances anytime via grs.gov.bd.',
        ],
      },
    },
    {
      id: 'n-4',
      type: 'notices',
      topic: 'tender',
      period: '2026-12',
      isoDate: '2026-12-08',
      isNew: false,
      day: { bn: '০৮ ডিসে', en: '08 Dec' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '০৮ ডিসেম্বর ২০২৬', en: '08 Dec 2026' },
      typeLabel: { bn: 'নোটিশ', en: 'Notice' },
      catTag: { bn: 'ই-জিপি দরপত্র', en: 'e-GP Tender' },
      memo: '38.00.0000.014.07.022.26-295',
      issuer: { bn: 'উন্নয়ন-১ অধিশাখা, প্রাগশিম', en: 'Development-1 Wing, MoPME' },
      pdfSize: { bn: '৭৪০ কেবি', en: '740 KB' },
      title: {
        bn: 'ই-জিপি দরপত্র বিজ্ঞপ্তি: স্মার্ট ক্লাসরুম মাল্টিমিডিয়া ও আইসিটি সরঞ্জাম সরবরাহ (প্যাকেজ: PEDP4/GD-48)।',
        en: 'e-GP Tender Notice: Supply of Smart Classroom Multimedia and ICT Equipment (Package: PEDP4/GD-48).',
      },
      summary: {
        bn: 'পিইডিপি-৪ প্রকল্পের আওতায় নির্বাচিত ১,৫০০টি সরকারি প্রাথমিক বিদ্যালয়ে মাল্টিমিডিয়া প্রজেক্টর ও ল্যাপটপ সরবরাহের জন্য জাতীয় ই-জিপি পোর্টালে দরপত্র আহ্বান করা হয়েছে।',
        en: 'Open tendering invited via the National e-GP Portal for supplying multimedia projectors and laptops to 1,500 selected government primary schools under PEDP-4.',
      },
      points: {
        bn: [
          'দরপত্র দাখিলের শেষ তারিখ: ১২ জানুয়ারি ২০২৭ দুপুর ১২:০০ ঘটিকা।',
          'সম্পূর্ণ দরপত্র নথি শুধুমাত্র eprocure.gov.bd পোর্টালে পাওয়া যাবে।',
        ],
        en: [
          'Submission deadline: 12 January 2027 at 12:00 PM BST.',
          'Complete bidding documents are available exclusively at eprocure.gov.bd.',
        ],
      },
    },
    {
      id: 'c-3',
      type: 'circulars',
      topic: 'policy',
      period: '2026-11',
      isoDate: '2026-11-28',
      isNew: false,
      day: { bn: '২৮ নভে', en: '28 Nov' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '২৮ নভেম্বর ২০২৬', en: '28 Nov 2026' },
      typeLabel: { bn: 'পরিপত্র', en: 'Circular' },
      catTag: { bn: 'শীতকালীন সময়সূচি', en: 'School Schedule' },
      memo: '38.00.0000.007.18.009.26-271',
      issuer: { bn: 'বিদ্যালয়-১ অধিশাখা, প্রাগশিম', en: 'School-1 Wing, MoPME' },
      pdfSize: { bn: '২৬৫ কেবি', en: '265 KB' },
      title: {
        bn: 'সরকারি প্রাথমিক বিদ্যালয়ের ২০২৭ শিক্ষাবর্ষের বার্ষিক ছুটির তালিকা ও শ্রেণি পাঠদান সময়সূচি পরিপত্র।',
        en: 'Official Circular on 2027 Academic Year Holiday Calendar and Daily Class Timing for Government Primary Schools.',
      },
      summary: {
        bn: 'এক শিফট ও দুই শিফট বিশিষ্ট সকল সরকারি প্রাথমিক বিদ্যালয়ের জন্য ২০২৭ শিক্ষাবর্ষের সমন্বিত পাঠদান সময়সূচি ও সরকারি ছুটির তালিকা প্রকাশ করা হলো।',
        en: 'Published the unified 2027 academic calendar, holiday schedule, and daily instructional hours for single-shift and double-shift primary schools.',
      },
      points: {
        bn: [
          'এক শিফট বিদ্যালয়: সকাল ০৯:০০ টা থেকে বিকাল ০৩:১৫ টা পর্যন্ত।',
          'প্রাক-প্রাথমিক শ্রেণি প্রতিদিন ২ ঘণ্টা ৩০ মিনিট পরিচালিত হবে।',
        ],
        en: [
          'Single-shift schools operate from 9:00 AM to 3:15 PM.',
          'Pre-primary classes run for 2 hours 30 minutes daily.',
        ],
      },
    },
    {
      id: 'o-3',
      type: 'orders',
      topic: 'leave',
      period: '2026-11',
      isoDate: '2026-11-24',
      isNew: false,
      day: { bn: '২৪ নভে', en: '24 Nov' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '২৪ নভেম্বর ২০২৬', en: '24 Nov 2026' },
      typeLabel: { bn: 'অফিস আদেশ', en: 'Office Order' },
      catTag: { bn: 'বিদেশ প্রশিক্ষণ জিও', en: 'Training GO' },
      memo: '38.00.0000.005.25.011.26-254',
      issuer: { bn: 'প্রশিক্ষণ অধিশাখা, প্রাগশিম', en: 'Training Wing, MoPME' },
      pdfSize: { bn: '৩৪০ কেবি', en: '340 KB' },
      title: {
        bn: 'সরকারি আদেশ (GO): জাপানে প্রারম্ভিক শৈশব শিক্ষা ও বিদ্যালয় ব্যবস্থাপনা বিষয়ক প্রশিক্ষণে অংশগ্রহণের অনুমতি।',
        en: 'Government Order (GO): Approval for Participation in Early Childhood Education & School Management Training in Japan.',
      },
      summary: {
        bn: 'জাইকা (JICA)-এর অর্থায়নে ১০ দিনব্যাপী আন্তর্জাতিক প্রাথমিক শিক্ষা ব্যবস্থাপনা কর্মশালায় অংশগ্রহণের জন্য ৮ সদস্যের প্রতিনিধিদলের সরকারি আদেশ অনুমোদিত হয়েছে।',
        en: 'Approved the official Government Order for an 8-member delegation attending a 10-day JICA-funded primary school management workshop in Japan.',
      },
      points: {
        bn: [
          'সমস্ত ব্যয় জাইকা (JICA) বহন করবে; প্রশিক্ষণ শেষে ১৫ দিনের মধ্যে অভিজ্ঞতা প্রতিবেদন দাখিল করতে হবে।',
        ],
        en: [
          'All expenses are funded by JICA; participants must submit a knowledge-transfer report within 15 days of return.',
        ],
      },
    },
    {
      id: 'nw-3',
      type: 'news',
      topic: 'policy',
      period: '2026-11',
      isoDate: '2026-11-18',
      isNew: false,
      day: { bn: '১৮ নভে', en: '18 Nov' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '১৮ নভেম্বর ২০২৬', en: '18 Nov 2026' },
      typeLabel: { bn: 'সংবাদ', en: 'News' },
      catTag: { bn: 'আইপিইএমআইএস', en: 'IPEMIS Update' },
      memo: 'MOPME-PR-2026-1118',
      issuer: { bn: 'আইসিটি সেল, প্রাগশিম', en: 'ICT Cell, MoPME' },
      pdfSize: { bn: '৩৯৫ কেবি', en: '395 KB' },
      title: {
        bn: 'দেশের শতভাগ সরকারি প্রাথমিক বিদ্যালয়ের শিক্ষক ও শিক্ষার্থী তথ্য আইপিইএমআইএস ডিজিটাল প্ল্যাটফর্মে হালনাগাদ সম্পন্ন।',
        en: '100% of Government Primary School Teacher and Student Profiles Successfully Updated on IPEMIS Digital Platform.',
      },
      summary: {
        bn: 'আইপিইএমআইএস সিস্টেমের মাধ্যমে রিয়েল-টাইম বিদ্যালয় প্রোফাইল, শিক্ষক গ্রেডেশন, বদলি ও বইয়ের চাহিদা নির্ধারণ আরও স্বচ্ছ ও দ্রুত হয়েছে।',
        en: 'Real-time school profiles, teacher gradation lists, transfers, and textbook demand forecasting are now fully digitized across Bangladesh via IPEMIS.',
      },
      points: {
        bn: [
          '৩,৮৪,০০০+ শিক্ষক ও কর্মকর্তার ডিজিটাল সার্ভিস প্রোফাইল সংযুক্ত করা হয়েছে।',
        ],
        en: [
          'Over 384,000+ teachers and officers now maintain verified digital service records.',
        ],
      },
    },
    {
      id: 'n-5',
      type: 'notices',
      topic: 'recruitment',
      period: '2026-11',
      isoDate: '2026-11-12',
      isNew: false,
      day: { bn: '১২ নভে', en: '12 Nov' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '১২ নভেম্বর ২০২৬', en: '12 Nov 2026' },
      typeLabel: { bn: 'নোটিশ', en: 'Notice' },
      catTag: { bn: 'মৌখিক পরীক্ষা', en: 'Viva Schedule' },
      memo: '38.00.0000.001.11.029.26-221',
      issuer: { bn: 'প্রশাসন-১ শাখা, প্রাগশিম', en: 'Admin-1 Section, MoPME' },
      pdfSize: { bn: '৪২০ কেবি', en: '420 KB' },
      title: {
        bn: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো (BNFE)-এর শূন্য পদে নিয়োগের লিখিত পরীক্ষার ফলাফল ও মৌখিক পরীক্ষার সময়সূচি।',
        en: 'Written Examination Results and Viva Voce Schedule for Vacant Positions at Bureau of Non-Formal Education (BNFE).',
      },
      summary: {
        bn: 'লিখিত পরীক্ষায় উত্তীর্ণ প্রার্থীদের রোল নম্বর ও নির্ধারিত তারিখে প্রয়োজনীয় মূল সনদসহ মৌখিক পরীক্ষায় উপস্থিত থাকার বিজ্ঞপ্তি প্রকাশ করা হলো।',
        en: 'Published roll numbers of qualified written-test candidates along with dates and document checklist for the viva voce board.',
      },
      points: {
        bn: [
          'মৌখিক পরীক্ষার প্রবেশপত্র ও সকল শিক্ষাগত যোগ্যতার মূল সনদ সঙ্গে আনতে হবে।',
        ],
        en: [
          'Candidates must bring their admit card and all original academic certificates.',
        ],
      },
    },
    {
      id: 'c-4',
      type: 'circulars',
      topic: 'policy',
      period: 'earlier',
      isoDate: '2026-10-21',
      isNew: false,
      day: { bn: '২১ অক্টো', en: '21 Oct' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '২১ অক্টোবর ২০২৬', en: '21 Oct 2026' },
      typeLabel: { bn: 'পরিপত্র', en: 'Circular' },
      catTag: { bn: 'জাতীয় শুদ্ধাচার', en: 'Integrity (NIS)' },
      memo: '38.00.0000.009.22.001.26-184',
      issuer: { bn: 'সমন্বয় অধিশাখা, প্রাগশিম', en: 'Coordination Wing, MoPME' },
      pdfSize: { bn: '৫১০ কেবি', en: '510 KB' },
      title: {
        bn: '২০২৬-২৭ অর্থবছরের জাতীয় শুদ্ধাচার কৌশল (NIS) ও বার্ষিক কর্মসম্পাদন চুক্তি (APA) বাস্তবায়ন পরিপত্র।',
        en: 'Circular on Implementation of National Integrity Strategy (NIS) and Annual Performance Agreement (APA) for FY 2026–27.',
      },
      summary: {
        bn: 'মন্ত্রণালয় ও অধীনস্থ সকল দপ্তরে ত্রৈমাসিক শুদ্ধাচার অগ্রগতি প্রতিবেদন ও সিটিজেন চার্টার হালনাগাদ করার নির্দেশনা জারি করা হলো।',
        en: 'Issued quarterly NIS progress reporting and Citizen Charter compliance directives across the ministry and all attached agencies.',
      },
      points: {
        bn: [
          'প্রতি ত্রৈমাসিক শেষে ১০ কর্মদিবসের মধ্যে অনলাইন এপিএএমএস (APAMS) পোর্টালে প্রতিবেদন দাখিল করতে হবে।',
        ],
        en: [
          'Quarterly progress reports must be submitted on APAMS within 10 working days of quarter close.',
        ],
      },
    },
    {
      id: 'o-4',
      type: 'orders',
      topic: 'tender',
      period: 'earlier',
      isoDate: '2026-10-08',
      isNew: false,
      day: { bn: '০৮ অক্টো', en: '08 Oct' },
      year: { bn: '২০২৬', en: '2026' },
      fullDate: { bn: '০৮ অক্টোবর ২০২৬', en: '08 Oct 2026' },
      typeLabel: { bn: 'অফিস আদেশ', en: 'Office Order' },
      catTag: { bn: 'বিদ্যালয় অবকাঠামো', en: 'Infrastructure' },
      memo: '38.00.0000.014.14.006.26-152',
      issuer: { bn: 'উন্নয়ন-২ অধিশাখা, প্রাগশিম', en: 'Development-2 Wing, MoPME' },
      pdfSize: { bn: '৫৮৫ কেবি', en: '585 KB' },
      title: {
        bn: 'অফিস আদেশ: দুর্যোগপ্রবণ ও চরাঞ্চলের সরকারি প্রাথমিক বিদ্যালয় মেরামত ও ওয়াশ ব্লক নির্মাণে অর্থ অবমুক্তি।',
        en: 'Office Order: Fund Release for Repair and WASH Block Construction at Disaster-Prone & Char Area Primary Schools.',
      },
      summary: {
        bn: 'হাওর, চরাঞ্চল ও উপকূলীয় জেলার ৩২০টি সরকারি প্রাথমিক বিদ্যালয়ে নিরাপদ পানীয় জল ও প্রতিবন্ধীবান্ধব ওয়াশ ব্লক নির্মাণের জন্য অর্থ বরাদ্দ অনুমোদিত হয়েছে।',
        en: 'Approved budget allocation for safe drinking water and disability-accessible WASH blocks across 320 primary schools in haor, char, and coastal districts.',
      },
      points: {
        bn: [
          'প্রতিটি নতুন ওয়াশ ব্লকে হুইলচেয়ার র‍্যাম্প ও প্রতিবন্ধীবান্ধব সুবিধা নিশ্চিত করতে হবে।',
          'স্থানীয় সরকার প্রকৌশল অধিদপ্তর (LGED) কারিগরি মান তদারকি করবে।',
        ],
        en: [
          'Every new WASH block must include wheelchair ramps and disability-accessible fixtures.',
          'LGED will supervise engineering quality assurance at the upazila level.',
        ],
      },
    },
  ];

  const PORTAL_OFFICES = {
    ministry: {
      label: { bn: 'মন্ত্রণালয়', en: 'Ministry' },
      items: [
        { label: { bn: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়', en: 'Primary & Mass Education' }, url: 'https://mopme.gov.bd/' },
        { label: { bn: 'শিক্ষা মন্ত্রণালয়', en: 'Ministry of Education' }, url: 'https://shed.gov.bd/' },
        { label: { bn: 'মন্ত্রিপরিষদ বিভাগ', en: 'Cabinet Division' }, url: 'https://cabinet.gov.bd/' },
        { label: { bn: 'জনপ্রশাসন মন্ত্রণালয়', en: 'Public Administration' }, url: 'https://mopa.gov.bd/' },
        { label: { bn: 'অর্থ মন্ত্রণালয়', en: 'Ministry of Finance' }, url: 'https://mof.gov.bd/' },
        { label: { bn: 'তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ', en: 'ICT Division' }, url: 'https://ictd.gov.bd/' },
      ],
    },
    directorate: {
      label: { bn: 'অধিদপ্তর ও দপ্তর', en: 'Directorate' },
      items: [
        { label: { bn: 'প্রাথমিক শিক্ষা অধিদপ্তর (DPE)', en: 'Primary Education (DPE)' }, url: 'https://dpe.gov.bd/' },
        { label: { bn: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো (BNFE)', en: 'Non-Formal Education (BNFE)' }, url: 'https://bnfe.gov.bd/' },
        { label: { bn: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (NAPE)', en: 'National Academy (NAPE)' }, url: 'https://nape.gov.bd/' },
        { label: { bn: 'শিশু কল্যাণ ট্রাস্ট (SKT)', en: 'Shishu Kollyan Trust (SKT)' }, url: 'https://skt.gov.bd/' },
        { label: { bn: 'জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB)', en: 'NCTB Textbooks' }, url: 'https://nctb.gov.bd/' },
      ],
    },
    division: {
      label: { bn: 'বিভাগীয় পোর্টাল', en: 'Division' },
      items: [
        { label: { bn: 'ঢাকা বিভাগ', en: 'Dhaka Division' }, url: 'https://dhakadiv.gov.bd/' },
        { label: { bn: 'চট্টগ্রাম বিভাগ', en: 'Chattogram Division' }, url: 'https://chittagongdiv.gov.bd/' },
        { label: { bn: 'রাজশাহী বিভাগ', en: 'Rajshahi Division' }, url: 'https://rajshahidiv.gov.bd/' },
        { label: { bn: 'খুলনা বিভাগ', en: 'Khulna Division' }, url: 'https://khulnadiv.gov.bd/' },
        { label: { bn: 'সিলেট বিভাগ', en: 'Sylhet Division' }, url: 'https://sylhetdiv.gov.bd/' },
        { label: { bn: 'বরিশাল বিভাগ', en: 'Barishal Division' }, url: 'https://barisaldiv.gov.bd/' },
        { label: { bn: 'রংপুর বিভাগ', en: 'Rangpur Division' }, url: 'https://rangpurdiv.gov.bd/' },
        { label: { bn: 'ময়মনসিংহ বিভাগ', en: 'Mymensingh Division' }, url: 'https://mymensinghdiv.gov.bd/' },
      ],
    },
  };

  /* ========================================================================
     STATE & UTILITIES
     ======================================================================== */
  let lang = 'bn';
  let activeCat = 'all';
  let activeTopic = 'all';
  let activePeriod = 'all';
  let customDateFrom = '';
  let customDateTo = '';
  let activeSort = 'newest';
  let query = '';
  let currentPage = 1;
  let pageSize = '5';

  let portalType = 'ministry';
  let portalOfficeIdx = 0;
  let fontScale = 100;
  let speaking = false;
  let toastTimer = null;

  const fmtNum = (n) => (lang === 'bn' ? toBnDigits(n) : String(n));

  // Read optional initial category or query from URL params (e.g., notices.html?cat=circulars)
  const urlParams = new URLSearchParams(window.location.search);
  const initCat = urlParams.get('cat');
  if (initCat && ['all', 'notices', 'circulars', 'orders', 'news'].includes(initCat)) {
    activeCat = initCat;
  }
  const initLang = urlParams.get('lang');
  if (initLang === 'en' || initLang === 'bn') {
    lang = initLang;
  }

  function showToast(msg) {
    const toast = document.getElementById('expToast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  /* ========================================================================
     DIALOG HELPER (Printable Official Notice Reader)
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

  function openNoticeReader(doc, autoPrint = false) {
    const d = DICT[lang];
    const pts = (doc.points?.[lang] || []).map((p) => `<li>${p}</li>`).join('');
    openDetailDialog({
      eyebrow: `${doc.typeLabel[lang]} · ${doc.catTag[lang]}`,
      title: doc.title[lang],
      bodyHtml: `
        <dl class="nh-reader-meta">
          <div><dt>${d.nh_date_lbl}</dt><dd>${doc.fullDate[lang]}</dd></div>
          <div><dt>${d.nh_issuer_lbl}</dt><dd>${doc.issuer[lang]}</dd></div>
        </dl>
        <p>${doc.summary[lang]}</p>
        ${pts ? `<ul class="nh-reader-points">${pts}</ul>` : ''}
      `,
      footHtml: `
        <button type="button" class="exp-btn exp-btn-secondary" id="printNoticeBtn" title="${d.tt_print}">${d.print_btn}</button>
        <form method="dialog"><button type="submit" class="exp-btn exp-btn-primary" title="${d.tt_close_dialog}">${d.close_btn}</button></form>
      `,
    });

    document.getElementById('printNoticeBtn')?.addEventListener('click', () => window.print());
    if (autoPrint) {
      showToast(d.pdf_toast);
    }
  }

  /* ========================================================================
     FILTERING, RENDERING & PAGINATION
     ======================================================================== */
  function formatIsoShort(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return iso;
    if (lang === 'bn') {
      return `${toBnDigits(String(d).padStart(2, '0'))} ${MONTHS_BN[m - 1]}`;
    }
    return `${String(d).padStart(2, '0')} ${MONTHS_EN[m - 1]}`;
  }

  function getFilteredDocs() {
    const q = query.trim().toLowerCase();
    const list = DOCUMENTS.filter((doc) => {
      if (activeCat !== 'all' && doc.type !== activeCat) return false;
      if (activeTopic !== 'all' && doc.topic !== activeTopic) return false;
      if (customDateFrom || customDateTo) {
        if (customDateFrom && doc.isoDate < customDateFrom) return false;
        if (customDateTo && doc.isoDate > customDateTo) return false;
      } else if (activePeriod !== 'all' && doc.period !== activePeriod) {
        return false;
      }
      if (q) {
        const hay = `${doc.title.bn} ${doc.title.en} ${doc.summary.bn} ${doc.summary.en} ${doc.memo} ${doc.catTag.bn} ${doc.catTag.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return list.sort((a, b) =>
      activeSort === 'newest' ? b.isoDate.localeCompare(a.isoDate) : a.isoDate.localeCompare(b.isoDate)
    );
  }

  const filterDropdowns = [...document.querySelectorAll('.nh-dropdown')];
  function closeFilterDropdowns() {
    filterDropdowns.forEach((dd) => {
      dd.classList.remove('is-open');
      dd.querySelector('.nh-dd-trigger')?.setAttribute('aria-expanded', 'false');
    });
  }

  function renderDateDropdown() {
    const dd = document.getElementById('nhPeriodDropdown');
    const presetsEl = document.getElementById('nhDatePresets');
    const labelEl = dd?.querySelector('.nh-dd-label');
    const fromInp = document.getElementById('nhDateFrom');
    const toInp = document.getElementById('nhDateTo');
    if (!dd || !presetsEl) return;

    const hasCustom = Boolean(customDateFrom || customDateTo);
    if (fromInp) fromInp.value = customDateFrom;
    if (toInp) toInp.value = customDateTo;

    if (labelEl) {
      if (hasCustom) {
        if (customDateFrom && customDateTo) {
          labelEl.textContent = `${formatIsoShort(customDateFrom)} – ${formatIsoShort(customDateTo)}`;
        } else if (customDateFrom) {
          labelEl.textContent = lang === 'bn' ? `${formatIsoShort(customDateFrom)} থেকে` : `From ${formatIsoShort(customDateFrom)}`;
        } else {
          labelEl.textContent = lang === 'bn' ? `${formatIsoShort(customDateTo)} পর্যন্ত` : `Until ${formatIsoShort(customDateTo)}`;
        }
      } else {
        const preset = PERIODS.find((p) => p.id === activePeriod) || PERIODS[0];
        labelEl.textContent = preset[lang];
      }
    }

    dd.classList.toggle('is-filtered', hasCustom || activePeriod !== 'all');

    presetsEl.innerHTML = PERIODS.map((p) => {
      const active = !hasCustom && activePeriod === p.id;
      return `<button type="button" class="nh-date-preset-btn" data-preset="${p.id}" aria-pressed="${active}">${p[lang]}</button>`;
    }).join('');

    presetsEl.querySelectorAll('.nh-date-preset-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        activePeriod = btn.dataset.preset || 'all';
        customDateFrom = '';
        customDateTo = '';
        currentPage = 1;
        closeFilterDropdowns();
        renderDateDropdown();
        renderNoticesList();
      });
    });
  }

  function renderFilterSelects() {
    const configs = [
      { id: 'nhTopicDropdown', items: TOPICS, value: activeTopic, defaultVal: 'all', onSelect: (v) => { activeTopic = v; } },
      { id: 'nhSortDropdown', items: SORTS, value: activeSort, defaultVal: 'newest', onSelect: (v) => { activeSort = v; } },
      {
        id: 'nhPageSizeDropdown',
        items: PAGE_SIZES,
        value: pageSize,
        defaultVal: '5',
        getLabel: (it) => (lang === 'bn' ? `প্রদর্শন: ${it.shortBn}` : it.shortEn),
        onSelect: (v) => { pageSize = v; },
      },
    ];

    configs.forEach(({ id, items, value, defaultVal, getLabel, onSelect }) => {
      const dd = document.getElementById(id);
      if (!dd) return;
      const labelEl = dd.querySelector('.nh-dd-label');
      const menuEl = dd.querySelector('.nh-dd-menu');
      const current = items.find((it) => it.id === value) || items[0];

      if (labelEl && current) labelEl.textContent = getLabel ? getLabel(current) : current[lang];
      if (id !== 'nhPageSizeDropdown') {
        dd.classList.toggle('is-filtered', value !== defaultVal);
      }

      if (menuEl) {
        menuEl.innerHTML = items
          .map(
            (it) => `
          <button type="button" class="nh-dd-opt" role="option" data-val="${it.id}" aria-selected="${it.id === value}">
            <span>${it[lang]}</span>
            <svg class="nh-dd-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </button>`
          )
          .join('');

        menuEl.querySelectorAll('.nh-dd-opt').forEach((opt) => {
          opt.addEventListener('click', (e) => {
            e.stopPropagation();
            onSelect(opt.dataset.val);
            currentPage = 1;
            closeFilterDropdowns();
            renderFilterSelects();
            renderNoticesList();
          });
        });
      }
    });

    renderDateDropdown();
    renderMobFilterDrawer();
  }

  function renderMobFilterDrawer() {
    const topicBox = document.getElementById('nhMobTopicChips');
    const dateBox = document.getElementById('nhMobDatePresets');
    const sortBox = document.getElementById('nhMobSortSeg');
    const sizeBox = document.getElementById('nhMobPageSizeSeg');
    const mobFrom = document.getElementById('nhMobDateFrom');
    const mobTo = document.getElementById('nhMobDateTo');
    const mobBtn = document.getElementById('nhMobFilterBtn');
    const mobBadge = document.getElementById('nhMobFilterBadge');
    const applyBtn = document.getElementById('nhMobApplyBtn');

    if (mobFrom) mobFrom.value = customDateFrom;
    if (mobTo) mobTo.value = customDateTo;

    if (topicBox) {
      topicBox.innerHTML = TOPICS.map(
        (t) => `<button type="button" class="nh-fchip" data-mob-topic="${t.id}" aria-pressed="${t.id === activeTopic}">${t[lang]}</button>`
      ).join('');
      topicBox.querySelectorAll('[data-mob-topic]').forEach((b) => {
        b.addEventListener('click', () => {
          activeTopic = b.dataset.mobTopic || 'all';
          currentPage = 1;
          renderFilterSelects();
          renderNoticesList();
        });
      });
    }

    const hasCustom = Boolean(customDateFrom || customDateTo);
    if (dateBox) {
      dateBox.innerHTML = PERIODS.map(
        (p) => `<button type="button" class="nh-fchip" data-mob-period="${p.id}" aria-pressed="${!hasCustom && p.id === activePeriod}">${p[lang]}</button>`
      ).join('');
      dateBox.querySelectorAll('[data-mob-period]').forEach((b) => {
        b.addEventListener('click', () => {
          activePeriod = b.dataset.mobPeriod || 'all';
          customDateFrom = '';
          customDateTo = '';
          currentPage = 1;
          renderFilterSelects();
          renderNoticesList();
        });
      });
    }

    if (sortBox) {
      sortBox.innerHTML = SORTS.map(
        (s) => `<button type="button" class="nh-fchip" data-mob-sort="${s.id}" aria-pressed="${s.id === activeSort}">${s[lang]}</button>`
      ).join('');
      sortBox.querySelectorAll('[data-mob-sort]').forEach((b) => {
        b.addEventListener('click', () => {
          activeSort = b.dataset.mobSort || 'newest';
          currentPage = 1;
          renderFilterSelects();
          renderNoticesList();
        });
      });
    }

    if (sizeBox) {
      sizeBox.innerHTML = PAGE_SIZES.map(
        (sz) => `<button type="button" class="nh-fchip" data-mob-size="${sz.id}" aria-pressed="${sz.id === pageSize}">${lang === 'bn' ? sz.shortBn : sz.id === 'all' ? 'All' : sz.id}</button>`
      ).join('');
      sizeBox.querySelectorAll('[data-mob-size]').forEach((b) => {
        b.addEventListener('click', () => {
          pageSize = b.dataset.mobSize || '5';
          currentPage = 1;
          renderFilterSelects();
          renderNoticesList();
        });
      });
    }

    let filterCount = 0;
    if (activeTopic !== 'all') filterCount++;
    if (activePeriod !== 'all' || hasCustom) filterCount++;
    if (activeSort !== 'newest') filterCount++;
    if (pageSize !== '5') filterCount++;

    mobBtn?.classList.toggle('has-filters', filterCount > 0);
    if (mobBadge) {
      mobBadge.textContent = fmtNum(filterCount);
      mobBadge.hidden = filterCount === 0;
    }

    if (applyBtn) {
      const n = getFilteredDocs().length;
      applyBtn.textContent = lang === 'bn' ? `ফলাফল দেখুন (${fmtNum(n)})` : `Show results (${n})`;
    }
  }

  function renderStatsAndTabCounts() {
    const totalEl = document.getElementById('statTotal');
    const newEl = document.getElementById('statNew');
    if (totalEl) totalEl.textContent = fmtNum(DOCUMENTS.length);
    if (newEl) newEl.textContent = fmtNum(DOCUMENTS.filter((d) => d.isNew).length);

    const counts = {
      all: DOCUMENTS.length,
      notices: DOCUMENTS.filter((d) => d.type === 'notices').length,
      circulars: DOCUMENTS.filter((d) => d.type === 'circulars').length,
      orders: DOCUMENTS.filter((d) => d.type === 'orders').length,
      news: DOCUMENTS.filter((d) => d.type === 'news').length,
    };
    document.querySelectorAll('[data-count-for]').forEach((el) => {
      const k = el.getAttribute('data-count-for');
      if (k in counts) el.textContent = fmtNum(counts[k]);
    });
  }

  function renderNoticesList() {
    const listEl = document.getElementById('nhList');
    const countEl = document.getElementById('nhResultsCount');
    const resetBtn = document.getElementById('nhResetBtn');
    const clearSearchBtn = document.getElementById('nhSearchClear');
    const pagEl = document.getElementById('nhPagination');
    if (!listEl) return;

    const d = DICT[lang];
    const filtered = getFilteredDocs();
    const perPage = pageSize === 'all' ? Math.max(1, filtered.length) : Number(pageSize) || 5;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (currentPage > totalPages) currentPage = totalPages;

    const startIdx = (currentPage - 1) * perPage;
    const pageItems = filtered.slice(startIdx, startIdx + perPage);

    const hasActiveFilter =
      activeCat !== 'all' ||
      activeTopic !== 'all' ||
      activePeriod !== 'all' ||
      Boolean(customDateFrom || customDateTo) ||
      query.trim() !== '';
    if (resetBtn) resetBtn.hidden = !hasActiveFilter;
    if (clearSearchBtn) clearSearchBtn.hidden = query.trim() === '';

    if (countEl) {
      if (!filtered.length) {
        countEl.textContent = lang === 'bn' ? 'মোট ০টি নথি পাওয়া গেছে' : 'Showing 0 official documents';
      } else {
        const from = fmtNum(startIdx + 1);
        const to = fmtNum(startIdx + pageItems.length);
        const total = fmtNum(filtered.length);
        countEl.textContent =
          lang === 'bn'
            ? `মোট ${total}টি নথির মধ্যে ${from}–${to} প্রদর্শিত হচ্ছে`
            : `Showing ${from}–${to} of ${total} official documents`;
      }
    }

    if (!pageItems.length) {
      listEl.innerHTML = `
        <li class="nh-empty">
          <h3>${d.nh_empty_title}</h3>
          <p>${d.nh_empty_sub}</p>
          <button type="button" class="exp-btn exp-btn-primary" id="nhEmptyResetBtn">${d.nh_reset_filters}</button>
        </li>
      `;
      document.getElementById('nhEmptyResetBtn')?.addEventListener('click', resetAllFilters);
      if (pagEl) pagEl.hidden = true;
      return;
    }

    listEl.innerHTML = pageItems
      .map((doc) => {
        const parts = doc.fullDate[lang].split(' ');
        const dayNum = parts[0] || '';
        const monthYear = parts.slice(1).join(' ');
        return `
        <li class="nh-card">
          <div class="nh-date-col">
            <span class="nh-date-num">${dayNum}</span>
            <span class="nh-date-my">${monthYear}</span>
            <span class="nh-date-inline">${doc.fullDate[lang]}</span>
          </div>

          <div class="nh-card-main">
            <div class="nh-card-tag-row">
              <span class="nh-cat-badge">${doc.catTag[lang]}</span>
            </div>

            <h2 class="nh-card-title">
              <button type="button" class="nh-title-trigger" data-read-id="${doc.id}" title="${doc.title[lang]}">
                ${doc.title[lang]}
              </button>
            </h2>

            <p class="nh-card-summary">${doc.summary[lang]}</p>
          </div>

          <div class="nh-card-actions">
            <button type="button" class="nh-btn-read" data-read-id="${doc.id}" title="${doc.title[lang]} — ${d.nh_quick_read}">
              <span>${d.nh_quick_read}</span>
              <span aria-hidden="true">→</span>
            </button>
            <button type="button" class="nh-btn-pdf" data-pdf-id="${doc.id}" aria-label="${doc.title[lang]} — ${d.tt_nh_download}" title="${doc.title[lang]} — ${d.tt_nh_download}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span class="nh-btn-pdf-lbl">PDF</span>
            </button>
          </div>
        </li>
      `;
      })
      .join('');

    listEl.querySelectorAll('[data-read-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const doc = DOCUMENTS.find((item) => item.id === btn.dataset.readId);
        if (doc) openNoticeReader(doc, false);
      });
    });

    listEl.querySelectorAll('[data-pdf-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const doc = DOCUMENTS.find((item) => item.id === btn.dataset.pdfId);
        if (doc) openNoticeReader(doc, true);
      });
    });

    if (pagEl) {
      if (totalPages <= 1) {
        pagEl.hidden = true;
      } else {
        pagEl.hidden = false;
        let html = `<button type="button" class="nh-page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>← ${d.nh_prev_page}</button>`;
        for (let i = 1; i <= totalPages; i++) {
          html += `<button type="button" class="nh-page-btn mono ${i === currentPage ? 'is-current' : ''}" data-page="${i}" aria-current="${i === currentPage ? 'page' : 'false'}">${fmtNum(i)}</button>`;
        }
        html += `<button type="button" class="nh-page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>${d.nh_next_page} →</button>`;
        pagEl.innerHTML = html;

        pagEl.querySelectorAll('[data-page]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const next = Number(btn.dataset.page);
            if (next >= 1 && next <= totalPages && next !== currentPage) {
              currentPage = next;
              renderNoticesList();
              document.querySelector('.nh-archive-band')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        });
      }
    }
  }

  function resetAllFilters() {
    activeCat = 'all';
    activeTopic = 'all';
    activePeriod = 'all';
    customDateFrom = '';
    customDateTo = '';
    activeSort = 'newest';
    query = '';
    currentPage = 1;
    const inp = document.getElementById('nhSearchInput');
    if (inp) inp.value = '';
    syncCatTabsUI();
    renderFilterSelects();
    renderNoticesList();
  }

  function syncCatTabsUI() {
    document.querySelectorAll('#nhCatTabs [role="tab"]').forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab.dataset.cat === activeCat));
    });
  }

  const FP_CHECK_SVG =
    '<svg class="fp-dd-check" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

  function closeFooterPortalDropdowns(exceptId) {
    ['portalTypeDd', 'portalOfficeDd'].forEach((id) => {
      if (id === exceptId) return;
      const dd = document.getElementById(id);
      if (!dd) return;
      dd.classList.remove('is-open');
      dd.querySelector('.fp-dd-trigger')?.setAttribute('aria-expanded', 'false');
    });
  }

  function renderPortalSwitcher() {
    const typeLabel = document.getElementById('portalTypeLabel');
    const typeMenu = document.getElementById('portalTypeMenu');
    const officeLabel = document.getElementById('portalOfficeLabel');
    const officeMenu = document.getElementById('portalOfficeMenu');
    if (!typeMenu || !officeMenu) return;

    const activeGroup = PORTAL_OFFICES[portalType] || PORTAL_OFFICES.ministry;
    if (typeLabel && activeGroup) typeLabel.textContent = activeGroup.label[lang];

    typeMenu.innerHTML = Object.entries(PORTAL_OFFICES)
      .map(([key, group]) => {
        const selected = key === portalType;
        return `<button type="button" class="fp-dd-opt" role="option" data-portal-type="${key}" aria-selected="${selected}"><span>${group.label[lang]}</span>${FP_CHECK_SVG}</button>`;
      })
      .join('');

    const items = activeGroup?.items || [];
    if (portalOfficeIdx >= items.length) portalOfficeIdx = 0;
    if (officeLabel && items[portalOfficeIdx]) officeLabel.textContent = items[portalOfficeIdx].label[lang];

    officeMenu.innerHTML = items
      .map((item, idx) => {
        const selected = idx === portalOfficeIdx;
        return `<button type="button" class="fp-dd-opt" role="option" data-portal-idx="${idx}" aria-selected="${selected}"><span>${item.label[lang]}</span>${FP_CHECK_SVG}</button>`;
      })
      .join('');
  }

  /* ========================================================================
     LANGUAGE SWITCHING (BN <-> EN)
     ======================================================================== */
  const langToggle = document.getElementById('langToggle');
  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'bn';
    const d = DICT[lang];
    document.documentElement.lang = lang;
    document.title = d.page_title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (d[k]) el.setAttribute('placeholder', d[k]);
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const k = el.getAttribute('data-i18n-title');
      if (d[k]) el.setAttribute('title', d[k]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const k = el.getAttribute('data-i18n-alt');
      if (d[k]) el.setAttribute('alt', d[k]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const k = el.getAttribute('data-i18n-aria');
      if (d[k]) el.setAttribute('aria-label', d[k]);
    });
    if (langToggle) langToggle.textContent = d.toggle_btn;

    syncReadAloudLabels();
    syncCatTabsUI();
    renderStatsAndTabCounts();
    renderFilterSelects();
    renderNoticesList();
    renderPortalSwitcher();
  }

  langToggle?.addEventListener('click', () => applyLang(lang === 'bn' ? 'en' : 'bn'));

  /* ========================================================================
     SHARED NAVBAR DROPDOWNS, MOBILE SIDE DRAWER & SEARCH SYNC
     ======================================================================== */
  const siteHeader = document.getElementById('siteHeader');
  const syncHeaderScroll = () => siteHeader?.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  const navDropdownItems = [...document.querySelectorAll('.exp-nav-item.has-dropdown')];
  const closeAllDropdowns = () => {
    navDropdownItems.forEach((item) => {
      item.classList.remove('is-open');
      item.querySelector('button.exp-link')?.setAttribute('aria-expanded', 'false');
    });
  };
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

  // Slide-in mobile side drawer
  const mobBtn = document.getElementById('mobMenuBtn');
  const mobDrawer = document.getElementById('mobDrawer');
  const mobBackdrop = document.getElementById('mobBackdrop');
  const mobCloseBtn = document.getElementById('mobDrawerClose');
  function setMobDrawer(open) {
    if (!mobBtn || !mobDrawer) return;
    mobDrawer.classList.toggle('is-open', open);
    mobBackdrop?.classList.toggle('is-open', open);
    document.body.classList.toggle('mob-drawer-open', open);
    mobDrawer.setAttribute('aria-hidden', String(!open));
    mobDrawer.inert = !open;
    mobBtn.setAttribute('aria-expanded', String(open));
  }
  if (mobBtn && mobDrawer) {
    setMobDrawer(false);
    mobBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMobDrawer(!mobDrawer.classList.contains('is-open'));
    });
    mobCloseBtn?.addEventListener('click', () => {
      setMobDrawer(false);
      mobBtn.focus();
    });
    mobBackdrop?.addEventListener('click', () => setMobDrawer(false));
    mobDrawer.addEventListener('click', (e) => e.stopPropagation());
    mobDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobDrawer(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobDrawer.classList.contains('is-open')) {
        setMobDrawer(false);
        mobBtn.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && mobDrawer.classList.contains('is-open')) setMobDrawer(false);
    }, { passive: true });
  }

  // Wire header/mobile search directly into archive search
  ['expSearchForm', 'expMobSearchForm'].forEach((id) => {
    document.getElementById(id)?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = e.currentTarget.querySelector('input[type="search"]');
      query = (input?.value || '').trim();
      const mainInput = document.getElementById('nhSearchInput');
      if (mainInput) mainInput.value = query;
      currentPage = 1;
      setMobDrawer(false);
      renderNoticesList();
      document.querySelector('.nh-archive-band')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Archive interactive controls
  document.querySelectorAll('#nhCatTabs [role="tab"]').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCat = tab.dataset.cat || 'all';
      currentPage = 1;
      syncCatTabsUI();
      renderNoticesList();
    });
  });

  document.getElementById('nhSearchInput')?.addEventListener('input', (e) => {
    query = e.target.value || '';
    currentPage = 1;
    renderNoticesList();
  });

  document.getElementById('nhSearchClear')?.addEventListener('click', () => {
    query = '';
    currentPage = 1;
    const inp = document.getElementById('nhSearchInput');
    if (inp) {
      inp.value = '';
      inp.focus();
    }
    renderNoticesList();
  });

  filterDropdowns.forEach((dd) => {
    const trigger = dd.querySelector('.nh-dd-trigger');
    const menu = dd.querySelector('.nh-dd-menu');
    trigger?.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains('is-open');
      closeFilterDropdowns();
      if (willOpen) {
        dd.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
    menu?.addEventListener('click', (e) => e.stopPropagation());
  });

  document.getElementById('nhDateApplyBtn')?.addEventListener('click', () => {
    let fromVal = document.getElementById('nhDateFrom')?.value || '';
    let toVal = document.getElementById('nhDateTo')?.value || '';
    if (fromVal && toVal && fromVal > toVal) {
      [fromVal, toVal] = [toVal, fromVal];
    }
    customDateFrom = fromVal;
    customDateTo = toVal;
    if (fromVal || toVal) activePeriod = 'all';
    currentPage = 1;
    closeFilterDropdowns();
    renderDateDropdown();
    renderNoticesList();
  });

  document.getElementById('nhDateClearBtn')?.addEventListener('click', () => {
    customDateFrom = '';
    customDateTo = '';
    activePeriod = 'all';
    currentPage = 1;
    closeFilterDropdowns();
    renderDateDropdown();
    renderNoticesList();
  });

  document.addEventListener('click', closeFilterDropdowns);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeFilterDropdowns();
  });

  document.getElementById('nhResetBtn')?.addEventListener('click', resetAllFilters);

  // Mobile Filter Side Drawer Controls
  const fDrawer = document.getElementById('nhFilterDrawer');
  const fBackdrop = document.getElementById('nhFilterBackdrop');
  const fOpenBtn = document.getElementById('nhMobFilterBtn');
  const fCloseBtn = document.getElementById('nhFilterCloseBtn');

  function setFilterDrawer(open) {
    if (!fDrawer) return;
    fDrawer.classList.toggle('is-open', open);
    fBackdrop?.classList.toggle('is-open', open);
    document.body.classList.toggle('mob-drawer-open', open);
    fDrawer.setAttribute('aria-hidden', String(!open));
    fDrawer.inert = !open;
    fOpenBtn?.setAttribute('aria-expanded', String(open));
  }

  if (fDrawer && fOpenBtn) {
    setFilterDrawer(false);
    fOpenBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderMobFilterDrawer();
      setFilterDrawer(true);
    });
    fCloseBtn?.addEventListener('click', () => {
      setFilterDrawer(false);
      fOpenBtn.focus();
    });
    fBackdrop?.addEventListener('click', () => setFilterDrawer(false));
    document.getElementById('nhMobApplyBtn')?.addEventListener('click', () => setFilterDrawer(false));
    document.getElementById('nhMobResetBtn')?.addEventListener('click', () => {
      pageSize = '5';
      resetAllFilters();
    });

    const syncMobDates = () => {
      let fVal = document.getElementById('nhMobDateFrom')?.value || '';
      let tVal = document.getElementById('nhMobDateTo')?.value || '';
      if (fVal && tVal && fVal > tVal) [fVal, tVal] = [tVal, fVal];
      customDateFrom = fVal;
      customDateTo = tVal;
      if (fVal || tVal) activePeriod = 'all';
      currentPage = 1;
      renderFilterSelects();
      renderNoticesList();
    };
    document.getElementById('nhMobDateFrom')?.addEventListener('change', syncMobDates);
    document.getElementById('nhMobDateTo')?.addEventListener('change', syncMobDates);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && fDrawer.classList.contains('is-open')) {
        setFilterDrawer(false);
        fOpenBtn.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 680 && fDrawer.classList.contains('is-open')) setFilterDrawer(false);
    }, { passive: true });
  }

  // Footer portal cascading custom dropdowns & legal modals
  [
    { ddId: 'portalTypeDd', btnId: 'portalTypeBtn', menuId: 'portalTypeMenu' },
    { ddId: 'portalOfficeDd', btnId: 'portalOfficeBtn', menuId: 'portalOfficeMenu' },
  ].forEach(({ ddId, btnId, menuId }) => {
    const dd = document.getElementById(ddId);
    const btn = document.getElementById(btnId);
    const menu = document.getElementById(menuId);
    if (!dd || !btn || !menu) return;

    const toggle = (open) => {
      closeFooterPortalDropdowns(open ? ddId : null);
      dd.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (open) {
        const active = menu.querySelector('[aria-selected="true"]') || menu.querySelector('.fp-dd-opt');
        active?.scrollIntoView({ block: 'nearest' });
      }
    };

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggle(!dd.classList.contains('is-open'));
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        toggle(true);
        const active = menu.querySelector('[aria-selected="true"]') || menu.querySelector('.fp-dd-opt');
        active?.focus();
      }
    });

    menu.addEventListener('click', (e) => {
      const opt = e.target.closest('.fp-dd-opt');
      if (!opt) return;
      if (opt.dataset.portalType) {
        portalType = opt.dataset.portalType;
        portalOfficeIdx = 0;
        renderPortalSwitcher();
      } else if (opt.dataset.portalIdx !== undefined) {
        portalOfficeIdx = Number(opt.dataset.portalIdx) || 0;
        renderPortalSwitcher();
      }
      toggle(false);
      btn.focus();
    });

    menu.addEventListener('keydown', (e) => {
      const opts = [...menu.querySelectorAll('.fp-dd-opt')];
      if (!opts.length) return;
      const cur = opts.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        opts[(cur + 1) % opts.length]?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        opts[(cur - 1 + opts.length) % opts.length]?.focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        opts[0]?.focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        opts[opts.length - 1]?.focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        toggle(false);
        btn.focus();
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.fp-dd')) closeFooterPortalDropdowns();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.querySelector('.fp-dd.is-open')) {
      const openBtn = document.querySelector('.fp-dd.is-open .fp-dd-trigger');
      closeFooterPortalDropdowns();
      openBtn?.focus();
    }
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
      const isTerms = link.getAttribute('data-info-modal') === 'terms';
      openDetailDialog({
        eyebrow: DICT[lang].brand_title,
        title: isTerms ? DICT[lang].ft_terms : DICT[lang].ft_privacy,
        bodyHtml: `<p>${DICT[lang].ft_disclaimer}</p><p>${DICT[lang].ft_plan}</p>`,
        footHtml: `<form method="dialog"><button type="submit" class="exp-btn exp-btn-primary">${DICT[lang].close_btn}</button></form>`,
      });
    });
  });

  /* ========================================================================
     RIGHT-SIDE NON-DIMMING ACCESSIBILITY DRAWER (Identical to homepage)
     ======================================================================== */
  const a11yDialog = document.getElementById('a11yDialog');
  const a11yOpenBtn = document.getElementById('a11yOpenBtn');
  const a11yCloseBtn = document.getElementById('a11yCloseBtn');
  const a11yCount = document.getElementById('a11yCount');
  const readingGuide = document.getElementById('readingGuide');
  const supportsPopover = Object.hasOwn(HTMLElement.prototype, 'popover');

  const isA11yOpen = () =>
    a11yDialog
      ? supportsPopover
        ? a11yDialog.matches(':popover-open')
        : a11yDialog.open
      : false;

  function openA11yDrawer() {
    if (!a11yDialog || isA11yOpen()) return;
    if (supportsPopover) {
      a11yDialog.showPopover();
    } else {
      a11yDialog.show();
    }
    a11yOpenBtn?.setAttribute('aria-expanded', 'true');
  }

  function closeA11yDrawer() {
    if (!a11yDialog || !isA11yOpen()) return;
    if (supportsPopover) {
      a11yDialog.hidePopover();
    } else {
      a11yDialog.close();
    }
    a11yOpenBtn?.setAttribute('aria-expanded', 'false');
  }

  if (supportsPopover) {
    a11yDialog?.addEventListener('toggle', (e) => {
      a11yOpenBtn?.setAttribute('aria-expanded', String(e.newState === 'open'));
    });
  } else {
    a11yOpenBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isA11yOpen()) closeA11yDrawer();
      else openA11yDrawer();
    });
    document.addEventListener('pointerdown', (e) => {
      if (isA11yOpen() && !a11yDialog?.contains(e.target) && !a11yOpenBtn?.contains(e.target)) {
        closeA11yDrawer();
      }
    });
  }
  a11yCloseBtn?.addEventListener('click', () => {
    closeA11yDrawer();
    a11yOpenBtn?.focus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isA11yOpen()) closeA11yDrawer();
  });

  const A11Y_MAP = {
    mono: 'a11y-mono',
    invert: 'a11y-invert',
    contrast: 'a11y-contrast',
    cursor: 'a11y-cursor',
    links: 'a11y-links',
    headings: 'a11y-headings',
    litemode: 'a11y-litemode',
  };

  function updateA11yBadge() {
    let active = fontScale !== 100 ? 1 : 0;
    document.querySelectorAll('.a11y-switch').forEach((b) => {
      if (b.getAttribute('aria-pressed') === 'true') active++;
    });
    if (a11yCount) {
      a11yCount.textContent = String(active);
      a11yCount.hidden = active === 0;
    }
  }

  document.getElementById('fontDec')?.addEventListener('click', () => {
    fontScale = Math.max(85, fontScale - 10);
    document.documentElement.style.fontSize = `${fontScale}%`;
    updateA11yBadge();
  });
  document.getElementById('fontReset')?.addEventListener('click', () => {
    fontScale = 100;
    document.documentElement.style.fontSize = '';
    updateA11yBadge();
  });
  document.getElementById('fontInc')?.addEventListener('click', () => {
    fontScale = Math.min(130, fontScale + 10);
    document.documentElement.style.fontSize = `${fontScale}%`;
    updateA11yBadge();
  });

  document.querySelectorAll('.a11y-switch').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.a11y;
      const on = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(on));
      if (key === 'guide') {
        if (readingGuide) readingGuide.hidden = !on;
      } else if (A11Y_MAP[key]) {
        document.documentElement.classList.toggle(A11Y_MAP[key], on);
      }
      updateA11yBadge();
    });
  });

  window.addEventListener('pointermove', (e) => {
    if (readingGuide && !readingGuide.hidden) {
      readingGuide.style.top = `${e.clientY}px`;
    }
  }, { passive: true });

  const speakBtn = document.getElementById('a11ySpeakBtn');
  function syncReadAloudLabels() {
    if (!speakBtn) return;
    speakBtn.textContent = speaking ? DICT[lang].a11y_stop : DICT[lang].a11y_speak;
    const tip = speaking ? DICT[lang].tt_a11y_stop : DICT[lang].tt_a11y_speak;
    speakBtn.setAttribute('title', tip);
    speakBtn.setAttribute('aria-label', tip);
  }
  speakBtn?.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      speaking = false;
      syncReadAloudLabels();
      return;
    }
    const text = `${DICT[lang].brand_title}. ${DICT[lang].nh_title}. ${DICT[lang].nh_sub}`;
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = lang === 'bn' ? 'bn-BD' : 'en-US';
    utt.onend = () => {
      speaking = false;
      syncReadAloudLabels();
    };
    speaking = true;
    syncReadAloudLabels();
    window.speechSynthesis.speak(utt);
  });

  document.getElementById('a11yResetBtn')?.addEventListener('click', () => {
    fontScale = 100;
    document.documentElement.style.fontSize = '';
    Object.values(A11Y_MAP).forEach((cls) => document.documentElement.classList.remove(cls));
    if (readingGuide) readingGuide.hidden = true;
    document.querySelectorAll('.a11y-switch').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (speaking && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      speaking = false;
      syncReadAloudLabels();
    }
    applyTheme('light');
    updateA11yBadge();
  });

  // Light / Dark Mode Switch (synced across Mobile Side Drawer, Accessibility Drawer & pages)
  const THEME_KEY = 'mopme_exp_theme_v1';
  function applyTheme(mode) {
    const isDark = mode === 'dark';
    if (isDark) {
      document.documentElement.dataset.theme = 'dark';
    } else {
      delete document.documentElement.dataset.theme;
    }
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch (_) {}
    document.querySelectorAll('[data-theme-set]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeSet === (isDark ? 'dark' : 'light')));
    });
  }
  document.querySelectorAll('[data-theme-set]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeSet));
  });
  let savedTheme = 'light';
  try {
    savedTheme = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch (_) {}
  applyTheme(savedTheme);

  // Initial render
  applyLang(lang);
})();
