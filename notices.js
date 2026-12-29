// MOPME website2 — Official Notices & Circulars Inner Page
// Features: Left Browse Sidebar, Search, Sort (Newest/Oldest/A-Z), Date Range (From–To),
// Per-Page Count (10/20/50), Centered Date Column, Single Tag, Real New-Tab PDF-Only Viewer + PDF Download

const ARCHIVE_RECORDS = [
  {
    id: 'n-01', cat: 'notices', wing: 'admin', isoDate: '2026-12-22', isNew: true,
    memo: '38.00.0000.001.19.014.26-1100', size: '310 KB',
    date: { en: '22 Dec 2026', bn: '২২ ডিসেম্বর ২০২৬' },
    badge: { en: 'Joining Endorsement', bn: 'যোগদানপত্র' },
    signatory: { en: 'Deputy Secretary (Admin-1)', bn: 'উপসচিব (প্রশাসন-১)' },
    title: {
      en: 'Joining Endorsement — Ms. Jannatul Ferdous Swarna, Statistics Officer, Ministry of Primary and Mass Education.',
      bn: 'যোগদানপত্রের পৃষ্ঠাংকন — জনাব জান্নাতুল ফেরদৌস স্বর্ণা, পরিসংখ্যান কর্মকর্তা, প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়।',
    },
    summary: {
      en: 'Official endorsement of joining report submitted by Ms. Jannatul Ferdous Swarna as Statistics Officer at the Ministry Secretariat, Bangladesh Secretariat, Dhaka, effective 22 December 2026.',
      bn: 'বাংলাদেশ সচিবালয়ে প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়ের পরিসংখ্যান কর্মকর্তা হিসেবে জনাব জান্নাতুল ফেরদৌস স্বর্ণার ২২ ডিসেম্বর ২০২৬ তারিখের যোগদানপত্র আনুষ্ঠানিকভাবে পৃষ্ঠাংকন করা হলো।',
    },
  },
  {
    id: 'n-02', cat: 'news', wing: 'dev', isoDate: '2026-12-18', isNew: true,
    memo: '38.00.0000.007.22.008.26-412', size: '540 KB',
    date: { en: '18 Dec 2026', bn: '১৮ ডিসেম্বর ২০২৬' },
    badge: { en: 'Highlight', bn: 'মূল সংবাদ' },
    signatory: { en: 'Joint Secretary (Development)', bn: 'যুগ্মসচিব (উন্নয়ন)' },
    title: {
      en: 'PEDP-4 Annual Primary School Census (APSC) 2026 national summary and IPEMIS verification guidelines published.',
      bn: 'পিইডিপি-৪ বার্ষিক প্রাথমিক বিদ্যালয় শুমারি (এপিএসসি) ২০২৬ সারসংক্ষেপ ও আইপিইএমআইএস যাচাই নির্দেশিকা প্রকাশিত।',
    },
    summary: {
      en: 'All District and Upazila Primary Education Offices are instructed to complete school-level enrollment, teacher attendance, and infrastructure verification inside IPEMIS prior to 31 December 2026.',
      bn: 'সকল জেলা ও উপজেলা প্রাথমিক শিক্ষা অফিসকে ৩১ ডিসেম্বর ২০২৬-এর পূর্বে আইপিইএমআইএস পোর্টালে বিদ্যালয়ভিত্তিক শিক্ষার্থী, শিক্ষক ও অবকাঠামো তথ্য যাচাই সম্পন্ন করার নির্দেশনা প্রদান করা হলো।',
    },
  },
  {
    id: 'n-03', cat: 'notices', wing: 'school', isoDate: '2026-12-15', isNew: false,
    memo: '38.00.0000.004.25.041.26-984', size: '285 KB',
    date: { en: '15 Dec 2026', bn: '১৫ ডিসেম্বর ২০২৬' },
    badge: { en: 'Ex-Bangladesh Leave', bn: 'বহিঃবাংলাদেশ ছুটি' },
    signatory: { en: 'Senior Assistant Secretary (School-2)', bn: 'সিনিয়র সহকারী সচিব (বিদ্যালয়-২)' },
    title: {
      en: 'Earned leave (Ex-Bangladesh) granted to Mr. Md. Akhtarul Islam, Upazila Primary Education Officer, Bhurungamari, Kurigram for Holy Umrah.',
      bn: 'জনাব মোঃ আখতারুল ইসলাম, উপজেলা প্রাথমিক শিক্ষা অফিসার, ভূরুঙ্গামারী, কুড়িগ্রাম-কে পবিত্র ওমরা পালনের জন্য বহিঃবাংলাদেশ অর্জিত ছুটি মঞ্জুর।',
    },
    summary: {
      en: 'Sanction of 15 days earned leave (Ex-Bangladesh) to visit the Kingdom of Saudi Arabia for performing Holy Umrah under standard government travel conditions with zero financial involvement of the Government of Bangladesh.',
      bn: 'বাংলাদেশ সরকারের কোনো আর্থিক সংশ্লেষ ব্যতিরেকে পবিত্র ওমরা পালনের উদ্দেশ্যে সৌদি আরব ভ্রমণের জন্য ১৫ দিনের বহিঃবাংলাদেশ অর্জিত ছুটি মঞ্জুর করা হলো।',
    },
  },
  {
    id: 'n-04', cat: 'notices', wing: 'agency', isoDate: '2026-12-14', isNew: false,
    memo: '38.00.0000.002.11.009.26-961', size: '620 KB',
    date: { en: '14 Dec 2026', bn: '১৪ ডিসেম্বর ২০২৬' },
    badge: { en: 'Appointment', bn: 'নিয়োগ ও পদায়ন' },
    signatory: { en: 'Deputy Secretary (Admin-2)', bn: 'উপসচিব (প্রশাসন-২)' },
    title: {
      en: 'Appointment and posting order for PTI Instructor positions under the Directorate of Primary Education (DPE).',
      bn: 'প্রাথমিক শিক্ষা অধিদপ্তরের পিটিআই ইন্সট্রাক্টর পদে নিয়োগপূর্বক পদায়ন সংক্রান্ত প্রজ্ঞাপন।',
    },
    summary: {
      en: 'Notification of appointment and station posting for newly recommended Primary Teachers Training Institute (PTI) Instructors across 18 districts following Bangladesh Public Service Commission recommendation.',
      bn: 'বাংলাদেশ সরকারি কর্ম কমিশনের সুপারিশক্রমে ১৮টি জেলার পিটিআই ইন্সট্রাক্টর পদে নবনিয়োগপ্রাপ্ত কর্মকর্তাদের পদায়ন আদেশ জারি করা হলো।',
    },
  },
  {
    id: 'n-05', cat: 'notices', wing: 'agency', isoDate: '2026-12-14', isNew: false,
    memo: '38.00.0000.002.11.012.26-958', size: '490 KB',
    date: { en: '14 Dec 2026', bn: '১৪ ডিসেম্বর ২০২৬' },
    badge: { en: 'Appointment', bn: 'নিয়োগ ও পদায়ন' },
    signatory: { en: 'Deputy Secretary (Admin-2)', bn: 'উপসচিব (প্রশাসন-২)' },
    title: {
      en: 'Appointment and posting order for Assistant Director positions under the Bureau of Non-Formal Education (BNFE).',
      bn: 'উপানুষ্ঠানিক শিক্ষা ব্যুরোর সহকারী পরিচালক পদে নিয়োগপূর্বক পদায়ন সংক্রান্ত প্রজ্ঞাপন।',
    },
    summary: {
      en: 'Joining and district posting notification for newly appointed Assistant Directors under the Bureau of Non-Formal Education (BNFE) with reporting deadline of 28 December 2026.',
      bn: 'উপানুষ্ঠানিক শিক্ষা ব্যুরোর নবনিয়োগপ্রাপ্ত সহকারী পরিচালকগণের জেলাভিত্তিক পদায়ন এবং আগামী ২৮ ডিসেম্বর ২০২৬-এর মধ্যে যোগদানের নির্দেশনা।',
    },
  },
  {
    id: 'n-06', cat: 'circulars', wing: 'dev', isoDate: '2026-12-11', isNew: false,
    memo: '38.00.0000.007.18.004.26-390', size: '780 KB',
    date: { en: '11 Dec 2026', bn: '১১ ডিসেম্বর ২০২৬' },
    badge: { en: 'Policy Circular', bn: 'নীতিমালা পরিপত্র' },
    signatory: { en: 'Additional Secretary (Schools)', bn: 'অতিরিক্ত সচিব (বিদ্যালয়)' },
    title: {
      en: 'Revised operational guidelines for primary school academic supply distribution and IPEMIS inventory tracking (2027).',
      bn: '২০২৭ শিক্ষাবর্ষের প্রাথমিক বিদ্যালয়ের শিক্ষা উপকরণ বিতরণ ও আইপিইএমআইএস মজুত ব্যবস্থাপনা সংক্রান্ত সংশোধিত নির্দেশিকা।',
    },
    summary: {
      en: 'Standardized operating procedure for Head Teachers and Upazila Education Officers covering buffer stock management, damaged item replacement, and digital acknowledgment.',
      bn: 'প্রধান শিক্ষক ও উপজেলা শিক্ষা অফিসারদের জন্য শিক্ষা উপকরণের বাফার স্টক ব্যবস্থাপনা, ত্রুটিপূর্ণ উপকরণ প্রতিস্থাপন এবং ডিজিটাল প্রাপ্তিস্বীকার সংক্রান্ত সংশোধিত নীতিমালা।',
    },
  },
  {
    id: 'n-07', cat: 'orders', wing: 'dev', isoDate: '2026-12-10', isNew: false,
    memo: '38.00.0000.008.06.019.26-344', size: '415 KB',
    date: { en: '10 Dec 2026', bn: '১০ ডিসেম্বর ২০২৬' },
    badge: { en: 'Office Order', bn: 'অফিস আদেশ' },
    signatory: { en: 'Joint Secretary (Development)', bn: 'যুগ্মসচিব (উন্নয়ন)' },
    title: {
      en: 'Formation of Divisional Monitoring Committees for Primary Education Development Program (PEDP-4).',
      bn: 'প্রাথমিক শিক্ষা উন্নয়ন কর্মসূচি (পিইডিপি-৪) এর বিভাগীয় পরিবীক্ষণ কমিটি গঠন সংক্রান্ত অফিস আদেশ।',
    },
    summary: {
      en: 'Eight divisional monitoring committees constituted to inspect classroom infrastructure, wash-block readiness, and teacher training outcomes under PEDP-4.',
      bn: 'পিইডিপি-৪ এর আওতায় শ্রেণিকক্ষ অবকাঠামো, ওয়াশ-ব্লক এবং শিক্ষক প্রশিক্ষণের মান পরিদর্শনে আটটি বিভাগীয় পরিবীক্ষণ কমিটি গঠন।',
    },
  },
  {
    id: 'n-08', cat: 'circulars', wing: 'school', isoDate: '2026-12-08', isNew: false,
    memo: '38.00.0000.004.31.007.26-912', size: '355 KB',
    date: { en: '08 Dec 2026', bn: '০৮ ডিসেম্বর ২০২৬' },
    badge: { en: 'Scholarship', bn: 'বৃত্তি পরীক্ষা' },
    signatory: { en: 'Deputy Secretary (School-2)', bn: 'উপসচিব (বিদ্যালয়-২)' },
    title: {
      en: 'Notification regarding Primary Scholarship Examination result verification and upazila merit lists.',
      bn: 'প্রাথমিক বৃত্তি পরীক্ষার ফলাফল যাচাইকরণ এবং উপজেলাভিত্তিক মেধাতালিকা সংক্রান্ত পরিপত্র।',
    },
    summary: {
      en: 'Instructions for District Primary Education Officers to cross-verify Talentpool and General grade scholarship beneficiary accounts for direct mobile financial disbursement.',
      bn: 'ট্যালেন্টপুল ও সাধারণ গ্রেডে বৃত্তিপ্রাপ্ত শিক্ষার্থীদের তথ্য ও মোবাইল আর্থিক হিসাব যাচাইয়ের জন্য জেলা প্রাথমিক শিক্ষা অফিসারদের প্রতি নির্দেশনা।',
    },
  },
  {
    id: 'n-09', cat: 'orders', wing: 'admin', isoDate: '2026-12-05', isNew: false,
    memo: '38.00.0000.001.19.008.26-880', size: '440 KB',
    date: { en: '05 Dec 2026', bn: '০৫ ডিসেম্বর ২০২৬' },
    badge: { en: 'Transfer Order', bn: 'পদায়ন আদেশ' },
    signatory: { en: 'Deputy Secretary (Admin-1)', bn: 'উপসচিব (প্রশাসন-১)' },
    title: {
      en: 'Joining endorsement and posting order for Assistant Upazila Education Officers (Batch 2026).',
      bn: 'সহকারী উপজেলা শিক্ষা অফিসারদের (ব্যাচ ২০২৬) যোগদান ও পদায়ন সংক্রান্ত অফিস আদেশ।',
    },
    summary: {
      en: 'Consolidated posting schedule for 42 newly inducted Assistant Upazila Education Officers assigned across Dhaka, Chattogram, Khulna, and Sylhet divisions.',
      bn: 'ঢাকা, চট্টগ্রাম, খুলনা ও সিলেট বিভাগে ৪২ জন নবনিযুক্ত সহকারী উপজেলা শিক্ষা অফিসারের পদায়ন ও যোগদান সংক্রান্ত অফিস আদেশ।',
    },
  },
  {
    id: 'n-10', cat: 'circulars', wing: 'school', isoDate: '2026-11-29', isNew: false,
    memo: '38.00.0000.004.12.022.26-815', size: '510 KB',
    date: { en: '29 Nov 2026', bn: '২৯ নভেম্বর ২০২৬' },
    badge: { en: 'Teacher Transfer', bn: 'শিক্ষক বদলি' },
    signatory: { en: 'Joint Secretary (Schools)', bn: 'যুগ্মসচিব (বিদ্যালয়)' },
    title: {
      en: 'Online Assistant Teacher Inter-Upazila Transfer Portal window schedule — Phase IV (2026).',
      bn: 'সরকারি প্রাথমিক বিদ্যালয়ের সহকারী শিক্ষকদের অনলাইন আন্তঃউপজেলা বদলি (৪র্থ ধাপ ২০২৬) সময়সূচি।',
    },
    summary: {
      en: 'Application submission, Head Teacher verification, and automated merit scoring timelines for Phase IV of the Integrated Online Teacher Transfer System.',
      bn: 'সমন্বিত অনলাইন শিক্ষক বদলি সিস্টেমের ৪র্থ ধাপের আবেদন গ্রহণ, প্রধান শিক্ষকের যাচাইকরণ এবং স্বয়ংক্রিয় স্কোরিংয়ের সময়সূচি।',
    },
  },
  {
    id: 'n-11', cat: 'news', wing: 'admin', isoDate: '2026-11-24', isNew: false,
    memo: '38.00.0000.003.07.015.26-205', size: '690 KB',
    date: { en: '24 Nov 2026', bn: '২৪ নভেম্বর ২০২৬' },
    badge: { en: 'e-GP Tender', bn: 'ই-জিপি দরপত্র' },
    signatory: { en: 'Procurement Focal Point', bn: 'ক্রয় ফোকাল পয়েন্ট' },
    title: {
      en: 'Annual Procurement Plan (APP) 2026–27 and e-GP tender notice for classroom ICT equipment supply.',
      bn: 'বার্ষিক ক্রয় পরিকল্পনা (এপিপি) ২০২৬-২৭ এবং শ্রেণিকক্ষের আইসিটি সরঞ্জাম সরবরাহের ই-জিপি দরপত্র বিজ্ঞপ্তি।',
    },
    summary: {
      en: 'Invitation for electronic bids via the Central Procurement Technical Unit (e-GP) portal for multimedia classroom kits across 1,200 model government primary schools.',
      bn: '১,২০০টি মডেল সরকারি প্রাথমিক বিদ্যালয়ে মাল্টিমিডিয়া শ্রেণিকক্ষ সরঞ্জাম সরবরাহের লক্ষ্যে ই-জিপি পোর্টালের মাধ্যমে দরপত্র আহ্বান।',
    },
  },
  {
    id: 'n-12', cat: 'orders', wing: 'admin', isoDate: '2026-11-17', isNew: false,
    memo: '38.00.0000.001.24.003.26-742', size: '260 KB',
    date: { en: '17 Nov 2026', bn: '১৭ নভেম্বর ২০২৬' },
    badge: { en: 'Passport NOC', bn: 'পাসপোর্ট এনওসি' },
    signatory: { en: 'Senior Assistant Secretary (Admin-1)', bn: 'সিনিয়র সহকারী সচিব (প্রশাসন-১)' },
    title: {
      en: 'No Objection Certificate (NOC) for issuance and renewal of official e-Passports (November 2026 Batch).',
      bn: 'সরকারি কর্মকর্তা-কর্মচারীদের ই-পাসপোর্ট নবায়ন ও প্রাপ্তির অনাপত্তিপত্র (এনওসি — নভেম্বর ২০২৬ ব্যাচ)।',
    },
    summary: {
      en: 'Ministry clearance issued for 11 secretariat and field-level officers for e-Passport issuance and renewal verified against HR service records.',
      bn: 'মন্ত্রণালয় ও মাঠ পর্যায়ের ১১ জন কর্মকর্তা-কর্মচারীর ই-পাসপোর্ট গ্রহণ ও নবায়নের জন্য অনাপত্তিপত্র (এনওসি) জারি।',
    },
  },
  {
    id: 'n-13', cat: 'notices', wing: 'school', isoDate: '2026-11-10', isNew: false,
    memo: '38.00.0000.004.19.018.26-701', size: '330 KB',
    date: { en: '10 Nov 2026', bn: '১০ নভেম্বর ২০২৬' },
    badge: { en: 'Stipend Notice', bn: 'উপবৃত্তি বিজ্ঞপ্তি' },
    signatory: { en: 'Deputy Secretary (School-2)', bn: 'উপসচিব (বিদ্যালয়-২)' },
    title: {
      en: 'Primary Education Stipend Project (PESP) Q2 beneficiary MFS account KYC verification circular.',
      bn: 'প্রাথমিক শিক্ষা উপবৃত্তি কর্মসূচি (পিইএসপি) ২য় প্রান্তিকের মোবাইল হিসাব কেওয়াইসি যাচাই বিজ্ঞপ্তি।',
    },
    summary: {
      en: 'Head Teachers must ensure mother/guardian NID-matched mobile banking accounts are verified in the PESP portal before quarterly disbursement closes.',
      bn: 'ত্রৈমাসিক উপবৃত্তি বিতরণের পূর্বে অভিভাবকের এনআইডি-সমন্বিত মোবাইল ব্যাংকিং হিসাব পিইএসপি পোর্টালে যাচাই নিশ্চিত করার নির্দেশনা।',
    },
  },
  {
    id: 'n-14', cat: 'orders', wing: 'agency', isoDate: '2026-11-03', isNew: false,
    memo: '38.00.0000.005.08.004.26-662', size: '475 KB',
    date: { en: '03 Nov 2026', bn: '০৩ নভেম্বর ২০২৬' },
    badge: { en: 'Training Order', bn: 'প্রশিক্ষণ আদেশ' },
    signatory: { en: 'Joint Secretary (Training)', bn: 'যুগ্মসচিব (প্রশিক্ষণ)' },
    title: {
      en: 'Nomination of 60 Primary Teachers Training Institute (PTI) instructors for NAPE foundational pedagogy workshop.',
      bn: 'ন্যাপ (NAPE) পরিচালিত মৌলিক শিক্ষণবিজ্ঞান কর্মশালায় ৬০ জন পিটিআই ইন্সট্রাক্টরের মনোনয়ন আদেশ।',
    },
    summary: {
      en: 'Five-day residential pedagogy and inclusive classroom assessment training hosted at National Academy for Primary Education (NAPE), Mymensingh.',
      bn: 'ময়মনসিংহে অবস্থিত জাতীয় প্রাথমিক শিক্ষা একাডেমিতে (ন্যাপ) ৫ দিনব্যাপী অন্তর্ভুক্তিমূলক শ্রেণিকক্ষ মূল্যায়ন প্রশিক্ষণের মনোনয়ন।',
    },
  },
  {
    id: 'n-15', cat: 'circulars', wing: 'dev', isoDate: '2026-10-26', isNew: false,
    memo: '38.00.0000.009.11.006.26-590', size: '520 KB',
    date: { en: '26 Oct 2026', bn: '২৬ অক্টোবর ২০২৬' },
    badge: { en: 'GPMS / APA', bn: 'জিপিএমএস / এপিএ' },
    signatory: { en: 'Focal Point Officer (GPMS)', bn: 'ফোকাল পয়েন্ট কর্মকর্তা (জিপিএমএস)' },
    title: {
      en: 'Quarterly Governance Performance Monitoring System (GPMS) evaluation matrix for subordinate directorates.',
      bn: 'অধীনস্থ দপ্তরসমূহের ত্রৈমাসিক সরকারি কর্মসম্পাদন পরিবীক্ষণ (জিপিএমএস) মূল্যায়ন ছক।',
    },
    summary: {
      en: 'Quarterly progress reporting template and submission deadlines for DPE, BNFE, NAPE, and Shishu Kollyan Trust.',
      bn: 'ডিপিই, বিএনএফই, ন্যাপ ও শিশু কল্যাণ ট্রাস্টের ত্রৈমাসিক অগ্রগতি প্রতিবেদন দাখিলের ছক ও সময়সীমা।',
    },
  },
  {
    id: 'n-16', cat: 'notices', wing: 'admin', isoDate: '2026-10-18', isNew: false,
    memo: '38.00.0000.001.14.027.26-548', size: '295 KB',
    date: { en: '18 Oct 2026', bn: '১৮ অক্টোবর ২০২৬' },
    badge: { en: 'Gradation List', bn: 'গ্রেডেশন তালিকা' },
    signatory: { en: 'Deputy Secretary (Admin-1)', bn: 'উপসচিব (প্রশাসন-১)' },
    title: {
      en: 'Draft Integrated Gradation List for Upazila Primary Education Officers — invitation for factual corrections.',
      bn: 'উপজেলা প্রাথমিক শিক্ষা অফিসারদের খসড়া সমন্বিত গ্রেডেশন তালিকা প্রকাশ ও সংশোধনী আহ্বান।',
    },
    summary: {
      en: 'Officers listed in the provisional gradation roll may submit supporting service book evidence within 15 working days via their respective District Education Office.',
      bn: 'খসড়া গ্রেডেশন তালিকায় কোনো তথ্যগত সংশোধনী থাকলে আগামী ১৫ কর্মদিবসের মধ্যে জেলা প্রাথমিক শিক্ষা অফিসের মাধ্যমে প্রমাণকসহ আবেদন করতে হবে।',
    },
  },
  {
    id: 'n-17', cat: 'news', wing: 'dev', isoDate: '2026-10-11', isNew: false,
    memo: '38.00.0000.007.03.012.26-492', size: '610 KB',
    date: { en: '11 Oct 2026', bn: '১১ অক্টোবর ২০২৬' },
    badge: { en: 'Innovation', bn: 'ইনোভেশন' },
    signatory: { en: 'Chief Innovation Officer', bn: 'চিফ ইনোভেশন অফিসার' },
    title: {
      en: 'Call for Smart Primary School service simplification proposals under Ministry Innovation Workplan 2026–27.',
      bn: 'মন্ত্রণালয়ের ইনোভেশন কর্মপরিকল্পনা ২০২৬-২৭ এর আওতায় স্মার্ট প্রাথমিক বিদ্যালয় সেবা সহজিকরণ প্রস্তাব আহ্বান।',
    },
    summary: {
      en: 'District and upazila innovation teams are invited to submit low-cost digital service simplification pilots targeting rural parent communication and teacher leave automation.',
      bn: 'জেলা ও উপজেলা ইনোভেশন টিমগুলোকে গ্রামীণ অভিভাবক যোগাযোগ ও শিক্ষক ছুটি সহজিকরণে উদ্ভাবনী প্রস্তাব দাখিলের আহ্বান।',
    },
  },
  {
    id: 'n-18', cat: 'orders', wing: 'school', isoDate: '2026-09-29', isNew: false,
    memo: '38.00.0000.004.22.005.26-441', size: '380 KB',
    date: { en: '29 Sep 2026', bn: '২৯ সেপ্টেম্বর ২০২৬' },
    badge: { en: 'School Calendar', bn: 'ছুটির তালিকা' },
    signatory: { en: 'Deputy Secretary (School-1)', bn: 'উপসচিব (বিদ্যালয়-১)' },
    title: {
      en: 'Revised Primary School Annual Holiday & Academic Assessment Schedule for the final quarter of 2026.',
      bn: '২০২৬ শিক্ষাবর্ষের শেষ প্রান্তিকের সরকারি প্রাথমিক বিদ্যালয়ের সংশোধিত ছুটি ও মূল্যায়ন সময়সূচি।',
    },
    summary: {
      en: 'Updated terminal evaluation dates and national holiday alignment for all 65,566+ government primary schools across Bangladesh.',
      bn: 'দেশের সকল ৬৫,৫৬৬টিরও বেশি সরকারি প্রাথমিক বিদ্যালয়ের বার্ষিক মূল্যায়ন ও ছুটির হালনাগাদ সময়সূচি।',
    },
  },
  {
    id: 'n-19', cat: 'circulars', wing: 'admin', isoDate: '2026-09-14', isNew: false,
    memo: '38.00.0000.009.04.011.26-388', size: '430 KB',
    date: { en: '14 Sep 2026', bn: '১৪ সেপ্টেম্বর ২০২৬' },
    badge: { en: 'NIS Integrity', bn: 'শুদ্ধাচার কৌশল' },
    signatory: { en: 'NIS Focal Point', bn: 'শুদ্ধাচার ফোকাল পয়েন্ট' },
    title: {
      en: 'National Integrity Strategy (NIS) Annual Work-Plan 2026–27 and quarterly compliance checklist.',
      bn: 'জাতীয় শুদ্ধাচার কৌশল (এনআইএস) বার্ষিক কর্মপরিকল্পনা ২০২৬-২৭ ও ত্রৈমাসিক বাস্তবায়ন নির্দেশিকা।',
    },
    summary: {
      en: 'Mandatory ethical governance milestones, public hearing schedules, and transparent procurement verification items for all ministry wings.',
      bn: 'মন্ত্রণালয়ের সকল অনুবিভাগের জন্য নৈতিক শাসন, গণশুনানি ও স্বচ্ছ ক্রয় ব্যবস্থাপনার ত্রৈমাসিক কর্মপরিকল্পনা।',
    },
  },
  {
    id: 'n-20', cat: 'notices', wing: 'agency', isoDate: '2026-08-27', isNew: false,
    memo: '38.00.0000.005.17.009.26-319', size: '560 KB',
    date: { en: '27 Aug 2026', bn: '২৭ আগস্ট ২০২৬' },
    badge: { en: 'Recruitment', bn: 'নিয়োগ বিজ্ঞপ্তি' },
    signatory: { en: 'Director (Admin), DPE', bn: 'পরিচালক (প্রশাসন), ডিপিই' },
    title: {
      en: 'Viva-voce schedule and district document verification notice for Assistant Teacher recruitment candidates.',
      bn: 'সহকারী শিক্ষক নিয়োগ প্রার্থীদের মৌখিক পরীক্ষা ও জেলাভিত্তিক কাগজপত্র যাচাইকরণ বিজ্ঞপ্তি।',
    },
    summary: {
      en: 'Shortlisted candidates must bring original academic certificates, NID, and domicile verification slips to their respective District Primary Education Office.',
      bn: 'লিখিত পরীক্ষায় উত্তীর্ণ প্রার্থীদের মূল সনদ, এনআইডি ও নাগরিকত্ব সনদসহ সংশ্লিষ্ট জেলা প্রাথমিক শিক্ষা অফিসে উপস্থিত হওয়ার নির্দেশনা।',
    },
  },
  {
    id: 'n-21', cat: 'orders', wing: 'dev', isoDate: '2026-07-19', isNew: false,
    memo: '38.00.0000.008.12.002.26-264', size: '490 KB',
    date: { en: '19 Jul 2026', bn: '১৯ জুলাই ২০২৬' },
    badge: { en: 'Disaster Safety', bn: 'দুর্যোগ নিরাপত্তা' },
    signatory: { en: 'Joint Secretary (Schools)', bn: 'যুগ্মসচিব (বিদ্যালয়)' },
    title: {
      en: 'Monsoon flood contingency protocol and temporary learning continuity guidelines for haor & char districts.',
      bn: 'হাওর ও চরাঞ্চলের জেলাসমূহে বর্ষাকালীন বন্যা মোকাবিলা ও পাঠদান অব্যাহত রাখার নির্দেশিকা।',
    },
    summary: {
      en: 'Authorization for District Primary Education Officers to activate flood-shelter coordination and flexible learning hours during severe monsoon inundation.',
      bn: 'বন্যাকবলিত এলাকায় বিদ্যালয় আশ্রয়কেন্দ্র সমন্বয় এবং নিরাপদ বিকল্প সময়ে পাঠদান পরিচালনার জন্য জেলা শিক্ষা অফিসারদের ক্ষমতা অর্পণ।',
    },
  },
  {
    id: 'n-22', cat: 'circulars', wing: 'admin', isoDate: '2026-06-15', isNew: false,
    memo: '38.00.0000.009.16.005.26-198', size: '410 KB',
    date: { en: '15 Jun 2026', bn: '১৫ জুন ২০২৬' },
    badge: { en: 'RTI & GRS', bn: 'তথ্য অধিকার ও জিআরএস' },
    signatory: { en: 'Appellate Authority (RTI)', bn: 'আপিল কর্মকর্তা (তথ্য অধিকার)' },
    title: {
      en: 'Updated list of Designated Information Officers (RTI) and Grievance Redress Officers (GRS) across 64 districts.',
      bn: 'দেশের ৬৪ জেলার হালনাগাদকৃত তথ্য প্রদানকারী (RTI) ও অভিযোগ নিষ্পত্তি (GRS) কর্মকর্তাদের তালিকা।',
    },
    summary: {
      en: 'Contact directory and statutory 20-working-day response timelines for citizen RTI applications and online GRS complaints.',
      bn: 'নাগরিকদের তথ্য অধিকার আবেদন ও অনলাইন অভিযোগ নিষ্পত্তির জন্য ৬৪ জেলার দায়িত্বপ্রাপ্ত কর্মকর্তাদের তালিকা ও সময়সীমা।',
    },
  },
  {
    id: 'n-23', cat: 'circulars', wing: 'dev', isoDate: '2025-12-19', isNew: false,
    memo: '38.00.0000.009.16.002.25-601', size: '840 KB',
    date: { en: '19 Dec 2025', bn: '১৯ ডিসেম্বর ২০২৫' },
    badge: { en: 'Citizen Charter', bn: 'সিটিজেন চার্টার' },
    signatory: { en: 'Focal Point Officer (APA & NIS)', bn: 'ফোকাল পয়েন্ট কর্মকর্তা (এপিএ ও শুদ্ধাচার)' },
    title: {
      en: 'Updated Ministry Citizen Charter, Grievance Redress (GRS) focal officers, and RTI disclosure schedule.',
      bn: 'হালনাগাদকৃত মন্ত্রণালয়ের সিটিজেন চার্টার, অভিযোগ প্রতিকার (GRS) কর্মকর্তা এবং তথ্য অধিকার প্রকাশনা সূচি।',
    },
    summary: {
      en: 'Revised citizen service delivery standards specifying maximum processing days, required documents, and appellate officer contacts for all public services.',
      bn: 'সকল নাগরিক সেবার সর্বোচ্চ নিষ্পত্তিকাল, প্রয়োজনীয় কাগজপত্র এবং আপিল কর্মকর্তাদের যোগাযোগের তথ্যসহ সংশোধিত সিটিজেন চার্টার।',
    },
  },
  {
    id: 'n-24', cat: 'notices', wing: 'agency', isoDate: '2025-11-04', isNew: false,
    memo: '38.00.0000.005.14.011.25-518', size: '395 KB',
    date: { en: '04 Nov 2025', bn: '০৪ নভেম্বর ২০২৫' },
    badge: { en: 'Nationalization', bn: 'জাতীয়করণ' },
    signatory: { en: 'Deputy Secretary (School-1)', bn: 'উপসচিব (বিদ্যালয়-১)' },
    title: {
      en: 'Gazette clarification regarding service-length calculation for nationalized primary school teachers.',
      bn: 'জাতীয়করণকৃত প্রাথমিক বিদ্যালয়ের শিক্ষকদের চাকরিকাল গণনা সংক্রান্ত স্পষ্টীকরণ প্রজ্ঞাপন।',
    },
    summary: {
      en: 'Clarification issued in consultation with the Finance Division regarding time-scale and seniority fixation for teachers of newly nationalized primary schools.',
      bn: 'নব-জাতীয়করণকৃত প্রাথমিক বিদ্যালয়ের শিক্ষকদের জ্যেষ্ঠতা ও চাকরিকাল নির্ধারণ বিষয়ে অর্থ বিভাগের সম্মতিক্রমে স্পষ্টীকরণ বিজ্ঞপ্তি।',
    },
  },
];

const WINGS = {
  all: { en: 'All Branches', bn: 'সকল শাখা' },
  admin: { en: 'Administration-1', bn: 'প্রশাসন-১ শাখা' },
  school: { en: 'School-2 & Transfers', bn: 'বিদ্যালয়-২ ও বদলি' },
  dev: { en: 'Policy & PEDP-4', bn: 'নীতিমালা ও পিইডিপি-৪' },
  agency: { en: 'DPE & BNFE Coordination', bn: 'দপ্তর সমন্বয় (DPE/BNFE)' },
};

const CATS = {
  all: { en: 'All Documents', bn: 'সকল নথি' },
  notices: { en: 'Notices', bn: 'নোটিশ' },
  circulars: { en: 'Circulars', bn: 'পরিপত্র' },
  orders: { en: 'Office Orders', bn: 'অফিস আদেশ' },
  news: { en: 'News & Tenders', bn: 'সংবাদ ও দরপত্র' },
};

const N_DICT = {
  en: {
    gov_bar_short: 'Bangladesh Govt', a11y_btn: 'Accessibility',
    portal_kicker: 'Bangladesh National Portal', portal_go: 'Show', nav_home_code: 'MOPME',
    brand_title: 'Ministry of Primary & Mass Education',
    nav_about: 'About', nav_employees: 'Employees', nav_services: 'Services', nav_depts: 'Departments', nav_projects: 'Projects', nav_notices: 'Notices', menu: 'Menu',
    bc_home: 'Home', bc_notices: 'Notices & Official Circulars',
    page_title: 'Notices & Official Circulars',
    page_lead: 'Search, filter, view, and download verified government orders, transfer notifications, office orders, and official ministry circulars.',
    stat_total_lbl: 'Published Bulletins', stat_date_val: '24 Dec 2026', stat_date_lbl: 'Last Verified',
    sort_lbl: 'Sort:', sort_newest: 'Newest First', sort_oldest: 'Oldest First', sort_az: 'Title (A–Z)',
    date_range_lbl: 'Date Range:', per_page_lbl: 'Show:',
    reset_filters: 'Reset filters', ledger_title: 'Official Document Archive',
    rail_cats: 'Browse by Category', rail_cats_short: 'Category', rail_wings: 'Issuing Branches', rail_wings_short: 'Branches', rail_help: 'Document Verification & Help',
    mob_filter_btn: 'Filter', fdrawer_title: 'Filter Notices', fdrawer_sub: 'Category, branch, sort & date range',
    rail_help_desc: 'Need a certified copy or help locating an older Government Order? Contact the Ministry Information Desk or dial 333.',
    h_333: 'Govt Info', h_999: 'Emergency', rti_short: 'Info Officer',
    ft_disclaimer: 'All information published on this website is regularly updated by the respective government office. The office makes every effort to ensure that the information is accurate, correct, and reliable.',
    ft_terms: 'Terms of Use', ft_contact: 'Contact', ft_glance: 'At a Glance', ft_privacy: 'Privacy Policy',
    ft_updated: 'Site was last updated on: Thursday, December 24, 2026',
    ft_plan: 'Planning and Implementation: Cabinet Division, a2i, BCC, DOICT, BASIS',
    ft_support: 'Technical Support',
    a11y_h: 'Accessibility', a11y_sub: 'Display, vision & reading controls', a11y_size: 'Text Size', a11y_vision_lbl: 'Vision & Reading Aids',
    theme_label: 'Appearance', theme_light: 'Light', theme_dark: 'Dark', theme_light_mode: 'Light Mode', theme_dark_mode: 'Dark Mode',
    sw_mono: 'Monochrome', sw_inv: 'Invert Colors', sw_hc: 'High Contrast', sw_cur: 'Big Cursor', sw_lnk: 'Highlight Links', sw_hdg: 'Headings', sw_gd: 'Reading Guide', sw_lt: 'Lite Mode',
    a11y_speak: 'Read Aloud', a11y_reset: 'Reset', a11y_nvda: 'NVDA Reader ↗',
    search_ph: 'Search by keyword, memo number, officer, or district...',
    nav_search_ph: 'Search notices...',
    sr_nav_search: 'Search notices and circulars', sr_arch_search: 'Filter notices by keyword, memo number, or district', sr_date_from: 'Start date', sr_date_to: 'End date',
    dd_history: 'History & Background', dd_vision: 'Vision & Mission', dd_functions: 'Main Functions', dd_organogram: 'Organogram & Structure',
    dd_leadership: 'Ministry Leadership', dd_officers: 'Officers Directory', dd_work: 'Work Distribution', dd_grs: 'Info & GRS Officers',
    dd_transfer: 'Online Teacher Transfer', dd_ipemis: 'IPEMIS Management Portal', dd_scholar: 'Primary Scholarship Results', dd_charter: 'Citizen Charter',
    dd_dpe: 'Directorate of Primary Education (DPE)', dd_bnfe: 'Bureau of Non-Formal Education (BNFE)', dd_nape: 'National Academy (NAPE)', dd_skt: 'Shishu Kollyan Trust (SKT)',
  },
  bn: {
    gov_bar_short: 'বাংলাদেশ সরকার', a11y_btn: 'অ্যাক্সেসিবিলিটি',
    portal_kicker: 'বাংলাদেশ জাতীয় তথ্য বাতায়ন', portal_go: 'দেখুন', nav_home_code: 'হোম',
    brand_title: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়',
    nav_about: 'পরিচিতি', nav_employees: 'জনবল', nav_services: 'সেবাসমূহ', nav_depts: 'অধীনস্থ দপ্তর', nav_projects: 'প্রকল্প', nav_notices: 'নোটিশ', menu: 'মেনু',
    bc_home: 'হোম', bc_notices: 'নোটিশ ও প্রজ্ঞাপন',
    page_title: 'নোটিশ, প্রজ্ঞাপন ও অফিস আদেশ',
    page_lead: 'মন্ত্রণালয়ের সকল সরকারি আদেশ, বদলি বিজ্ঞপ্তি, অফিস আদেশ ও পরিপত্র অনুসন্ধান, প্রিভিউ এবং পিডিএফ ডাউনলোড করুন।',
    stat_total_lbl: 'প্রকাশিত নথি', stat_date_val: '২৪ ডিসেম্বর ২০২৬', stat_date_lbl: 'সর্বশেষ যাচাই',
    sort_lbl: 'সাজান:', sort_newest: 'সর্বশেষ প্রথম', sort_oldest: 'পুরাতন প্রথম', sort_az: 'শিরোনাম (A–Z)',
    date_range_lbl: 'তারিখ সীমা:', per_page_lbl: 'প্রতি পাতায়:',
    reset_filters: 'ফিল্টার মুছুন', ledger_title: 'দাপ্তরিক নথিপত্রের তালিকা',
    rail_cats: 'বিভাগ অনুযায়ী দেখুন', rail_cats_short: 'বিভাগ', rail_wings: 'ইস্যুকারী শাখাসমূহ', rail_wings_short: 'শাখাসমূহ', rail_help: 'নথি যাচাই ও সহায়তা',
    mob_filter_btn: 'ফিল্টার', fdrawer_title: 'নোটিশ ফিল্টার', fdrawer_sub: 'বিভাগ, শাখা, সাজানো ও তারিখ সীমা',
    rail_help_desc: 'কোনো পুরোনো সরকারি আদেশের সত্যায়িত কপি বা সহায়তার জন্য মন্ত্রণালয়ের তথ্য ডেস্কে যোগাযোগ করুন অথবা ৩৩৩ নম্বরে কল করুন।',
    h_333: 'সরকারি তথ্য', h_999: 'জরুরি সেবা', rti_short: 'তথ্য কর্মকর্তা',
    ft_disclaimer: 'এই ওয়েবসাইটে প্রকাশিত সকল তথ্য সংশ্লিষ্ট সরকারি দপ্তর কর্তৃক নিয়মিত হালনাগাদ করা হয়। তথ্যের নির্ভুলতা ও নির্ভরযোগ্যতা নিশ্চিত করতে দপ্তর সর্বাত্মক চেষ্টা করে।',
    ft_terms: 'ব্যবহারের শর্তাবলি', ft_contact: 'যোগাযোগ', ft_glance: 'একনজরে', ft_privacy: 'গোপনীয়তা নীতিমালা',
    ft_updated: 'সাইটটি শেষ হালনাগাদ করা হয়েছে: বৃহস্পতিবার, ২৪ ডিসেম্বর ২০২৬',
    ft_plan: 'পরিকল্পনা ও বাস্তবায়নে: মন্ত্রিপরিষদ বিভাগ, এটুআই, বিসিসি, ডিওআইসিটি ও বেসিস',
    ft_support: 'কারিগরি সহায়তায়',
    a11y_h: 'অ্যাক্সেসিবিলিটি', a11y_sub: 'দৃষ্টি ও পঠন সহায়ক নিয়ন্ত্রণ', a11y_size: 'অক্ষরের আকার', a11y_vision_lbl: 'দৃষ্টি ও পঠন সহায়তা',
    theme_label: 'থিম মোড', theme_light: 'লাইট', theme_dark: 'ডার্ক', theme_light_mode: 'লাইট মোড', theme_dark_mode: 'ডার্ক মোড',
    sw_mono: 'মনোক্রোম', sw_inv: 'রঙ উল্টান', sw_hc: 'উচ্চ কনট্রাস্ট', sw_cur: 'বড় কার্সার', sw_lnk: 'লিংক হাইলাইট', sw_hdg: 'শিরোনাম হাইলাইট', sw_gd: 'রিডিং গাইড', sw_lt: 'লাইট মোড',
    a11y_speak: 'পাতাটি শুনুন', a11y_reset: 'রিসেট', a11y_nvda: 'NVDA রিডার ↗',
    search_ph: 'শিরোনাম, স্মারক নম্বর, কর্মকর্তা বা জেলা লিখে খুঁজুন...',
    nav_search_ph: 'নোটিশ খুঁজুন...',
    sr_nav_search: 'নোটিশ ও পরিপত্র অনুসন্ধান করুন', sr_arch_search: 'শিরোনাম, স্মারক নম্বর বা জেলা দিয়ে ফিল্টার করুন', sr_date_from: 'শুরুর তারিখ', sr_date_to: 'শেষের তারিখ',
    dd_history: 'ইতিহাস ও পটভূমি', dd_vision: 'রূপকল্প ও অভিলক্ষ্য', dd_functions: 'প্রধান কার্যাবলি', dd_organogram: 'সাংগঠনিক কাঠামো',
    dd_leadership: 'মন্ত্রণালয়ের নেতৃত্ব', dd_officers: 'কর্মকর্তাবৃন্দের তালিকা', dd_work: 'কর্মবণ্টন', dd_grs: 'তথ্য ও জিআরএস কর্মকর্তা',
    dd_transfer: 'অনলাইন শিক্ষক বদলি', dd_ipemis: 'আইপিইএমআইএস পোর্টাল', dd_scholar: 'প্রাথমিক বৃত্তির ফলাফল', dd_charter: 'সিটিজেন চার্টার',
    dd_dpe: 'প্রাথমিক শিক্ষা অধিদপ্তর (DPE)', dd_bnfe: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো (BNFE)', dd_nape: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (NAPE)', dd_skt: 'শিশু কল্যাণ ট্রাস্ট (SKT)',
  },
};

let lang = 'bn';
try {
  const savedLang = localStorage.getItem('mopme_lang_v1');
  if (savedLang === 'bn' || savedLang === 'en') lang = savedLang;
} catch {}

let selectedCats = new Set();
let selectedWings = new Set();
let sortBy = 'newest';
let dateFrom = '';
let dateTo = '';
let searchQ = '';
let currentPage = 1;
let pageSize = 10;
let scale = 1;

const toBnNum = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[Number(d)]);
const fmtNum = n => (lang === 'bn' ? toBnNum(n) : String(n));

// Generate a real, standards-compliant A4 PDF-1.4 Blob (supports both EN & বাংলা cleanly via high-DPI canvas JPEG stream)
function wrapCanvasText(ctx, text, maxW) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function renderOfficialNoticeCanvas(record) {
  const W = 1240, H = 1754; // A4 @ 150 DPI
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Crisp official paper background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  // Outer institutional double border
  ctx.strokeStyle = '#028533';
  ctx.lineWidth = 5;
  ctx.strokeRect(48, 48, W - 96, H - 96);
  ctx.strokeStyle = '#D4EEDD';
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 60, W - 120, H - 120);

  // Top emerald official header band
  ctx.fillStyle = '#0A3622';
  ctx.fillRect(62, 62, W - 124, 178);

  // National emblem circle motif
  ctx.beginPath();
  ctx.arc(W / 2, 118, 28, 0, Math.PI * 2);
  ctx.fillStyle = '#028533';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(W / 2, 118, 12, 0, Math.PI * 2);
  ctx.fillStyle = '#DA291C';
  ctx.fill();

  const fontFam = lang === 'bn' ? '"Noto Sans Bengali", sans-serif' : '"Lexend", "Source Sans 3", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#D4EEDD';
  ctx.font = `600 22px ${fontFam}`;
  ctx.fillText(
    lang === 'bn' ? 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার' : "Government of the People's Republic of Bangladesh",
    W / 2, 178
  );
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 32px ${fontFam}`;
  ctx.fillText(
    lang === 'bn' ? 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়' : 'Ministry of Primary and Mass Education',
    W / 2, 218
  );

  // Secretariat subtitle
  ctx.fillStyle = '#4A5B50';
  ctx.font = `500 20px ${fontFam}`;
  ctx.fillText(
    lang === 'bn' ? 'বাংলাদেশ সচিবালয়, ঢাকা-১০০০ • www.mopme.gov.bd' : 'Bangladesh Secretariat, Dhaka-1000  •  www.mopme.gov.bd',
    W / 2, 282
  );

  // Hairline divider
  ctx.strokeStyle = '#E4DFD3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(96, 308);
  ctx.lineTo(W - 96, 308);
  ctx.stroke();

  // Memo No (left) & Date (right)
  ctx.textAlign = 'left';
  ctx.fillStyle = '#162019';
  ctx.font = `600 21px "IBM Plex Mono", monospace`;
  ctx.fillText(`${lang === 'bn' ? 'স্মারক নং:' : 'Memo No:'} ${record.memo}`, 96, 356);

  ctx.textAlign = 'right';
  ctx.fillText(`${lang === 'bn' ? 'তারিখ:' : 'Date:'} ${record.date[lang]}`, W - 96, 356);

  // Category Pill Badge
  ctx.textAlign = 'center';
  const badgeText = record.badge[lang].toUpperCase();
  ctx.font = `700 20px ${fontFam}`;
  const bw = Math.max(220, ctx.measureText(badgeText).width + 64);
  ctx.fillStyle = '#E9F5ED';
  ctx.fillRect((W - bw) / 2, 396, bw, 46);
  ctx.strokeStyle = '#028533';
  ctx.lineWidth = 1.5;
  ctx.strokeRect((W - bw) / 2, 396, bw, 46);
  ctx.fillStyle = '#015821';
  ctx.fillText(badgeText, W / 2, 426);

  // Subject / Title
  ctx.textAlign = 'left';
  ctx.fillStyle = '#162019';
  ctx.font = `700 31px ${fontFam}`;
  const titleLines = wrapCanvasText(ctx, `${lang === 'bn' ? 'বিষয়: ' : 'Subject: '}${record.title[lang]}`, W - 192);
  let y = 504;
  for (const ln of titleLines) {
    ctx.fillText(ln, 96, y);
    y += 46;
  }

  // Subtle rule
  y += 16;
  ctx.strokeStyle = '#EDE9DF';
  ctx.beginPath();
  ctx.moveTo(96, y);
  ctx.lineTo(W - 96, y);
  ctx.stroke();

  // Body paragraph
  y += 54;
  ctx.fillStyle = '#243329';
  ctx.font = `400 25px ${fontFam}`;
  const bodyLines = wrapCanvasText(ctx, record.summary[lang], W - 192);
  for (const ln of bodyLines) {
    ctx.fillText(ln, 96, y);
    y += 42;
  }

  // Metadata summary box
  y += 44;
  ctx.fillStyle = '#FAF8F4';
  ctx.fillRect(96, y, W - 192, 184);
  ctx.strokeStyle = '#E4DFD3';
  ctx.strokeRect(96, y, W - 192, 184);
  ctx.fillStyle = '#56675D';
  ctx.font = `700 18px ${fontFam}`;
  ctx.fillText(lang === 'bn' ? 'ইস্যুকারী শাখা' : 'ISSUING BRANCH', 128, y + 46);
  ctx.fillText(lang === 'bn' ? 'স্বাক্ষরকারী কর্মকর্তা' : 'AUTHORIZED SIGNATORY', 660, y + 46);
  ctx.fillStyle = '#162019';
  ctx.font = `600 22px ${fontFam}`;
  ctx.fillText(WINGS[record.wing][lang], 128, y + 82);
  ctx.fillText(record.signatory[lang], 660, y + 82);

  ctx.fillStyle = '#56675D';
  ctx.font = `700 18px ${fontFam}`;
  ctx.fillText(lang === 'bn' ? 'নথির ধরন' : 'DOCUMENT CATEGORY', 128, y + 132);
  ctx.fillText(lang === 'bn' ? 'যাচাইকৃত ফাইল' : 'VERIFIED DOCUMENT', 660, y + 132);
  ctx.fillStyle = '#162019';
  ctx.font = `600 22px ${fontFam}`;
  ctx.fillText(CATS[record.cat][lang], 128, y + 164);
  ctx.fillText(`PDF · ${record.size} · MOPME Official`, 660, y + 164);

  // Signatory block (right aligned)
  const sigY = Math.max(y + 320, 1340);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#028533';
  ctx.font = `italic 600 24px ${fontFam}`;
  ctx.fillText(lang === 'bn' ? 'স্বাক্ষরিত / ডিজিটাল সনদপ্রাপ্ত' : 'Digitally Signed & Verified', W - 110, sigY);
  ctx.strokeStyle = '#162019';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(W - 440, sigY + 18);
  ctx.lineTo(W - 110, sigY + 18);
  ctx.stroke();
  ctx.fillStyle = '#162019';
  ctx.font = `700 22px ${fontFam}`;
  ctx.fillText(record.signatory[lang], W - 110, sigY + 52);
  ctx.fillStyle = '#4A5B50';
  ctx.font = `500 20px ${fontFam}`;
  ctx.fillText(
    lang === 'bn' ? 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়, বাংলাদেশ সচিবালয়' : 'Ministry of Primary and Mass Education, Dhaka',
    W - 110, sigY + 84
  );

  // Official footer note
  ctx.textAlign = 'center';
  ctx.fillStyle = '#56675D';
  ctx.font = `500 18px ${fontFam}`;
  ctx.fillText(
    lang === 'bn'
      ? 'এই দাপ্তরিক পিডিএফ নথিটি প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়ের পোর্টাল (mopme.gov.bd) থেকে যাচাইকৃত।'
      : 'Official digital notice generated from Ministry of Primary and Mass Education Portal (mopme.gov.bd).',
    W / 2, H - 94
  );

  return { canvas, W, H };
}

function buildOfficialPdfBlob(record) {
  const { canvas, W, H } = renderOfficialNoticeCanvas(record);

  // Encode canvas JPEG into a genuine minimal PDF 1.4 binary document
  const dataUrl = canvas.toDataURL('image/jpeg', 0.93);
  const b64 = dataUrl.split(',')[1];
  const binStr = atob(b64);
  const imgBytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) imgBytes[i] = binStr.charCodeAt(i);

  const enc = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let byteLen = 0;
  const pushStr = s => { const b = enc.encode(s); chunks.push(b); byteLen += b.length; };
  const pushBytes = b => { chunks.push(b); byteLen += b.length; };
  const startObj = () => offsets.push(byteLen);

  pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  startObj(); pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  startObj(); pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  startObj(); pushStr('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n');
  startObj();
  pushStr(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`);
  pushBytes(imgBytes);
  pushStr('\nendstream\nendobj\n');
  const contentStream = 'q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n';
  startObj(); pushStr(`5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

  const xrefStart = byteLen;
  pushStr(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
  for (let i = 1; i < offsets.length; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);
  return new Blob(chunks, { type: 'application/pdf' });
}

function openPdfInNewTab(record) {
  const blob = buildOfficialPdfBlob(record);
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank', 'noopener');
  setTimeout(() => URL.revokeObjectURL(url), 120000);
}

function downloadPdfFile(record) {
  const blob = buildOfficialPdfBlob(record);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `MOPME_${record.memo.replace(/[^a-zA-Z0-9.-]+/g, '_')}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function getFilteredAndSorted() {
  const q = searchQ.trim().toLowerCase();
  const filtered = ARCHIVE_RECORDS.filter(r => {
    if (selectedCats.size > 0 && !selectedCats.has(r.cat)) return false;
    if (selectedWings.size > 0 && !selectedWings.has(r.wing)) return false;
    if (dateFrom && r.isoDate < dateFrom) return false;
    if (dateTo && r.isoDate > dateTo) return false;
    if (q) {
      const hay = `${r.title.en} ${r.title.bn} ${r.memo} ${r.badge.en} ${r.badge.bn} ${WINGS[r.wing].en} ${WINGS[r.wing].bn}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (sortBy === 'newest') sorted.sort((a, b) => b.isoDate.localeCompare(a.isoDate));
  else if (sortBy === 'oldest') sorted.sort((a, b) => a.isoDate.localeCompare(b.isoDate));
  else if (sortBy === 'title_asc') sorted.sort((a, b) => a.title[lang].localeCompare(b.title[lang]));
  return sorted;
}

function renderArchive() {
  const list = getFilteredAndSorted();
  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  if (currentPage > totalPages) currentPage = totalPages;
  const startIdx = (currentPage - 1) * pageSize;
  const slice = list.slice(startIdx, startIdx + pageSize);

  const statTotal = document.getElementById('stat-total');
  if (statTotal) statTotal.textContent = fmtNum(ARCHIVE_RECORDS.length);

  const hasFilter = selectedCats.size > 0 || selectedWings.size > 0 || Boolean(dateFrom) || Boolean(dateTo) || Boolean(searchQ.trim()) || sortBy !== 'newest';
  const resetBtn = document.getElementById('filter-reset');
  if (resetBtn) resetBtn.hidden = !hasFilter;

  const countEl = document.getElementById('result-count');
  if (countEl) {
    countEl.textContent = lang === 'bn'
      ? `মোট ${fmtNum(list.length)}টি দাপ্তরিক নথি পাওয়া গেছে`
      : `Showing ${list.length} official record${list.length === 1 ? '' : 's'}`;
  }

  const ul = document.getElementById('archive-list');
  const viewTxt = lang === 'bn' ? 'খুলুন' : 'Open';
  const pdfTxt = lang === 'bn' ? 'পিডিএফ' : 'Download PDF';

  if (!slice.length) {
    ul.innerHTML = `
      <li class="arch-empty">
        <p>${lang === 'bn' ? 'আপনার অনুসন্ধান বা তারিখ সীমার সাথে মিলে এমন কোনো নোটিশ পাওয়া যায়নি।' : 'No official notices match your current search, filter, or date range.'}</p>
        <button type="button" class="btn btn-primary" id="empty-reset-btn" title="${lang === 'bn' ? 'সকল ফিল্টার মুছে সব নোটিশ দেখুন' : 'Reset all active filters'}">${N_DICT[lang].reset_filters}</button>
      </li>`;
    document.getElementById('empty-reset-btn')?.addEventListener('click', resetAllFilters);
  } else {
    ul.innerHTML = slice.map(r => {
      const viewHref = `notice-pdf.html?id=${encodeURIComponent(r.id)}&lang=${encodeURIComponent(lang)}`;
      const safeTitle = r.title[lang].replace(/"/g, '&quot;');
      const openTip = (lang === 'bn' ? `নতুন ট্যাবে পিডিএফ খুলুন: ${r.title[lang]}` : `Open official PDF in new tab: ${r.title[lang]}`).replace(/"/g, '&quot;');
      const dlTip = (lang === 'bn' ? `পিডিএফ ডাউনলোড করুন (${r.size}): ${r.title[lang]}` : `Download PDF (${r.size}): ${r.title[lang]}`).replace(/"/g, '&quot;');
      return `
      <li class="arch-row">
        <div class="arch-date-col">
          <span class="b-date-line mono">${r.isNew ? '<span class="new-dot" aria-hidden="true"></span>' : ''}<span>${r.date[lang]}</span></span>
        </div>
        <div>
          <a href="${viewHref}" target="_blank" rel="noopener" class="arch-title-btn" title="${openTip}">${r.title[lang]}</a>
          <div class="arch-submeta">
            <span class="arch-cat-pill ${r.isNew ? 'is-new' : ''}">${r.badge[lang]}</span>
            <span class="arch-size">PDF (${r.size})</span>
          </div>
        </div>
        <div class="b-acts">
          <a href="${viewHref}" target="_blank" rel="noopener" class="act-btn" title="${openTip}" aria-label="${openTip}">${viewTxt}</a>
          <button type="button" class="act-btn is-pdf" data-download-pdf="${r.id}" title="${dlTip}" aria-label="${dlTip}">${pdfTxt}</button>
        </div>
      </li>
    `;
    }).join('');
    if (window._archiveMounted) {
      ul.querySelectorAll('.arch-row').forEach((row, i) => {
        row.style.setProperty('--enter-x', '0px');
        row.style.setProperty('--enter-y', '10px');
        row.style.setProperty('--stagger', `${Math.min(i * 32, 220)}ms`);
        row.classList.add('tab-enter');
      });
    }
    window._archiveMounted = true;
  }

  // Render Pagination
  const pag = document.getElementById('pagination');
  if (list.length <= pageSize) {
    pag.hidden = true;
  } else {
    pag.hidden = false;
    const fromN = startIdx + 1;
    const toN = Math.min(list.length, startIdx + pageSize);
    const infoTxt = lang === 'bn'
      ? `${fmtNum(list.length)}টির মধ্যে ${fmtNum(fromN)}–${fmtNum(toN)} দেখানো হচ্ছে`
      : `Showing ${fromN}–${toN} of ${list.length}`;
    const prevLbl = lang === 'bn' ? '← পূর্ববর্তী' : '← Prev';
    const nextLbl = lang === 'bn' ? 'পরবর্তী →' : 'Next →';
    const prevTip = lang === 'bn' ? 'পূর্ববর্তী পৃষ্ঠায় যান' : 'Go to previous page';
    const nextTip = lang === 'bn' ? 'পরবর্তী পৃষ্ঠায় যান' : 'Go to next page';
    let nums = '';
    for (let p = 1; p <= totalPages; p++) {
      const pTip = lang === 'bn' ? `পৃষ্ঠা ${fmtNum(p)}-এ যান` : `Go to page ${p}`;
      nums += `<button type="button" class="pg-btn" data-pg="${p}" title="${pTip}" aria-label="${pTip}" ${p === currentPage ? 'aria-current="page"' : ''}>${fmtNum(p)}</button>`;
    }
    pag.innerHTML = `
      <span class="page-info mono">${infoTxt}</span>
      <div class="page-btns">
        <button type="button" class="pg-btn" data-pg="${currentPage - 1}" title="${prevTip}" aria-label="${prevTip}" ${currentPage <= 1 ? 'disabled' : ''}>${prevLbl}</button>
        ${nums}
        <button type="button" class="pg-btn" data-pg="${currentPage + 1}" title="${nextTip}" aria-label="${nextTip}" ${currentPage >= totalPages ? 'disabled' : ''}>${nextLbl}</button>
      </div>
    `;
    pag.querySelectorAll('[data-pg]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextP = Number(btn.dataset.pg);
        if (nextP >= 1 && nextP <= totalPages) {
          currentPage = nextP;
          renderArchive();
          document.getElementById('ledger-heading')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // Render Left Sidebar & Mobile Filter Drawer Multi-Select Browse Lists
  const buildCatList = (targetEl) => {
    if (!targetEl) return;
    targetEl.innerHTML = Object.entries(CATS).map(([k, lbl]) => {
      const cnt = k === 'all' ? ARCHIVE_RECORDS.length : ARCHIVE_RECORDS.filter(r => r.cat === k).length;
      const isActive = k === 'all' ? selectedCats.size === 0 : selectedCats.has(k);
      const tip = `${lbl[lang]} (${fmtNum(cnt)})`.replace(/"/g, '&quot;');
      return `<li><button type="button" class="rail-filter-btn ${isActive ? 'is-active' : ''}" aria-pressed="${isActive}" data-rail-cat="${k}" title="${tip}"><span class="rail-opt-left"><span class="rail-check" aria-hidden="true">${isActive ? '✓' : ''}</span><span>${lbl[lang]}</span></span><span class="rail-count mono">${fmtNum(cnt)}</span></button></li>`;
    }).join('');
    targetEl.querySelectorAll('[data-rail-cat]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.railCat;
      if (k === 'all') selectedCats.clear();
      else if (selectedCats.has(k)) selectedCats.delete(k);
      else selectedCats.add(k);
      currentPage = 1;
      renderArchive();
    }));
  };
  buildCatList(document.getElementById('rail-cat-list'));
  buildCatList(document.getElementById('fd-cat-list'));

  const buildWingList = (targetEl) => {
    if (!targetEl) return;
    targetEl.innerHTML = Object.entries(WINGS).map(([k, lbl]) => {
      const cnt = k === 'all' ? ARCHIVE_RECORDS.length : ARCHIVE_RECORDS.filter(r => r.wing === k).length;
      const isActive = k === 'all' ? selectedWings.size === 0 : selectedWings.has(k);
      const tip = `${lbl[lang]} (${fmtNum(cnt)})`.replace(/"/g, '&quot;');
      return `<li><button type="button" class="rail-filter-btn ${isActive ? 'is-active' : ''}" aria-pressed="${isActive}" data-rail-wing="${k}" title="${tip}"><span class="rail-opt-left"><span class="rail-check" aria-hidden="true">${isActive ? '✓' : ''}</span><span>${lbl[lang]}</span></span><span class="rail-count mono">${fmtNum(cnt)}</span></button></li>`;
    }).join('');
    targetEl.querySelectorAll('[data-rail-wing]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.railWing;
      if (k === 'all') selectedWings.clear();
      else if (selectedWings.has(k)) selectedWings.delete(k);
      else selectedWings.add(k);
      currentPage = 1;
      renderArchive();
    }));
  };
  buildWingList(document.getElementById('rail-wing-list'));
  buildWingList(document.getElementById('fd-wing-list'));

  // Sync mobile Filter button active count badge & drawer Apply button live count
  const activeFilterCount = selectedCats.size + selectedWings.size + (dateFrom ? 1 : 0) + (dateTo ? 1 : 0) + (sortBy !== 'newest' ? 1 : 0);
  const mfBadge = document.getElementById('mob-filter-badge');
  const mfBtn = document.getElementById('mob-filter-open');
  if (mfBadge) {
    mfBadge.hidden = activeFilterCount === 0;
    mfBadge.textContent = activeFilterCount > 0 ? fmtNum(activeFilterCount) : '';
  }
  if (mfBtn) mfBtn.classList.toggle('has-filters', activeFilterCount > 0);
  const fdApply = document.getElementById('fd-apply');
  if (fdApply) {
    fdApply.textContent = lang === 'bn'
      ? `${fmtNum(list.length)}টি নোটিশ দেখুন`
      : `Show ${list.length} Notice${list.length === 1 ? '' : 's'}`;
  }
  const fdFrom = document.getElementById('fd-date-from');
  const fdTo = document.getElementById('fd-date-to');
  if (fdFrom && fdFrom.value !== dateFrom) fdFrom.value = dateFrom;
  if (fdTo && fdTo.value !== dateTo) fdTo.value = dateTo;

  const catBadge = document.getElementById('rail-cat-badge');
  if (catBadge) {
    catBadge.hidden = selectedCats.size === 0;
    catBadge.textContent = selectedCats.size > 0 ? fmtNum(selectedCats.size) : '';
  }
  const wingBadge = document.getElementById('rail-wing-badge');
  if (wingBadge) {
    wingBadge.hidden = selectedWings.size === 0;
    wingBadge.textContent = selectedWings.size > 0 ? fmtNum(selectedWings.size) : '';
  }
}

function resetAllFilters() {
  selectedCats.clear();
  selectedWings.clear();
  sortBy = 'newest';
  dateFrom = '';
  dateTo = '';
  searchQ = '';
  currentPage = 1;
  document.getElementById('archive-search').value = '';
  document.getElementById('nav-search').value = '';
  if (window.renderArchiveDropdowns) window.renderArchiveDropdowns();
  document.getElementById('date-from').value = '';
  document.getElementById('date-to').value = '';
  renderArchive();
}

function syncNoticesTooltipsAndAlts() {
  const isBn = lang === 'bn';
  const idTips = {
    'portal-type-btn': isBn ? 'সরকারি পোর্টালের ধরন নির্বাচন করুন' : 'Select government portal category',
    'portal-office-btn': isBn ? 'মন্ত্রণালয়, অধিদপ্তর বা বিভাগ নির্বাচন করুন' : 'Select government ministry, directorate, or division',
    'portal-go-btn': isBn ? 'নির্বাচিত সরকারি পোর্টাল নতুন ট্যাবে খুলুন' : 'Open selected government portal in a new tab',
    'q-dec': isBn ? 'অক্ষরের আকার ছোট করুন' : 'Decrease text size',
    'q-rst': isBn ? 'অক্ষরের আকার স্বাভাবিক করুন (১০০%)' : 'Reset text size to default (100%)',
    'q-inc': isBn ? 'অক্ষরের আকার বড় করুন' : 'Increase text size',
    'a11y-open': isBn ? 'অ্যাক্সেসিবিলিটি ও দৃষ্টি সহায়ক কন্ট্রোল খুলুন' : 'Open accessibility display and vision controls',
    'lang-btn': isBn ? 'পোর্টালের ভাষা ইংরেজিতে পরিবর্তন করুন' : 'Switch portal language to Bangla',
    'nav-search': isBn ? 'নোটিশ ও প্রজ্ঞাপন অনুসন্ধান করুন' : 'Search notices and official circulars',
    'archive-search': isBn ? 'কীওয়ার্ড, স্মারক নম্বর, কর্মকর্তা বা জেলা দিয়ে খুঁজুন' : 'Filter notices by keyword, memo number, officer, or district',
    'sort-filter': isBn ? 'দাপ্তরিক নোটিশ সাজানোর ক্রম নির্বাচন করুন' : 'Sort official notices',
    'date-from': isBn ? 'এই তারিখ থেকে প্রকাশিত নোটিশ দেখুন' : 'Filter notices published on or after this start date',
    'date-to': isBn ? 'এই তারিখ পর্যন্ত প্রকাশিত নোটিশ দেখুন' : 'Filter notices published on or before this end date',
    'filter-reset': isBn ? 'সকল ফিল্টার মুছে ফেলুন' : 'Clear all search, category, branch, and date filters',
    'per-page-select': isBn ? 'প্রতি পৃষ্ঠায় কতটি নোটিশ দেখাবে তা নির্বাচন করুন' : 'Select how many notices to display per page',
    'a11y-fab': isBn ? 'অ্যাক্সেসিবিলিটি টুলস (খুলতে ক্লিক করুন বা বাম/ডানে টেনে নিন)' : 'Accessibility tools (click to open, drag to snap left or right)',
    'a11y-reset': isBn ? 'সকল অ্যাক্সেসিবিলিটি সেটিংস রিসেট করুন' : 'Reset all accessibility settings to default',
    'a11y-close': isBn ? 'অ্যাক্সেসিবিলিটি মেনু বন্ধ করুন' : 'Close accessibility menu',
    'a-dec': isBn ? 'অক্ষরের আকার ছোট করুন' : 'Decrease text size',
    'a-inc': isBn ? 'অক্ষরের আকার বড় করুন' : 'Increase text size',
    'a11y-speak': isBn ? 'পাতার সারসংক্ষেপ পড়ে শোনান' : 'Read page summary aloud using speech synthesis',
    'mob-open': isBn ? 'নেভিগেশন মেনু খুলুন' : 'Open navigation menu',
    'mob-close': isBn ? 'নেভিগেশন মেনু বন্ধ করুন' : 'Close navigation menu',
    'mob-open-a11y': isBn ? 'অ্যাক্সেসিবিলিটি কন্ট্রোল খুলুন' : 'Open accessibility display and vision controls',
  };
  Object.entries(idTips).forEach(([id, tip]) => {
    const node = document.getElementById(id);
    if (node) node.title = tip;
  });
  const supImg = document.querySelector('.support-badge img');
  if (supImg) {
    const txt = isBn
      ? 'কারিগরি সহায়তায়: এটুআই, মন্ত্রিপরিষদ বিভাগ, তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ এবং ইউএনডিপি'
      : 'a2i, Cabinet Division, ICT Division, and UNDP Technical Support';
    supImg.alt = txt;
    supImg.title = txt;
  }
}

function setLanguage(next, persist = true) {
  lang = next;
  if (persist) {
    try { localStorage.setItem('mopme_lang_v1', next); } catch {}
  }
  document.documentElement.lang = next;
  const d = N_DICT[next];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (d[el.dataset.i18n]) el.textContent = d[el.dataset.i18n];
  });
  document.getElementById('archive-search').placeholder = d.search_ph;
  document.getElementById('nav-search').placeholder = d.nav_search_ph;
  const lt = document.getElementById('lang-text');
  lt.textContent = next === 'en' ? 'বাংলা' : 'English';
  lt.lang = next === 'en' ? 'bn' : 'en';
  syncNoticesTooltipsAndAlts();
  if (window.renderPortalSwitcher) window.renderPortalSwitcher();
  if (window.renderArchiveDropdowns) window.renderArchiveDropdowns();
  if (window.syncThemeUI) window.syncThemeUI();
  renderArchive();
}

function initThemeController() {
  const SCHEME_KEY = 'color-scheme';
  const meta = document.querySelector('meta[name="color-scheme"]');
  const getStored = () => {
    try {
      const v = localStorage.getItem(SCHEME_KEY);
      return v === 'dark' || v === 'light' ? v : null;
    } catch { return null; }
  };
  const getEffective = () => getStored() || 'light';

  function applyTheme(effective) {
    if (meta) meta.content = effective;
    document.documentElement.dataset.theme = effective;
    syncThemeUI();
  }

  function syncThemeUI() {
    const isDark = document.documentElement.dataset.theme === 'dark';
    const d = N_DICT[lang] || N_DICT.bn;
    const toggleTip = isDark
      ? (lang === 'bn' ? 'লাইট মোডে পরিবর্তন করুন' : 'Switch to Light Mode')
      : (lang === 'bn' ? 'ডার্ক মোডে পরিবর্তন করুন' : 'Switch to Dark Mode');

    const mobSw = document.getElementById('mob-theme-switch');
    const a11ySw = document.getElementById('a11y-theme-switch');
    const topBtn = document.getElementById('theme-toggle-btn');
    const topLbl = document.getElementById('theme-btn-lbl');
    const mobState = document.getElementById('mob-theme-state');

    [mobSw, a11ySw].forEach(sw => {
      if (!sw) return;
      sw.setAttribute('aria-checked', String(isDark));
      sw.setAttribute('aria-label', toggleTip);
      sw.title = toggleTip;
    });
    if (topBtn) {
      topBtn.setAttribute('aria-pressed', String(isDark));
      topBtn.setAttribute('aria-label', toggleTip);
      topBtn.title = toggleTip;
    }
    if (topLbl) topLbl.textContent = isDark ? d.theme_light : d.theme_dark;
    if (mobState) mobState.textContent = isDark ? d.theme_dark_mode : d.theme_light_mode;
  }

  function toggleTheme() {
    const target = getEffective() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(SCHEME_KEY, target); } catch {}
    applyTheme(target);
  }

  window.syncThemeUI = syncThemeUI;
  applyTheme(getEffective());

  ['mob-theme-switch', 'a11y-theme-switch', 'theme-toggle-btn'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', toggleTheme);
  });

  window.addEventListener('storage', e => {
    if (e.key === SCHEME_KEY) applyTheme(getEffective());
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initThemeController();
  if (!document.getElementById('archive-list')) return;
  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('cat');
  if (urlCat && urlCat !== 'all' && CATS[urlCat]) selectedCats.add(urlCat);
  if (params.get('q')) {
    searchQ = params.get('q');
    document.getElementById('archive-search').value = searchQ;
    document.getElementById('nav-search').value = searchQ;
  }

  document.getElementById('archive-search').addEventListener('input', e => {
    searchQ = e.target.value;
    document.getElementById('nav-search').value = searchQ;
    currentPage = 1;
    renderArchive();
  });
  document.getElementById('nav-search').addEventListener('input', e => {
    searchQ = e.target.value;
    document.getElementById('archive-search').value = searchQ;
    currentPage = 1;
    renderArchive();
  });
  document.getElementById('nav-search-form').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('archive-search').focus();
  });
  document.getElementById('date-from').addEventListener('change', e => {
    dateFrom = e.target.value; currentPage = 1; renderArchive();
  });
  document.getElementById('date-to').addEventListener('change', e => {
    dateTo = e.target.value; currentPage = 1; renderArchive();
  });

  // Custom Themed Dropdowns for "Sort" and "Show" (per-page) matching portal dropdown theme
  const sortWrap = document.getElementById('sort-select-wrap');
  const sortBtn = document.getElementById('sort-filter');
  const sortVal = document.getElementById('sort-val');
  const sortMenu = document.getElementById('sort-menu');
  const fdSortWrap = document.getElementById('fd-sort-wrap');
  const fdSortBtn = document.getElementById('fd-sort-btn');
  const fdSortVal = document.getElementById('fd-sort-val');
  const fdSortMenu = document.getElementById('fd-sort-menu');
  const ppWrap = document.getElementById('per-page-wrap');
  const ppBtn = document.getElementById('per-page-select');
  const ppVal = document.getElementById('per-page-val');
  const ppMenu = document.getElementById('per-page-menu');

  const SORT_OPTS = [
    { value: 'newest', key: 'sort_newest' },
    { value: 'oldest', key: 'sort_oldest' },
    { value: 'title_asc', key: 'sort_az' },
  ];
  const PAGE_SIZES = [10, 20, 50];

  const closeArchiveDropdowns = () => {
    [[sortWrap, sortBtn, sortMenu], [fdSortWrap, fdSortBtn, fdSortMenu], [ppWrap, ppBtn, ppMenu]].forEach(([w, b, m]) => {
      if (!w) return;
      w.classList.remove('is-open');
      b?.setAttribute('aria-expanded', 'false');
      if (m) m.hidden = true;
    });
  };

  window.renderArchiveDropdowns = function renderArchiveDropdowns() {
    const d = N_DICT[lang];
    const cur = SORT_OPTS.find(o => o.value === sortBy) || SORT_OPTS[0];
    if (sortVal) sortVal.textContent = d[cur.key];
    if (fdSortVal) fdSortVal.textContent = d[cur.key];
    [sortMenu, fdSortMenu].forEach(menu => {
      if (!menu) return;
      menu.innerHTML = SORT_OPTS.map(o => {
        const active = o.value === sortBy;
        return `<li class="c-opt ${active ? 'is-selected' : ''}" role="option" aria-selected="${active}" data-sort-opt="${o.value}" title="${d[o.key]}"><span>${d[o.key]}</span><span class="c-opt-check" aria-hidden="true">${active ? '✓' : ''}</span></li>`;
      }).join('');
      menu.querySelectorAll('[data-sort-opt]').forEach(li => li.addEventListener('click', () => {
        sortBy = li.dataset.sortOpt;
        currentPage = 1;
        renderArchiveDropdowns();
        closeArchiveDropdowns();
        renderArchive();
      }));
    });
    if (ppVal && ppMenu) {
      ppVal.textContent = fmtNum(pageSize);
      ppMenu.innerHTML = PAGE_SIZES.map(n => {
        const active = n === pageSize;
        const lbl = lang === 'bn' ? `${fmtNum(n)}টি` : `${n}`;
        const tip = lang === 'bn' ? `প্রতি পৃষ্ঠায় ${fmtNum(n)}টি নোটিশ দেখুন` : `Show ${n} notices per page`;
        return `<li class="c-opt ${active ? 'is-selected' : ''}" role="option" aria-selected="${active}" data-pp-opt="${n}" title="${tip}"><span class="mono">${lbl}</span><span class="c-opt-check" aria-hidden="true">${active ? '✓' : ''}</span></li>`;
      }).join('');
      ppMenu.querySelectorAll('[data-pp-opt]').forEach(li => li.addEventListener('click', () => {
        pageSize = Number(li.dataset.ppOpt) || 10;
        currentPage = 1;
        renderArchiveDropdowns();
        closeArchiveDropdowns();
        renderArchive();
      }));
    }
  };

  [[sortWrap, sortBtn, sortMenu], [fdSortWrap, fdSortBtn, fdSortMenu], [ppWrap, ppBtn, ppMenu]].forEach(([w, b, m]) => {
    if (!w || !b || !m) return;
    b.addEventListener('click', e => {
      e.stopPropagation();
      const wasOpen = w.classList.contains('is-open');
      closeArchiveDropdowns();
      if (!wasOpen) {
        w.classList.add('is-open');
        b.setAttribute('aria-expanded', 'true');
        m.hidden = false;
      }
    });
    m.addEventListener('click', e => e.stopPropagation());
  });
  document.addEventListener('click', closeArchiveDropdowns);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeArchiveDropdowns(); });
  window.renderArchiveDropdowns();

  // Mobile Filter Side Drawer (all filtering options cleanly inside side drawer on mobile)
  const fDrawer = document.getElementById('mob-filter-drawer');
  const fOpenBtn = document.getElementById('mob-filter-open');
  let fCloseTimer = 0;
  const openFilterDrawer = () => {
    if (!fDrawer) return;
    clearTimeout(fCloseTimer);
    fDrawer.hidden = false;
    fOpenBtn?.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => requestAnimationFrame(() => fDrawer.classList.add('is-open')));
    document.getElementById('fdrawer-close')?.focus();
  };
  const closeFilterDrawer = () => {
    if (!fDrawer || fDrawer.hidden) return;
    closeArchiveDropdowns();
    fDrawer.classList.remove('is-open');
    fOpenBtn?.setAttribute('aria-expanded', 'false');
    clearTimeout(fCloseTimer);
    fCloseTimer = setTimeout(() => { fDrawer.hidden = true; }, 340);
    fOpenBtn?.focus();
  };
  fOpenBtn?.addEventListener('click', openFilterDrawer);
  document.getElementById('fdrawer-close')?.addEventListener('click', closeFilterDrawer);
  document.getElementById('fdrawer-scrim')?.addEventListener('click', closeFilterDrawer);
  document.getElementById('fd-apply')?.addEventListener('click', closeFilterDrawer);
  document.getElementById('fd-reset')?.addEventListener('click', () => { resetAllFilters(); });
  document.getElementById('fd-date-from')?.addEventListener('change', e => {
    dateFrom = e.target.value;
    document.getElementById('date-from').value = dateFrom;
    currentPage = 1;
    renderArchive();
  });
  document.getElementById('fd-date-to')?.addEventListener('change', e => {
    dateTo = e.target.value;
    document.getElementById('date-to').value = dateTo;
    currentPage = 1;
    renderArchive();
  });
  window.addEventListener('keydown', e => { if (e.key === 'Escape' && fDrawer && !fDrawer.hidden) closeFilterDrawer(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 720) closeFilterDrawer(); }, { passive: true });
  document.getElementById('filter-reset').addEventListener('click', resetAllFilters);
  document.getElementById('lang-btn').addEventListener('click', () => setLanguage(lang === 'en' ? 'bn' : 'en'));

  // Tapping View (or title) opens a NEW TAB showing ONLY the official PDF; PDF ↓ downloads it
  document.addEventListener('click', e => {
    const viewBtn = e.target.closest('[data-view-pdf]');
    if (viewBtn) {
      const rec = ARCHIVE_RECORDS.find(r => r.id === viewBtn.dataset.viewPdf);
      if (rec) openPdfInNewTab(rec);
      return;
    }
    const dlBtn = e.target.closest('[data-download-pdf]');
    if (dlBtn) {
      const rec = ARCHIVE_RECORDS.find(r => r.id === dlBtn.dataset.downloadPdf);
      if (rec) downloadPdfFile(rec);
    }
  });

  // Portal Switcher in Top Ribbon
  const PORTAL_OFFICES = {
    ministry: {
      label: { en: 'Ministry', bn: 'মন্ত্রণালয়' },
      items: [
        { label: { en: 'Primary & Mass Ed.', bn: 'প্রাথমিক ও গণশিক্ষা' }, url: 'https://mopme.gov.bd/' },
        { label: { en: 'Ministry of Education', bn: 'শিক্ষা মন্ত্রণালয়' }, url: 'https://shed.gov.bd/' },
        { label: { en: 'Ministry of Finance', bn: 'অর্থ মন্ত্রণালয়' }, url: 'https://mof.gov.bd/' },
        { label: { en: 'Cabinet Division', bn: 'মন্ত্রিপরিষদ বিভাগ' }, url: 'https://cabinet.gov.bd/' },
      ],
    },
    directorate: {
      label: { en: 'Directorate', bn: 'অধিদপ্তর' },
      items: [
        { label: { en: 'Primary Education (DPE)', bn: 'প্রাথমিক শিক্ষা (DPE)' }, url: 'https://dpe.gov.bd/' },
        { label: { en: 'Non-Formal Ed. (BNFE)', bn: 'উপানুষ্ঠানিক শিক্ষা (BNFE)' }, url: 'https://bnfe.gov.bd/' },
        { label: { en: 'National Academy (NAPE)', bn: 'ন্যাপ (NAPE)' }, url: 'https://nape.gov.bd/' },
        { label: { en: 'NCTB Textbooks', bn: 'এনসিটিবি (NCTB)' }, url: 'https://nctb.gov.bd/' },
      ],
    },
    division: {
      label: { en: 'Division', bn: 'বিভাগ' },
      items: [
        { label: { en: 'Dhaka Division', bn: 'ঢাকা বিভাগ' }, url: 'https://dhakadiv.gov.bd/' },
        { label: { en: 'Chattogram Division', bn: 'চট্টগ্রাম বিভাগ' }, url: 'https://chittagongdiv.gov.bd/' },
        { label: { en: 'Rajshahi Division', bn: 'রাজশাহী বিভাগ' }, url: 'https://rajshahidiv.gov.bd/' },
        { label: { en: 'Sylhet Division', bn: 'সিলেট বিভাগ' }, url: 'https://sylhetdiv.gov.bd/' },
      ],
    },
  };
  let pType = 'ministry';
  let pOfficeIdx = 0;
  const tWrap = document.querySelector('[data-select="type"]');
  const oWrap = document.querySelector('[data-select="office"]');
  const tBtn = document.getElementById('portal-type-btn');
  const oBtn = document.getElementById('portal-office-btn');
  const tVal = document.getElementById('portal-type-val');
  const oVal = document.getElementById('portal-office-val');
  const tMenu = document.getElementById('portal-type-menu');
  const oMenu = document.getElementById('portal-office-menu');
  const goBtn = document.getElementById('portal-go-btn');

  const mtWrap = document.querySelector('[data-mob-select="type"]');
  const moWrap = document.querySelector('[data-mob-select="office"]');
  const mtBtn = document.getElementById('mob-portal-type-btn');
  const moBtn = document.getElementById('mob-portal-office-btn');
  const mtVal = document.getElementById('mob-portal-type-val');
  const moVal = document.getElementById('mob-portal-office-val');
  const mtMenu = document.getElementById('mob-portal-type-menu');
  const moMenu = document.getElementById('mob-portal-office-menu');
  const mGoBtn = document.getElementById('mob-portal-go');

  function closePortalMenus() {
    [tWrap, oWrap, mtWrap, moWrap].forEach(w => {
      if (!w) return;
      w.classList.remove('is-open');
      w.querySelector('.c-select-btn')?.setAttribute('aria-expanded', 'false');
      const m = w.querySelector('.c-select-menu');
      if (m) m.hidden = true;
    });
  }
  window.renderPortalSwitcher = function renderPortalSwitcher() {
    const typeLbl = PORTAL_OFFICES[pType].label[lang];
    const offices = PORTAL_OFFICES[pType].items;
    if (pOfficeIdx >= offices.length) pOfficeIdx = 0;
    const officeLbl = offices[pOfficeIdx].label[lang];

    if (tVal) tVal.textContent = typeLbl;
    if (oVal) oVal.textContent = officeLbl;
    if (mtVal) mtVal.textContent = typeLbl;
    if (moVal) moVal.textContent = officeLbl;

    [[tMenu, false], [mtMenu, true]].forEach(([menu, useCheck]) => {
      if (!menu) return;
      menu.innerHTML = Object.entries(PORTAL_OFFICES).map(([k, v]) => `<li class="c-opt ${k === pType ? 'is-selected' : ''}" role="option" aria-selected="${k === pType}" data-pt="${k}" title="${v.label[lang]}"><span>${v.label[lang]}</span>${useCheck ? `<span class="c-opt-check" aria-hidden="true">${k === pType ? '✓' : ''}</span>` : '<span class="dd-arr" aria-hidden="true">→</span>'}</li>`).join('');
      menu.querySelectorAll('[data-pt]').forEach(li => li.addEventListener('click', e => { e.stopPropagation(); pType = li.dataset.pt; pOfficeIdx = 0; renderPortalSwitcher(); closePortalMenus(); }));
    });
    [[oMenu, false], [moMenu, true]].forEach(([menu, useCheck]) => {
      if (!menu) return;
      menu.innerHTML = offices.map((it, i) => `<li class="c-opt ${i === pOfficeIdx ? 'is-selected' : ''}" role="option" aria-selected="${i === pOfficeIdx}" data-po="${i}" title="${it.label[lang]}"><span>${it.label[lang]}</span>${useCheck ? `<span class="c-opt-check" aria-hidden="true">${i === pOfficeIdx ? '✓' : ''}</span>` : '<span class="dd-arr" aria-hidden="true">→</span>'}</li>`).join('');
      menu.querySelectorAll('[data-po]').forEach(li => li.addEventListener('click', e => { e.stopPropagation(); pOfficeIdx = Number(li.dataset.po); renderPortalSwitcher(); closePortalMenus(); }));
    });
  };
  const togglePortalSel = (w, b, m) => { const was = w.classList.contains('is-open'); closePortalMenus(); if (!was) { w.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); m.hidden = false; } };
  const openSelectedPortal = () => { const target = PORTAL_OFFICES[pType].items[pOfficeIdx]; if (target?.url) window.open(target.url, '_blank', 'noopener'); };
  [[tWrap, tBtn, tMenu], [oWrap, oBtn, oMenu], [mtWrap, mtBtn, mtMenu], [moWrap, moBtn, moMenu]].forEach(([w, b, m]) => {
    if (!w || !b || !m) return;
    b.addEventListener('click', e => { e.stopPropagation(); togglePortalSel(w, b, m); });
  });
  document.addEventListener('click', closePortalMenus);
  goBtn?.addEventListener('click', openSelectedPortal);
  mGoBtn?.addEventListener('click', openSelectedPortal);

  // Scrolled Header Emerald Water-Drop Grab Effect
  const navbarEl = document.querySelector('.navbar');
  const subHeroEl = document.getElementById('sub-hero');
  if (navbarEl && subHeroEl) {
    const syncNav = () => navbarEl.classList.toggle('is-scrolled', subHeroEl.getBoundingClientRect().bottom <= (navbarEl.offsetHeight || 68) + 2);
    window.addEventListener('scroll', syncNav, { passive: true });
    window.addEventListener('resize', syncNav, { passive: true });
    syncNav();
  }

  // Mobile Collapsible Filter Dropdowns (Browse by Category & Issuing Branches side-by-side)
  const filterCards = Array.from(document.querySelectorAll('.rail-filter-card'));
  const closeFilterDropdowns = () => {
    filterCards.forEach(card => {
      card.classList.remove('is-open');
      card.querySelector('.rail-dd-toggle')?.setAttribute('aria-expanded', 'false');
    });
  };
  filterCards.forEach(card => {
    const toggle = card.querySelector('.rail-dd-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', e => {
      if (window.innerWidth > 720) return;
      e.stopPropagation();
      const willOpen = !card.classList.contains('is-open');
      closeFilterDropdowns();
      if (willOpen) {
        card.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });
    card.querySelector('.rail-dd-panel')?.addEventListener('click', e => e.stopPropagation());
  });
  document.addEventListener('click', closeFilterDropdowns);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeFilterDropdowns(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 720) closeFilterDropdowns(); }, { passive: true });

  // Animated Mobile Drawer + Animated Accordion Dropdowns
  const mDrawer = document.getElementById('mob-drawer');
  const mOpen = document.getElementById('mob-open');
  let mCloseTimer = 0;
  const openMob = () => {
    clearTimeout(mCloseTimer);
    mDrawer.hidden = false;
    mOpen.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => requestAnimationFrame(() => mDrawer.classList.add('is-open')));
    document.getElementById('mob-close')?.focus();
  };
  const closeMob = () => {
    mDrawer.classList.remove('is-open');
    mOpen.setAttribute('aria-expanded', 'false');
    clearTimeout(mCloseTimer);
    mCloseTimer = setTimeout(() => { mDrawer.hidden = true; }, 340);
    mOpen.focus();
  };
  mOpen.addEventListener('click', openMob);
  document.getElementById('mob-close').addEventListener('click', closeMob);
  document.getElementById('mob-scrim').addEventListener('click', closeMob);
  mDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMob));
  mDrawer.querySelectorAll('.mob-acc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const acc = btn.closest('.mob-acc');
      const willOpen = !acc.classList.contains('is-open');
      mDrawer.querySelectorAll('.mob-acc.is-open').forEach(other => {
        if (other !== acc) {
          other.classList.remove('is-open');
          other.querySelector('.mob-acc-btn')?.setAttribute('aria-expanded', 'false');
        }
      });
      acc.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // Draggable Magnetic Accessibility FAB + Popover
  const aPop = document.getElementById('a11y-pop');
  const aFab = document.getElementById('a11y-fab');
  const aFabCount = document.getElementById('a11y-fab-count');
  const aOpen = document.getElementById('a11y-open');
  const aClose = document.getElementById('a11y-close');
  const aCount = document.getElementById('a11y-count');
  const aStatus = document.getElementById('a11y-status');
  const scaleOut = document.getElementById('scale-readout');
  const ruler = document.getElementById('reading-ruler');
  const sws = Array.from(document.querySelectorAll('.sw'));
  const CLS = { monochrome: 'a11y-monochrome', invert: 'a11y-invert', 'high-contrast': 'high-contrast', 'big-cursor': 'a11y-big-cursor', 'highlight-links': 'a11y-highlight-links', 'highlight-headings': 'a11y-highlight-headings', 'lite-mode': 'a11y-lite-mode' };

  function syncBadge() {
    const n = sws.filter(s => s.checked).length + (Math.abs(scale - 1) > 0.01 ? 1 : 0);
    aCount.textContent = String(n); aCount.hidden = n === 0;
    if (aFabCount) { aFabCount.textContent = String(n); aFabCount.hidden = n === 0; }
  }
  function setScale(v) {
    scale = Math.max(0.85, Math.min(1.35, +v.toFixed(2)));
    document.documentElement.style.setProperty('--font-scale', scale);
    scaleOut.textContent = `${Math.round(scale * 100)}%`;
    syncBadge();
  }
  function applyOpt(opt, on) {
    if (opt === 'reading-guide') ruler.hidden = !on;
    else if (CLS[opt]) document.documentElement.classList.toggle(CLS[opt], on);
    syncBadge();
  }
  sws.forEach(sw => sw.addEventListener('change', () => { applyOpt(sw.dataset.opt, sw.checked); aStatus.textContent = `${sw.dataset.opt} ${sw.checked ? 'on' : 'off'}`; }));
  window.addEventListener('pointermove', e => { if (!ruler.hidden) ruler.style.top = `${e.clientY}px`; });

  const getVW = () => document.documentElement.clientWidth || window.innerWidth;
  const getVH = () => document.documentElement.clientHeight || window.innerHeight;
  const isMobFab = () => getVW() <= 680;
  const getFabSize = () => (isMobFab() ? 42 : 52);
  const EDGE_GAP = 14, FAB_KEY = 'mopme_a11y_fab_pos_v1';
  let fabSide = 'right', fabTop = isMobFab() ? getVH() - 64 : Math.round(getVH() * 0.56);
  try {
    const saved = JSON.parse(localStorage.getItem(FAB_KEY) || 'null');
    if (saved && (saved.side === 'left' || saved.side === 'right')) { fabSide = saved.side; fabTop = Number(saved.top) || fabTop; }
  } catch {}
  const clampTop = y => Math.max(70, Math.min(getVH() - getFabSize() - 16, y));
  const getEdgeLeft = side => {
    const sz = getFabSize();
    if (isMobFab()) {
      const hidePx = Math.round(sz * 0.3);
      return side === 'left' ? -hidePx : getVW() - sz + hidePx;
    }
    return side === 'left' ? EDGE_GAP : getVW() - sz - EDGE_GAP;
  };
  function positionPop() {
    if (aPop.hidden) return;
    const vw = getVW(), vh = getVH();
    const isMob = vw <= 680;
    const popW = isMob ? vw - 24 : Math.min(376, vw - 24);
    const popH = aPop.offsetHeight || 420;
    const left = isMob ? 12 : (fabSide === 'left' ? Math.min(vw - popW - 14, EDGE_GAP + getFabSize() + 12) : Math.max(14, vw - EDGE_GAP - getFabSize() - 12 - popW));
    const top = isMob ? Math.max(60, vh - popH - getFabSize() - 24) : Math.max(76, Math.min(vh - popH - 18, fabTop - Math.round(popH / 2) + 26));
    aPop.style.left = `${left}px`; aPop.style.top = `${top}px`;
    aPop.style.right = 'auto'; aPop.style.bottom = 'auto';
    aPop.style.transformOrigin = isMob ? 'bottom center' : (fabSide === 'left' ? 'left center' : 'right center');
  }
  function snapFab(side, top, animate = true) {
    fabSide = side; fabTop = clampTop(top);
    aFab.dataset.side = fabSide;
    aFab.classList.toggle('is-snapping', animate);
    aFab.style.left = `${getEdgeLeft(fabSide)}px`; aFab.style.top = `${fabTop}px`;
    try { localStorage.setItem(FAB_KEY, JSON.stringify({ side: fabSide, top: fabTop })); } catch {}
    if (!aPop.hidden) positionPop();
  }
  let a11yOpenedAt = 0;
  const openA11y = () => { aPop.hidden = false; a11yOpenedAt = Date.now(); aOpen.setAttribute('aria-expanded', 'true'); aFab.setAttribute('aria-expanded', 'true'); positionPop(); aClose.focus(); };
  const closeA11y = () => { aPop.hidden = true; aOpen.setAttribute('aria-expanded', 'false'); aFab.setAttribute('aria-expanded', 'false'); };
  const toggleA11y = () => (aPop.hidden ? openA11y() : closeA11y());
  const mobOpenA11y = document.getElementById('mob-open-a11y');
  const isInsideA11y = target => {
    if (!(target instanceof Node)) return false;
    return !!(aPop.contains(target) || aFab?.contains(target) || aOpen?.contains(target) || mobOpenA11y?.contains(target));
  };
  mobOpenA11y?.addEventListener('click', e => { e.stopPropagation(); closeMob(); openA11y(); });

  snapFab(fabSide, fabTop, false);
  let dragging = false, moved = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
  aFab.addEventListener('pointerdown', e => { if (e.button !== 0) return; dragging = true; moved = false; startX = e.clientX; startY = e.clientY; const r = aFab.getBoundingClientRect(); origLeft = r.left; origTop = r.top; aFab.classList.remove('is-snapping'); aFab.setPointerCapture(e.pointerId); });
  aFab.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (!moved && Math.hypot(dx, dy) > 6) { moved = true; aFab.classList.add('is-dragging'); if (!aPop.hidden) closeA11y(); }
    if (moved) { aFab.style.left = `${Math.max(8, Math.min(window.innerWidth - getFabSize() - 8, origLeft + dx))}px`; aFab.style.top = `${clampTop(origTop + dy)}px`; }
  });
  const endDrag = e => {
    if (!dragging) return;
    dragging = false; aFab.classList.remove('is-dragging');
    try { aFab.releasePointerCapture(e.pointerId); } catch {}
    if (moved) { const r = aFab.getBoundingClientRect(); snapFab(r.left + getFabSize() / 2 < window.innerWidth / 2 ? 'left' : 'right', r.top, true); }
    else toggleA11y();
  };
  aFab.addEventListener('pointerup', endDrag);
  aFab.addEventListener('pointercancel', endDrag);
  window.addEventListener('resize', () => snapFab(fabSide, fabTop, false), { passive: true });
  aOpen.addEventListener('click', e => { e.stopPropagation(); toggleA11y(); });
  aClose.addEventListener('click', closeA11y);
  let a11yTouchDown = null;
  document.addEventListener('pointerdown', e => {
    if (aPop.hidden || Date.now() - a11yOpenedAt < 80) return;
    if (isInsideA11y(e.target)) { a11yTouchDown = null; return; }
    if (e.pointerType === 'touch') a11yTouchDown = { x: e.clientX, y: e.clientY };
    else closeA11y();
  }, true);
  document.addEventListener('pointerup', e => {
    if (!a11yTouchDown) return;
    const start = a11yTouchDown;
    a11yTouchDown = null;
    if (aPop.hidden || Date.now() - a11yOpenedAt < 80) return;
    if (!isInsideA11y(e.target) && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 14) closeA11y();
  }, true);
  document.addEventListener('click', e => {
    if (aPop.hidden || Date.now() - a11yOpenedAt < 80) return;
    if (!isInsideA11y(e.target)) closeA11y();
  }, true);
  window.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!aPop.hidden) closeA11y(); if (!mDrawer.hidden) closeMob(); } });

  document.getElementById('q-inc').addEventListener('click', () => setScale(scale + 0.08));
  document.getElementById('q-dec').addEventListener('click', () => setScale(scale - 0.08));
  document.getElementById('q-rst').addEventListener('click', () => setScale(1));
  document.getElementById('a-inc').addEventListener('click', () => setScale(scale + 0.08));
  document.getElementById('a-dec').addEventListener('click', () => setScale(scale - 0.08));
  document.getElementById('a11y-reset').addEventListener('click', () => { setScale(1); sws.forEach(s => { s.checked = false; applyOpt(s.dataset.opt, false); }); if ('speechSynthesis' in window) window.speechSynthesis.cancel(); document.getElementById('a11y-speak').setAttribute('aria-pressed', 'false'); });
  document.getElementById('a11y-speak').addEventListener('click', e => {
    if (!('speechSynthesis' in window)) return;
    if (window.speechSynthesis.speaking) { window.speechSynthesis.cancel(); e.currentTarget.setAttribute('aria-pressed', 'false'); }
    else {
      const utt = new SpeechSynthesisUtterance(lang === 'bn'
        ? 'নোটিশ, প্রজ্ঞাপন ও অফিস আদেশ — প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়, বাংলাদেশ।'
        : 'Notices and Official Circulars — Ministry of Primary and Mass Education, Bangladesh.');
      utt.lang = lang === 'bn' ? 'bn-BD' : 'en-US';
      window.speechSynthesis.speak(utt);
      e.currentTarget.setAttribute('aria-pressed', 'true');
    }
  });

  // Initial language & render
  setLanguage(lang, false);
});
