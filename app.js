// MOPME website2 — Interactive civic portal logic (EN + বাংলা, Auto Lite Mode, All Accessibility Tools)

const PERSONA_SERVICES = {
  teachers: [
    { id: 'teacher-transfer', bg: '#E9F7EE', svg: '<path d="M16 3l4 4-4 4V8H5V6h11V3z" fill="#028533"/><path d="M8 21l-4-4 4-4v3h11v2H8v3z" fill="#0EA5E9"/>', title: { en: 'Online Teacher Transfer', bn: 'অনলাইন শিক্ষক বদলি' }, desc: { en: 'Apply & track transfer', bn: 'বদলির আবেদন ও অগ্রগতি' }, href: '#pathways' },
    { id: 'ipemis', bg: '#EEF2FF', svg: '<path d="M12 2L2 7l10 5 10-5-10-5z" fill="#4F46E5"/><path d="M2 12l10 5 10-5v3l-10 5-10-5v-3z" fill="#10B981"/>', title: { en: 'IPEMIS School Portal', bn: 'আইপিইএমআইএস পোর্টাল' }, desc: { en: 'School & teacher records', bn: 'বিদ্যালয় ও শিক্ষক তথ্য' }, href: '#pathways' },
    { id: 'gradation', bg: '#FFF7ED', svg: '<rect x="3" y="13" width="4.5" height="8" rx="1.2" fill="#0EA5E9"/><rect x="9.75" y="9" width="4.5" height="12" rx="1.2" fill="#F59E0B"/><rect x="16.5" y="4" width="4.5" height="17" rx="1.2" fill="#028533"/>', title: { en: 'Integrated Gradation', bn: 'সমন্বিত গ্রেডেশন তালিকা' }, desc: { en: 'Seniority & promotion list', bn: 'জ্যেষ্ঠতা ও পদোন্নতি তালিকা' }, href: '#pathways' },
    { id: 'ex-leave', bg: '#E6F7F4', svg: '<circle cx="12" cy="12" r="9.5" fill="#0D9488"/><path d="M2.5 12h19M12 2.5c2.6 2.8 4 6 4 9.5s-1.4 6.7-4 9.5c-2.6-2.8-4-6-4-9.5s1.4-6.7 4-9.5z" stroke="#CCFBF1" stroke-width="1.5" fill="none"/>', title: { en: 'Ex-Bangladesh Leave & NOC', bn: 'বহিঃবাংলাদেশ ছুটি ও এনওসি' }, desc: { en: 'Foreign travel GO & NOC', bn: 'বিদেশ ভ্রমণের জিও ও এনওসি' }, href: '#pathways' },
  ],
  students: [
    { id: 'scholarship', bg: '#FEFCE8', svg: '<path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3 6.2 20.4l1.1-6.5-4.7-4.6 6.5-.9L12 2.5z" fill="#F59E0B"/>', title: { en: 'Scholarship Results', bn: 'বৃত্তি পরীক্ষার ফলাফল' }, desc: { en: 'PECE & merit lookup', bn: 'বৃত্তির ব্যক্তিগত ফলাফল' }, href: '#pathways' },
    { id: 'stipend', bg: '#E9F7EE', svg: '<path d="M12 2L4 5.5v6.2c0 5.1 3.4 9.6 8 10.8 4.6-1.2 8-5.7 8-10.8V5.5L12 2z" fill="#028533"/><path d="M9 12l2 2 4-4" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>', title: { en: 'Stipend & School Info', bn: 'উপবৃত্তি ও বিদ্যালয় তথ্য' }, desc: { en: 'District schools & circulars', bn: 'উপবৃত্তি ও বিদ্যালয় নির্দেশনা' }, href: '#notices' },
    { id: 'citizen-charter', bg: '#E6F7F4', svg: '<circle cx="9" cy="8" r="3.5" fill="#0D9488"/><path d="M2.5 19.5c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5v1h-13v-1z" fill="#028533"/><circle cx="16.8" cy="9" r="2.7" fill="#14B8A6"/>', title: { en: 'Citizen Charter', bn: 'সিটিজেন চার্টার' }, desc: { en: 'Service timelines & rights', bn: 'সেবার সময়সীমা ও অধিকার' }, href: '#directory' },
    { id: 'grs', bg: '#F5F3FF', svg: '<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#7C3AED"/><rect x="11" y="7" width="2" height="5.5" rx="1" fill="#FFFFFF"/><circle cx="12" cy="14.8" r="1.25" fill="#FDE047"/>', title: { en: 'Parent Feedback & GRS', bn: 'মতামত ও অভিযোগ (GRS)' }, desc: { en: 'Submit online grievance', bn: 'অনলাইনে অভিযোগ দাখিল' }, href: '#directory' },
  ],
  officers: [
    { id: 'pds', bg: '#EFF6FF', svg: '<circle cx="10" cy="8" r="4" fill="#2563EB"/><path d="M3 20c0-3.5 3.1-6 7-6s7 2.5 7 6v1H3v-1z" fill="#028533"/><circle cx="18" cy="11" r="3" fill="#10B981"/>', title: { en: 'Field Officer PDS', bn: 'কর্মকর্তাদের পিডিএস' }, desc: { en: 'Upazila & district profiles', bn: 'মাঠ পর্যায়ের পিডিএস তথ্য' }, href: '#pathways' },
    { id: 'estore', bg: '#FFF7ED', svg: '<path d="M12 2L3 6.5v11L12 22l9-4.5v-11L12 2z" fill="#EA580C"/><path d="M12 11.5L3 6.5l9-4.5 9 4.5-9 5z" fill="#FDBA74"/>', title: { en: 'e-Store Management', bn: 'ই-স্টোর ব্যবস্থাপনা' }, desc: { en: 'Inventory & distribution', bn: 'সরঞ্জাম মজুত ও বিতরণ' }, href: '#pathways' },
    { id: 'rti', bg: '#EFF6FF', svg: '<circle cx="12" cy="12" r="9.5" fill="#2563EB"/><circle cx="12" cy="7.5" r="1.5" fill="#93C5FD"/><rect x="10.8" y="10.5" width="2.4" height="6.5" rx="1.2" fill="#FFFFFF"/>', title: { en: 'Right to Information (RTI)', bn: 'তথ্য অধিকার (RTI)' }, desc: { en: 'Officers & request forms', bn: 'তথ্য কর্মকর্তা ও ফরম' }, href: '#directory' },
    { id: 'gpms', bg: '#E9F7EE', svg: '<path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#028533"/><rect x="7" y="10" width="8" height="2" rx="1" fill="#FFFFFF"/><rect x="7" y="14" width="6" height="2" rx="1" fill="#86EFAC"/>', title: { en: 'GPMS & NIS Reports', bn: 'জিপিএমএস ও শুদ্ধাচার' }, desc: { en: 'APA results & work-plans', bn: 'এপিএ ফলাফল ও কর্মপরিকল্পনা' }, href: '#directory' },
  ],
};

const BULLETINS = {
  notices: [
    {
      date: { en: '22 Dec 2026', bn: '২২ ডিসেম্বর ২০২৬' },
      cat: { en: 'Joining Endorsement', bn: 'যোগদানপত্র' },
      isNew: true,
      title: {
        en: 'Joining Endorsement — Ms. Jannatul Ferdous Swarna, Statistics Officer, Ministry of Primary and Mass Education.',
        bn: 'যোগদানপত্রের পৃষ্ঠাংকন — জনাব জান্নাতুল ফেরদৌস স্বর্ণা, পরিসংখ্যান কর্মকর্তা, প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়।',
      },
    },
    {
      date: { en: '15 Dec 2026', bn: '১৫ ডিসেম্বর ২০২৬' },
      cat: { en: 'Ex-Bangladesh Leave', bn: 'বহিঃবাংলাদেশ ছুটি' },
      isNew: false,
      title: {
        en: 'Earned leave (Ex-Bangladesh) granted to Mr. Md. Akhtarul Islam, Upazila Primary Education Officer, Bhurungamari, Kurigram for Holy Umrah.',
        bn: 'জনাব মোঃ আখতারুল ইসলাম, উপজেলা প্রাথমিক শিক্ষা অফিসার, ভূরুঙ্গামারী, কুড়িগ্রাম-কে পবিত্র ওমরা পালনের জন্য বহিঃবাংলাদেশ অর্জিত ছুটি মঞ্জুর।',
      },
    },
    {
      date: { en: '14 Dec 2026', bn: '১৪ ডিসেম্বর ২০২৬' },
      cat: { en: 'Appointment', bn: 'নিয়োগ ও পদায়ন' },
      isNew: false,
      title: {
        en: 'Appointment and posting order for PTI Instructor positions under the Directorate of Primary Education (DPE).',
        bn: 'প্রাথমিক শিক্ষা অধিদপ্তরের পিটিআই ইন্সট্রাক্টর পদে নিয়োগপূর্বক পদায়ন সংক্রান্ত প্রজ্ঞাপন।',
      },
    },
    {
      date: { en: '14 Dec 2026', bn: '১৪ ডিসেম্বর ২০২৬' },
      cat: { en: 'Appointment', bn: 'নিয়োগ ও পদায়ন' },
      isNew: false,
      title: {
        en: 'Appointment and posting order for Assistant Director positions under the Bureau of Non-Formal Education (BNFE).',
        bn: 'উপানুষ্ঠানিক শিক্ষা ব্যুরোর সহকারী পরিচালক পদে নিয়োগপূর্বক পদায়ন সংক্রান্ত প্রজ্ঞাপন।',
      },
    },
  ],
  circulars: [
    {
      date: { en: '11 Dec 2026', bn: '১১ ডিসেম্বর ২০২৬' },
      cat: { en: 'Policy', bn: 'নীতিমালা' },
      isNew: false,
      title: {
        en: 'Revised operational guidelines for primary school academic supply distribution and IPEMIS inventory tracking (2027).',
        bn: '২০২৭ শিক্ষাবর্ষের প্রাথমিক বিদ্যালয়ের শিক্ষা উপকরণ বিতরণ ও আইপিইএমআইএস মজুত ব্যবস্থাপনা সংক্রান্ত সংশোধিত নির্দেশিকা।',
      },
    },
    {
      date: { en: '08 Dec 2026', bn: '০৮ ডিসেম্বর ২০২৬' },
      cat: { en: 'Scholarship', bn: 'বৃত্তি পরীক্ষা' },
      isNew: false,
      title: {
        en: 'Notification regarding Primary Scholarship Examination result verification and upazila merit lists.',
        bn: 'প্রাথমিক বৃত্তি পরীক্ষার ফলাফল যাচাইকরণ এবং উপজেলাভিত্তিক মেধাতালিকা সংক্রান্ত পরিপত্র।',
      },
    },
  ],
  orders: [
    {
      date: { en: '10 Dec 2026', bn: '১০ ডিসেম্বর ২০২৬' },
      cat: { en: 'Office Order', bn: 'অফিস আদেশ' },
      isNew: false,
      title: {
        en: 'Formation of Divisional Monitoring Committees for Primary Education Development Program (PEDP-4).',
        bn: 'প্রাথমিক শিক্ষা উন্নয়ন কর্মসূচি (পিইডিপি-৪) এর বিভাগীয় পরিবীক্ষণ কমিটি গঠন সংক্রান্ত অফিস আদেশ।',
      },
    },
    {
      date: { en: '05 Dec 2026', bn: '০৫ ডিসেম্বর ২০২৬' },
      cat: { en: 'Transfer', bn: 'পদায়ন' },
      isNew: false,
      title: {
        en: 'Joining endorsement and posting order for Assistant Upazila Education Officers (Batch 2026).',
        bn: 'সহকারী উপজেলা শিক্ষা অফিসারদের (ব্যাচ ২০২৬) যোগদান ও পদায়ন সংক্রান্ত অফিস আদেশ।',
      },
    },
  ],
  news: [
    {
      date: { en: '18 Dec 2026', bn: '১৮ ডিসেম্বর ২০২৬' },
      cat: { en: 'Highlight', bn: 'মূল সংবাদ' },
      isNew: true,
      title: {
        en: 'PEDP-4 Annual Primary School Census (APSC) 2026 national summary and IPEMIS verification guidelines published.',
        bn: 'পিইডিপি-৪ বার্ষিক প্রাথমিক বিদ্যালয় শুমারি (এপিএসসি) ২০২৬ সারসংক্ষেপ ও আইপিইএমআইএস যাচাই নির্দেশিকা প্রকাশিত।',
      },
    },
  ],
};

const DIRECTORY = [
  {
    group: 'orders', bg: '#E9F7EE',
    svg: '<path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#028533"/><path d="M14 2v5h5l-5-5z" fill="#86EFAC"/><rect x="7" y="10" width="7" height="1.8" rx="0.9" fill="#FFFFFF"/><rect x="7" y="13.5" width="9" height="1.8" rx="0.9" fill="#FFFFFF"/><circle cx="15.5" cy="17.5" r="2.3" fill="#F59E0B"/>',
    title: { en: 'GO / Circular / Notice / Order', bn: 'প্রজ্ঞাপন, পরিপত্র ও অফিস আদেশ' },
    links: [{ en: 'Government Order', bn: 'প্রজ্ঞাপন ও পরিপত্র' }, { en: 'Office Order', bn: 'অফিস আদেশ' }, { en: 'Ex-Bangladesh GO / NOC for Passport', bn: 'বিদেশ ভ্রমণের জিও ও পাসপোর্ট এনওসি' }, { en: 'Tender / Circular / Notice', bn: 'দরপত্র, নিয়োগ ও অন্যান্য বিজ্ঞপ্তি' }]
  },
  {
    group: 'orders', bg: '#EEF2FF',
    svg: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 16.5v-11z" fill="#4F46E5"/><path d="M6.5 16.5H20V20a1 1 0 0 1-1 1H6.5a2.5 2.5 0 0 1 0-5z" fill="#10B981"/><rect x="8" y="6.5" width="8" height="1.8" rx="0.9" fill="#E0E7FF"/><rect x="8" y="10" width="6" height="1.8" rx="0.9" fill="#C7D2FE"/>',
    title: { en: 'Laws, Rules, Policies & Publications', bn: 'আইন, বিধি, নীতিমালা ও প্রকাশনা' },
    links: [{ en: 'Acts & Rules', bn: 'আইন ও বিধিমালাসমূহ' }, { en: 'Policies / Guidelines / Manuals', bn: 'নীতিমালা, নির্দেশিকা ও ম্যানুয়াল' }, { en: 'Annual Report', bn: 'বার্ষিক প্রতিবেদন' }, { en: 'Other Publications', bn: 'অন্যান্য প্রকাশনা' }]
  },
  {
    group: 'orders', bg: '#F0FDF4',
    svg: '<rect x="3" y="4" width="18" height="12" rx="2.5" fill="#028533"/><rect x="5.5" y="6.5" width="13" height="7" rx="1" fill="#DCFCE7"/><path d="M9.5 9.8l1.6 1.6 3.4-3.4" stroke="#028533" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M8 19.5h8" stroke="#7C3AED" stroke-width="2.4" stroke-linecap="round"/><rect x="10.8" y="16" width="2.4" height="3.5" fill="#7C3AED"/>',
    title: { en: 'e-Service', bn: 'নাগরিক ই-সেবা' },
    links: [{ en: 'IPEMIS System', bn: 'আইপিইএমআইএস সিস্টেম' }, { en: 'Online Teachers Transfer', bn: 'অনলাইন শিক্ষক বদলি' }, { en: 'Ex-Leave Management System', bn: 'বহিঃবাংলাদেশ ছুটি ব্যবস্থাপনা' }, { en: 'Integrated Gradation Management', bn: 'সমন্বিত গ্রেডেশন ব্যবস্থাপনা' }]
  },
  {
    group: 'accountability', bg: '#E6F7F4',
    svg: '<circle cx="9" cy="8" r="3.5" fill="#0D9488"/><path d="M2.5 19.5c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5v1h-13v-1z" fill="#028533"/><circle cx="16.8" cy="9" r="2.7" fill="#14B8A6"/><path d="M15 14.3c2.8.3 5.5 2.1 5.5 5.2v1h-4.8v-1c0-2-.3-3.7-.7-5.2z" fill="#0F766E"/>',
    title: { en: 'Citizen Charter', bn: 'সিটিজেন চার্টার' },
    links: [{ en: 'Citizen Charter', bn: 'মন্ত্রণালয়ের সিটিজেন চার্টার' }, { en: 'Focal Point / Committee', bn: 'ফোকাল পয়েন্ট ও পরিবীক্ষণ কমিটি' }, { en: 'Quarterly / Annual Monitoring Report', bn: 'ত্রৈমাসিক ও বার্ষিক মূল্যায়ন প্রতিবেদন' }, { en: 'Laws / Policies / Circulars', bn: 'আইন, বিধি ও পরিপত্রসমূহ' }]
  },
  {
    group: 'accountability', bg: '#FFF7ED',
    svg: '<rect x="3" y="13" width="4.2" height="8" rx="1.2" fill="#0EA5E9"/><rect x="9.9" y="9" width="4.2" height="12" rx="1.2" fill="#F59E0B"/><rect x="16.8" y="4" width="4.2" height="17" rx="1.2" fill="#028533"/><path d="M4.5 9.5L10.5 5.5L14 7.5L19.5 2.5" stroke="#EA580C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    title: { en: 'Governance Performance Monitoring (GPMS)', bn: 'সরকারি কর্মসম্পাদন পরিবীক্ষণ (GPMS)' },
    links: [{ en: 'GPMS Guidelines / Team / Focal Point', bn: 'জিপিএমএস নির্দেশিকা ও ফোকাল পয়েন্ট' }, { en: 'GPMS & Result', bn: 'স্ব স্ব অফিসের জিপিএমএস ও ফলাফল' }, { en: 'Monitoring & Evaluation Report', bn: 'পরিবীক্ষণ ও মূল্যায়ন প্রতিবেদন' }, { en: 'GPMS Software Link', bn: 'জিপিএমএস সফটওয়্যার লিংক' }]
  },
  {
    group: 'accountability', bg: '#FEF2F2',
    svg: '<path d="M12 2L4 5.5v6.2c0 5.1 3.4 9.6 8 10.8 4.6-1.2 8-5.7 8-10.8V5.5L12 2z" fill="#028533"/><circle cx="12" cy="11.5" r="4.6" fill="#DC2626"/><path d="M9.8 11.6l1.5 1.6 3-3.2" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    title: { en: 'National Integrity Strategy (NIS)', bn: 'জাতীয় শুদ্ধাচার কৌশল (NIS)' },
    links: [{ en: 'NIS Annual Work-plan', bn: 'শুদ্ধাচার কৌশল কর্মপরিকল্পনা' }, { en: 'Quarterly Progress', bn: 'ত্রৈমাসিক বাস্তবায়ন অগ্রগতি' }, { en: 'GO / Policy / Circular / Minutes', bn: 'প্রজ্ঞাপন, নীতিমালা ও কার্যবিবরণী' }, { en: 'NIS Focal Point', bn: 'শুদ্ধাচার ফোকাল পয়েন্ট ও কমিটি' }]
  },
  {
    group: 'accountability', bg: '#F5F3FF',
    svg: '<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#7C3AED"/><rect x="11" y="7" width="2" height="5.5" rx="1" fill="#FFFFFF"/><circle cx="12" cy="14.8" r="1.25" fill="#FDE047"/>',
    title: { en: 'Grievance Redress System (GRS)', bn: 'অভিযোগ প্রতিকার ব্যবস্থাপনা (GRS)' },
    links: [{ en: 'GRS Officers', bn: 'অভিযোগ নিষ্পত্তি ও আপিল কর্মকর্তা' }, { en: 'Monthly / Quarterly / Annual Report', bn: 'মাসিক ও বার্ষিক পরিবীক্ষণ প্রতিবেদন' }, { en: 'Grievance Submission', bn: 'অনলাইনে অভিযোগ দাখিল' }, { en: 'Laws / Rules / Policies / Guidelines', bn: 'অভিযোগ প্রতিকার বিধি ও নির্দেশিকা' }]
  },
  {
    group: 'accountability', bg: '#EFF6FF',
    svg: '<circle cx="12" cy="12" r="9.5" fill="#2563EB"/><circle cx="12" cy="7.5" r="1.5" fill="#93C5FD"/><rect x="10.8" y="10.5" width="2.4" height="6.5" rx="1.2" fill="#FFFFFF"/><circle cx="18.2" cy="5.8" r="2.6" fill="#10B981"/>',
    title: { en: 'Right to Information (RTI)', bn: 'তথ্য অধিকার (RTI)' },
    links: [{ en: 'Responsible Officer & Appellate Authority', bn: 'তথ্য প্রদানকারী ও আপিল কর্মকর্তা' }, { en: 'Act / Rules / Guidelines', bn: 'তথ্য অধিকার আইন, বিধি ও নির্দেশিকা' }, { en: 'Proactively Disclosed Information', bn: 'স্বতঃপ্রণোদিত প্রকাশযোগ্য তথ্যসমূহ' }, { en: 'Application / Appeal / Complain Forms', bn: 'তথ্য প্রাপ্তির আবেদন ও আপিল ফরম' }]
  },
  {
    group: 'innovation', bg: '#FEFCE8',
    svg: '<path d="M12 2a7 7 0 0 0-4.4 12.4c.7.6 1.1 1.4 1.2 2.3h6.4c.1-.9.5-1.7 1.2-2.3A7 7 0 0 0 12 2z" fill="#F59E0B"/><path d="M12 5a4 4 0 0 1 3.4 2" stroke="#FEF08A" stroke-width="1.8" stroke-linecap="round" fill="none"/><rect x="9" y="17.8" width="6" height="2" rx="1" fill="#028533"/><rect x="10" y="20.5" width="4" height="1.8" rx="0.9" fill="#015821"/>',
    title: { en: 'Innovation Activity', bn: 'ইনোভেশন কার্যক্রম' },
    links: [{ en: 'Notification / Policies / Publication / Report', bn: 'প্রজ্ঞাপন, নীতিমালা ও প্রতিবেদন' }, { en: 'Innovation Team', bn: 'ইনোভেশন টিম' }, { en: 'Innovation Workplan', bn: 'ইনোভেশন কর্মপরিকল্পনা' }, { en: 'Innovative Services', bn: 'উদ্ভাবনী সেবাসমূহ' }]
  },
  {
    group: 'innovation', bg: '#ECFDF5',
    svg: '<circle cx="12" cy="12" r="9.5" fill="#059669"/><path d="M7.5 12.2l3 3 6-6.2" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="18" cy="18" r="3" fill="#F59E0B"/>',
    title: { en: 'Service Simplification', bn: 'সেবা সহজিকরণ' },
    links: [{ en: 'Service Simplification Manual', bn: 'সেবা সহজিকরণ ম্যানুয়াল' }, { en: 'List of Simplified Services', bn: 'সহজিকৃত সেবার তালিকা' }]
  },
  {
    group: 'innovation', bg: '#F0FDF4',
    svg: '<circle cx="10.5" cy="13.5" r="7.2" fill="#028533"/><text x="10.5" y="16.8" text-anchor="middle" fill="#FFFFFF" font-family="Noto Sans Bengali, sans-serif" font-size="11" font-weight="700">৳</text><rect x="14" y="4" width="7" height="2.2" rx="1.1" fill="#7C3AED"/><rect x="15.5" y="7.5" width="5.5" height="2.2" rx="1.1" fill="#10B981"/>',
    title: { en: 'Budget & Tender', bn: 'বাজেট ও প্রকল্প' },
    links: [{ en: 'Budget', bn: 'বাজেট' }, { en: 'Annual Procurement Plan', bn: 'বার্ষিক ক্রয় পরিকল্পনা' }, { en: 'Other Budget Information', bn: 'অন্যান্য বাজেট তথ্য' }, { en: 'Procurement Documents', bn: 'ক্রয় সংক্রান্ত নথিপত্র' }]
  },
  {
    group: 'innovation', bg: '#FFF1F2',
    svg: '<circle cx="12" cy="12" r="9" fill="none" stroke="#E11D48" stroke-width="3.2" stroke-dasharray="10 47"/><circle cx="12" cy="12" r="9" fill="none" stroke="#028533" stroke-width="3.2" stroke-dasharray="12 45" stroke-dashoffset="-11"/><circle cx="12" cy="12" r="9" fill="none" stroke="#2563EB" stroke-width="3.2" stroke-dasharray="12 45" stroke-dashoffset="-24"/><circle cx="12" cy="12" r="9" fill="none" stroke="#F59E0B" stroke-width="3.2" stroke-dasharray="12 45" stroke-dashoffset="-37"/><circle cx="12" cy="12" r="4.5" fill="#028533"/><circle cx="12" cy="12" r="2" fill="#DC2626"/>',
    title: { en: 'SDG and Dev Plan', bn: 'এসডিজি ও উন্নয়ন কর্মপরিকল্পনা' },
    links: [{ en: 'SDGs of Ministry', bn: 'মন্ত্রণালয়ের এসডিজি' }, { en: 'SDG Focal / Alternative Focal Point', bn: 'এসডিজি ফোকাল পয়েন্ট' }, { en: 'Action Plan', bn: 'কর্মপরিকল্পনা' }, { en: 'SDG Tracker', bn: 'এসডিজি ট্র্যাকার' }]
  },
  {
    group: 'innovation', bg: '#F8FAFC',
    svg: '<rect x="3" y="3" width="8" height="8" rx="2.2" fill="#028533"/><rect x="13" y="3" width="8" height="8" rx="2.2" fill="#0EA5E9"/><rect x="3" y="13" width="8" height="8" rx="2.2" fill="#F59E0B"/><rect x="13" y="13" width="8" height="8" rx="2.2" fill="#7C3AED"/>',
    title: { en: 'Various', bn: 'বিবিধ' },
    links: [{ en: 'Nationalization', bn: 'জাতীয়করণ' }, { en: 'Recruitment', bn: 'নিয়োগ' }, { en: 'Important Books in the Library', bn: 'গ্রন্থাগারের গুরুত্বপূর্ণ বই' }, { en: 'Others', bn: 'অন্যান্য' }]
  },
];

const BOOKS = [
  { title: { en: 'Pre-Primary', bn: 'প্রাক-প্রাথমিক' }, subjects: { en: 'Primer & Activity Books', bn: 'আমার বই ও অনুশীলন খাতা' }, count: { en: '2 PDFs', bn: '২টি পিডিএফ' }, sp: '#0D9488' },
  { title: { en: 'Class 1', bn: '১ম শ্রেণি' }, subjects: { en: 'Bangla, English & Math', bn: 'বাংলা, ইংরেজি ও গণিত' }, count: { en: '3 PDFs', bn: '৩টি পিডিএফ' }, sp: '#028533' },
  { title: { en: 'Class 2', bn: '২য় শ্রেণি' }, subjects: { en: 'Bangla, English & Math', bn: 'বাংলা, ইংরেজি ও গণিত' }, count: { en: '3 PDFs', bn: '৩টি পিডিএফ' }, sp: '#2563EB' },
  { title: { en: 'Class 3', bn: '৩য় শ্রেণি' }, subjects: { en: 'Core Subjects & Science', bn: 'বাংলা, ইংরেজি, গণিত ও বিজ্ঞান' }, count: { en: '6 PDFs', bn: '৬টি পিডিএফ' }, sp: '#D97706' },
  { title: { en: 'Class 4', bn: '৪র্থ শ্রেণি' }, subjects: { en: 'Core Subjects & Science', bn: 'বাংলা, ইংরেজি, গণিত ও বিজ্ঞান' }, count: { en: '6 PDFs', bn: '৬টি পিডিএফ' }, sp: '#7C3AED' },
  { title: { en: 'Class 5', bn: '৫ম শ্রেণি' }, subjects: { en: 'All Primary Completion Books', bn: 'প্রাথমিক সমাপনীর সকল বই' }, count: { en: '6 PDFs', bn: '৬টি পিডিএফ' }, sp: '#C8102E' },
];

const BIOS = [
  { name: 'Dr. A N M Ehsanul Hoque Milon', role: { en: 'Honorable Minister', bn: 'মাননীয় মন্ত্রী' }, bio: { en: 'Leads national policy for 65,566+ government primary schools, universal literacy, and primary education modernization across Bangladesh.', bn: 'দেশের ৬৫,৫৬৬টিরও বেশি সরকারি প্রাথমিক বিদ্যালয়ের নীতি-নির্ধারণ, সর্বজনীন সাক্ষরতা ও প্রাথমিক শিক্ষার মানোন্নয়নে নেতৃত্ব দিচ্ছেন।' } },
  { name: 'Mr. Bobby Hajjaj', role: { en: 'Honorable State Minister', bn: 'মাননীয় প্রতিমন্ত্রী' }, bio: { en: 'Supports primary curriculum modernization, teacher capacity building, and inclusive digital education delivery.', bn: 'প্রাথমিক শিক্ষাক্রম আধুনিকায়ন, শিক্ষকদের দক্ষতা উন্নয়ন এবং অন্তর্ভুক্তিমূলক ডিজিটাল শিক্ষা নিশ্চিতে কাজ করছেন।' } },
  { name: 'Md. Daud Miah ndc', role: { en: 'Secretary', bn: 'সচিব' }, bio: { en: 'Oversees ministry administration, PEDP-4 implementation, and field-level primary education governance nationwide.', bn: 'মন্ত্রণালয়ের প্রশাসনিক কার্যক্রম, পিইডিপি-৪ বাস্তবায়ন এবং মাঠ পর্যায়ের প্রাথমিক শিক্ষা ব্যবস্থাপনা তদারকি করছেন।' } },
];

const DICT = {
  en: {
    gov_bar: "Government of the People's Republic of Bangladesh", gov_bar_short: 'Bangladesh Govt', a11y_btn: 'Accessibility',
    portal_kicker: 'Bangladesh National Portal', portal_go: 'Show', nav_home_code: 'MOPME',
    brand_title: 'Ministry of Primary & Mass Education', brand_domain: 'mopme.gov.bd', search_placeholder: 'Search portal...',
    nav_about: 'About', nav_employees: 'Employees', nav_services: 'Services', nav_depts: 'Departments', nav_projects: 'Projects', nav_notices: 'Notices', menu: 'Menu',
    hero_kicker: 'Ministry of',
    hero_line1: 'Primary & Mass',
    hero_line2: 'Education',
    hero_lead: 'Official portal for primary school notices, online teacher transfers, IPEMIS records, and public education services across Bangladesh.',
    hero_cta_1: 'Explore services', hero_cta_2: 'Latest notices',
    kpi_schools: 'Govt Primary Schools', kpi_teachers: 'Teachers & Officers', kpi_districts: 'Coverage Nationwide',
    live_badge: 'Live Updates', live_pause: 'Pause', live_play: 'Play',
    quick_title: 'Quick Access', quick_mode_popular: 'Most visited', quick_mode_recent: 'Your recent visits', quick_clear: 'Clear', qa_open: 'Open', qa_close: 'Close',
    p_recent: 'Recently Visited', p_teachers: 'Teachers', p_students: 'Parents & Students', p_officers: 'Officers & Citizens',
    not_title: 'Notice Board',
    tab_notices: 'Notices', tab_circulars: 'Circulars', tab_orders: 'Office Orders', tab_news: 'News',
    not_all: 'Show All Notices →', not_updated: 'Verified 24 Dec 2026',
    dir_eyebrow: 'COMPLETE PORTAL INDEX', dir_title: 'Ministry Services & Public Disclosures',
    dir_desc: 'All official categories with direct 1-click access to every subsection.',
    f_all: 'All (13)', f_orders: 'Orders & e-Services', f_account: 'Accountability', f_innov: 'Innovation, Budget & More',
    books_eyebrow: 'NCTB FREE DIGITAL LIBRARY', books_title: 'Primary Education Textbooks',
    books_sub: 'Instant free PDF access for students, parents, and teachers from Pre-Primary to Class 5.', books_cta: 'Full Library →',
    lead_title: 'Ministry Leadership', lead_desc: 'Honorable Minister, State Minister, Secretary, and Director General guiding primary and mass education nationwide.', lead_all: 'All officers →', lead_see_all: 'See All Officers →', role_minister: 'Honorable Minister', role_state: 'Honorable State Minister', role_secretary: 'Secretary', role_dg: 'Director General', details_btn: 'Details',
    gov_full_name: "Government of the People's Republic of Bangladesh", org_dpe: 'Directorate of Primary Education',
    help_title: 'Emergency Contacts', help_all: 'All (23)', help_less: 'Less',
    h_333: 'Govt Info', h_999: 'Emergency', h_102: 'Fire Service',
    ag_title: 'Subordinate Agencies & Important Links', mob_home: 'Home',
    gal_title: 'Ministry Activities & Photo Gallery',
    gal_sub: 'Recent official meetings, national observances, and primary education field initiatives.',
    ag_dpe: 'Directorate of Primary Education (DPE)',
    ag_bnfe: 'Bureau of Non-Formal Education (BNFE)',
    ag_nape: 'National Academy for Primary Education (NAPE)',
    ag_cpeimu: 'Compulsory Primary Education Unit (CPEIMU)',
    ag_skt: 'Shishu Kollyan Trust (SKT)',
    search_sr: 'Search notices, circulars, or services',
    lead_name_0: 'Dr. A N M Ehsanul Hoque Milon', lead_name_1: 'Mr. Bobby Hajjaj', lead_name_2: 'Md. Daud Miah ndc', lead_name_3: 'Md Anowarul Islam',
    dd_history: 'History & Background', dd_vision: 'Vision & Mission', dd_functions: 'Main Functions', dd_organogram: 'Organogram & Structure',
    dd_leadership: 'Ministry Leadership', dd_officers: 'Officers Directory', dd_work: 'Work Distribution', dd_grs: 'Info & GRS Officers',
    dd_transfer: 'Online Teacher Transfer', dd_ipemis: 'IPEMIS Management Portal', dd_scholar: 'Primary Scholarship Results', dd_charter: 'Citizen Charter',
    dd_dpe: 'Directorate of Primary Education (DPE)', dd_bnfe: 'Bureau of Non-Formal Education (BNFE)', dd_nape: 'National Academy (NAPE)', dd_skt: 'Shishu Kollyan Trust (SKT)',
    ft_disclaimer: 'All information published on this website is regularly updated by the respective government office. The office makes every effort to ensure that the information is accurate, correct, and reliable.',
    ft_terms: 'Terms of Use', ft_contact: 'Contact', ft_glance: 'At a Glance', ft_privacy: 'Privacy Policy',
    ft_updated: 'Site was last updated on: Thursday, December 24, 2026',
    ft_plan: 'Planning and Implementation: Cabinet Division, a2i, BCC, DOICT, BASIS',
    ft_support: 'Technical Support',
    a11y_h: 'Accessibility Tools', a11y_sub: 'Display, vision & reading controls', a11y_size: 'Text Size', a11y_vision_lbl: 'Vision & Reading Aids', a11y_dec: 'Font Decrease (A−)', a11y_inc: 'Font Increase (A+)',
    theme_label: 'Appearance', theme_light: 'Light', theme_dark: 'Dark', theme_light_mode: 'Light Mode', theme_dark_mode: 'Dark Mode',
    sw_mono: 'Monochrome', sw_inv: 'Invert Colors', sw_hc: 'High Contrast', sw_cur: 'Big Cursor', sw_lnk: 'Highlight Links', sw_hdg: 'Headings', sw_gd: 'Reading Guide', sw_lt: 'Lite Mode',
    a11y_speak: 'Read Aloud', a11y_reset: 'Reset', a11y_nvda: 'NVDA Reader ↗',
  },
  bn: {
    gov_bar: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার', gov_bar_short: 'বাংলাদেশ সরকার', a11y_btn: 'অ্যাক্সেসিবিলিটি',
    portal_kicker: 'বাংলাদেশ জাতীয় তথ্য বাতায়ন', portal_go: 'দেখুন', nav_home_code: 'হোম',
    brand_title: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়', brand_domain: 'mopme.gov.bd', search_placeholder: 'পোর্টাল অনুসন্ধান করুন...',
    nav_about: 'পরিচিতি', nav_employees: 'জনবল', nav_services: 'সেবাসমূহ', nav_depts: 'অধীনস্থ দপ্তর', nav_projects: 'প্রকল্প', nav_notices: 'নোটিশ', menu: 'মেনু',
    hero_kicker: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
    hero_line1: 'প্রাথমিক ও গণশিক্ষা',
    hero_line2: 'মন্ত্রণালয়',
    hero_lead: 'প্রাথমিক বিদ্যালয়ের নোটিশ, অনলাইন শিক্ষক বদলি, আইপিইএমআইএস এবং সরকারি প্রাথমিক শিক্ষাসেবার একক ডিজিটাল প্রবেশদ্বার।',
    hero_cta_1: 'ডিজিটাল সেবা দেখুন', hero_cta_2: 'সর্বশেষ নোটিশ',
    kpi_schools: 'সরকারি প্রাথমিক বিদ্যালয়', kpi_teachers: 'শিক্ষক ও কর্মকর্তা', kpi_districts: 'সারাদেশে কার্যক্রম',
    live_badge: 'সর্বশেষ আপডেট', live_pause: 'বিরতি', live_play: 'চালু',
    quick_title: 'দ্রুত সেবা', quick_mode_popular: 'সর্বাধিক ব্যবহৃত', quick_mode_recent: 'আপনার সম্প্রতি দেখা', quick_clear: 'মুছুন', qa_open: 'খুলুন', qa_close: 'বন্ধ',
    p_recent: 'সম্প্রতি দেখা', p_teachers: 'শিক্ষকবৃন্দ', p_students: 'অভিভাবক ও শিক্ষার্থী', p_officers: 'কর্মকর্তা ও নাগরিক',
    not_title: 'নোটিশ বোর্ড',
    tab_notices: 'নোটিশ', tab_circulars: 'পরিপত্র', tab_orders: 'অফিস আদেশ', tab_news: 'খবর',
    not_all: 'সকল নোটিশ দেখুন →', not_updated: 'হালনাগাদ ২৪ ডিসেম্বর ২০২৬',
    dir_eyebrow: 'সম্পূর্ণ পোর্টাল সূচি', dir_title: 'মন্ত্রণালয়ের সেবাসমূহ ও প্রকাশযোগ্য তথ্য',
    dir_desc: 'প্রতিটি বিভাগের সকল উপ-বিভাগে সরাসরি এক-ক্লিক প্রবেশাধিকার।',
    f_all: 'সকল (১৩)', f_orders: 'আদেশ ও ই-সেবা', f_account: 'জবাবদিহিতা', f_innov: 'উদ্ভাবন, বাজেট ও অন্যান্য',
    books_eyebrow: 'এনসিটিবি বিনামূল্যের ডিজিটাল লাইব্রেরি', books_title: 'প্রাথমিক শিক্ষার পাঠ্যপুস্তক',
    books_sub: 'প্রাক-প্রাথমিক থেকে ৫ম শ্রেণির সকল সরকারি পাঠ্যবইয়ের সরাসরি পিডিএফ।', books_cta: 'সম্পূর্ণ লাইব্রেরি →',
    lead_title: 'মন্ত্রণালয়ের নেতৃত্ব', lead_desc: 'সারাদেশে প্রাথমিক ও গণশিক্ষার দিকনির্দেশনায় মাননীয় মন্ত্রী, প্রতিমন্ত্রী, সচিব এবং মহাপরিচালক।', lead_all: 'কর্মকর্তাদের তালিকা →', lead_see_all: 'সকল কর্মকর্তা দেখুন →', role_minister: 'মাননীয় মন্ত্রী', role_state: 'মাননীয় প্রতিমন্ত্রী', role_secretary: 'সচিব', role_dg: 'মহাপরিচালক', details_btn: 'বিস্তারিত',
    gov_full_name: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার', org_dpe: 'প্রাথমিক শিক্ষা অধিদপ্তর',
    help_title: 'জরুরি যোগাযোগ', help_all: 'সকল (২৩)', help_less: 'সংক্ষিপ্ত',
    h_333: 'সরকারি তথ্য', h_999: 'জরুরি সেবা', h_102: 'ফায়ার সার্ভিস',
    ag_title: 'অধীনস্থ দপ্তর ও গুরুত্বপূর্ণ লিংকসমূহ', mob_home: 'হোম',
    gal_title: 'মন্ত্রণালয়ের কার্যক্রম ও ফটোগ্যালারি',
    gal_sub: 'সাম্প্রতিক দাপ্তরিক সভা, জাতীয় দিবস উদযাপন এবং মাঠ পর্যায়ের প্রাথমিক শিক্ষা কার্যক্রম।',
    ag_dpe: 'প্রাথমিক শিক্ষা অধিদপ্তর (DPE)',
    ag_bnfe: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো (BNFE)',
    ag_nape: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (NAPE)',
    ag_cpeimu: 'বাধ্যতামূলক প্রাথমিক শিক্ষা বাস্তবায়ন ইউনিট (CPEIMU)',
    ag_skt: 'শিশু কল্যাণ ট্রাস্ট (SKT)',
    search_sr: 'নোটিশ, পরিপত্র বা সেবা অনুসন্ধান করুন',
    lead_name_0: 'ড. আ ন ম এহছানুল হক মিলন', lead_name_1: 'জনাব ববি হাজ্জাজ', lead_name_2: 'মোঃ দাউদ মিয়া এনডিসি', lead_name_3: 'মোঃ আনোয়ারুল ইসলাম',
    dd_history: 'ইতিহাস ও পটভূমি', dd_vision: 'রূপকল্প ও অভিলক্ষ্য', dd_functions: 'প্রধান কার্যাবলি', dd_organogram: 'সাংগঠনিক কাঠামো',
    dd_leadership: 'মন্ত্রণালয়ের নেতৃত্ব', dd_officers: 'কর্মকর্তাবৃন্দের তালিকা', dd_work: 'কর্মবণ্টন', dd_grs: 'তথ্য ও জিআরএস কর্মকর্তা',
    dd_transfer: 'অনলাইন শিক্ষক বদলি', dd_ipemis: 'আইপিইএমআইএস পোর্টাল', dd_scholar: 'প্রাথমিক বৃত্তির ফলাফল', dd_charter: 'সিটিজেন চার্টার',
    dd_dpe: 'প্রাথমিক শিক্ষা অধিদপ্তর (DPE)', dd_bnfe: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো (BNFE)', dd_nape: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (NAPE)', dd_skt: 'শিশু কল্যাণ ট্রাস্ট (SKT)',
    ft_disclaimer: 'এই ওয়েবসাইটে প্রকাশিত সকল তথ্য সংশ্লিষ্ট সরকারি দপ্তর কর্তৃক নিয়মিত হালনাগাদ করা হয়। তথ্যের নির্ভুলতা ও নির্ভরযোগ্যতা নিশ্চিত করতে দপ্তর সর্বাত্মক চেষ্টা করে।',
    ft_terms: 'ব্যবহারের শর্তাবলি', ft_contact: 'যোগাযোগ', ft_glance: 'একনজরে', ft_privacy: 'গোপনীয়তা নীতিমালা',
    ft_updated: 'সাইটটি শেষ হালনাগাদ করা হয়েছে: বৃহস্পতিবার, ২৪ ডিসেম্বর ২০২৬',
    ft_plan: 'পরিকল্পনা ও বাস্তবায়নে: মন্ত্রিপরিষদ বিভাগ, এটুআই, বিসিসি, ডিওআইসিটি ও বেসিস',
    ft_support: 'কারিগরি সহায়তায়',
    a11y_h: 'অ্যাক্সেসিবিলিটি টুলস', a11y_sub: 'দৃষ্টি ও পঠন সহায়ক নিয়ন্ত্রণ', a11y_size: 'অক্ষরের আকার', a11y_vision_lbl: 'দৃষ্টি ও পঠন সহায়তা', a11y_dec: 'অক্ষর ছোট (A−)', a11y_inc: 'অক্ষর বড় (A+)',
    theme_label: 'থিম মোড', theme_light: 'লাইট', theme_dark: 'ডার্ক', theme_light_mode: 'লাইট মোড', theme_dark_mode: 'ডার্ক মোড',
    sw_mono: 'মনোক্রোম', sw_inv: 'রঙ উল্টান', sw_hc: 'উচ্চ কনট্রাস্ট', sw_cur: 'বড় কার্সার', sw_lnk: 'লিংক হাইলাইট', sw_hdg: 'শিরোনাম', sw_gd: 'রিডিং গাইড', sw_lt: 'লাইট মোড',
    a11y_speak: 'পাতাটি শুনুন', a11y_reset: 'রিসেট', a11y_nvda: 'NVDA রিডার ↗',
  },
};

let lang = 'bn';
let persona = 'teachers';
let activeTab = 'notices';
let dirFilter = 'all';
let dirExpanded = false;
let query = '';
let scale = 1;

const RECENT_KEY = 'mopme_recent_links_v1';
function loadRecent() {
  try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch { return []; }
}
function saveRecent(item) {
  try {
    const list = loadRecent().filter(x => x.id !== item.id);
    list.unshift(item);
    localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 4)));
  } catch {}
}

function renderTicker() {
  const track = document.getElementById('ticker-track');
  if (!track) return;
  const rows = [...BULLETINS.notices, ...BULLETINS.news];
  const html = rows.map(b => {
    const tip = `${b.title[lang]} (${b.date[lang]})`.replace(/"/g, '&quot;');
    return `
    <a href="notices.html" class="ticker-item" title="${tip}">
      <span class="ticker-date mono">${b.date[lang]}</span>
      <span>${b.title[lang]}</span>
    </a>
    <span class="ticker-sep" aria-hidden="true">•</span>
  `;
  }).join('');
  track.innerHTML = html + html;
}

// Spring-gliding active pill indicator + directional staggered content reveal for section tabs
function syncTabGlide(container, animate = true) {
  if (!container) return;
  let glide = container.querySelector(':scope > .tab-glide');
  if (!glide) {
    glide = document.createElement('span');
    glide.className = 'tab-glide no-anim';
    glide.setAttribute('aria-hidden', 'true');
    container.prepend(glide);
    container.classList.add('has-glide');
  }
  const active = container.querySelector('.is-active:not([hidden])');
  if (!active || !active.offsetWidth) {
    glide.classList.remove('is-ready');
    return;
  }
  if (!animate) glide.classList.add('no-anim');
  else glide.classList.remove('no-anim');
  glide.style.width = `${active.offsetWidth}px`;
  glide.style.height = `${active.offsetHeight}px`;
  glide.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
  glide.classList.add('is-ready');
  if (!animate) {
    void glide.offsetWidth;
    glide.classList.remove('no-anim');
  }
}

function syncAllTabGlides(animate = false) {
  document.querySelectorAll('.persona-pills, .seg-tabs').forEach(c => syncTabGlide(c, animate));
}

function animateSectionItems(container, selector, dir = 1) {
  if (!container) return;
  const items = Array.from(container.querySelectorAll(selector));
  const enterX = dir === 0 ? '0px' : `${dir * 18}px`;
  const enterY = dir === 0 ? '12px' : '4px';
  items.forEach((item, i) => {
    item.style.setProperty('--enter-x', enterX);
    item.style.setProperty('--enter-y', enterY);
    item.style.setProperty('--stagger', `${Math.min(i * 38, 220)}ms`);
    item.classList.add('tab-enter');
  });
}

function syncPersonaTabs(animateGlide = false) {
  const rec = loadRecent();
  const recTab = document.getElementById('tab-recent');
  const clearBtn = document.getElementById('quick-clear-btn');
  const pill = document.getElementById('quick-mode-pill');
  if (recTab) recTab.hidden = rec.length === 0;
  if (persona === 'recent' && rec.length === 0) persona = 'teachers';
  document.querySelectorAll('[data-persona]').forEach(b => {
    const active = b.dataset.persona === persona;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-selected', String(active));
  });
  if (clearBtn) clearBtn.hidden = !(persona === 'recent' && rec.length > 0);
  if (pill) {
    pill.textContent = persona === 'recent' ? DICT[lang].quick_mode_recent : DICT[lang].quick_mode_popular;
    pill.hidden = persona !== 'recent';
  }
  syncTabGlide(document.querySelector('.persona-pills'), animateGlide);
}

function renderPersona(animDir = null) {
  syncPersonaTabs(animDir !== null);
  const el = document.getElementById('persona-grid');
  const items = persona === 'recent' ? loadRecent() : PERSONA_SERVICES[persona];
  el.innerHTML = items.map(s => {
    const tip = `${s.title[lang]} — ${s.desc[lang]}`.replace(/"/g, '&quot;');
    return `
    <a href="${s.href || '#pathways'}" class="p-card" data-track-id="${s.id}" title="${tip}">
      <div class="p-card-top">
        <span class="p-icon" style="background:${s.bg || '#E9F7EE'}"><svg viewBox="0 0 24 24" aria-hidden="true">${s.svg}</svg></span>
        <span class="p-arr" aria-hidden="true">↗</span>
      </div>
      <h3>${s.title[lang]}</h3>
      <p>${s.desc[lang]}</p>
    </a>
  `;
  }).join('');

  if (animDir !== null) animateSectionItems(el, '.p-card', animDir);

  el.querySelectorAll('[data-track-id]').forEach(a => {
    a.addEventListener('click', () => {
      const found = items.find(x => x.id === a.dataset.trackId);
      if (found) {
        saveRecent(found);
        syncPersonaTabs();
      }
    });
  });
}

function renderBulletins(animDir = null) {
  const ul = document.getElementById('bulletin-list');
  const fb = document.getElementById('search-feedback');
  const prevTxt = lang === 'bn' ? 'খুলুন' : 'Open';
  const pdfTxt = lang === 'bn' ? 'পিডিএফ' : 'Download PDF';

  const items = query
    ? Object.values(BULLETINS).flat().filter(b => (b.title.en + b.title.bn + b.cat.en + b.cat.bn).toLowerCase().includes(query.toLowerCase()))
    : BULLETINS[activeTab];

  fb.textContent = query ? (lang === 'bn' ? `"${query}"-এর জন্য ${items.length}টি ফলাফল।` : `${items.length} notice(s) matching "${query}".`) : '';
  if (!items.length) {
    ul.innerHTML = `<li class="b-row"><p class="b-title">${lang === 'bn' ? 'কোনো নোটিশ পাওয়া যায়নি।' : 'No matching notices found.'}</p></li>`;
    return;
  }

  const visible = query ? items : items.slice(0, 3);
  ul.innerHTML = visible.map((b) => {
    const href = `notices.html?cat=${encodeURIComponent(activeTab)}`;
    const safeTitle = b.title[lang].replace(/"/g, '&quot;');
    const openTip = (lang === 'bn' ? `নোটিশ খুলুন: ${b.title[lang]}` : `Open notice: ${b.title[lang]}`).replace(/"/g, '&quot;');
    const pdfTip = (lang === 'bn' ? `পিডিএফ ডাউনলোড করুন: ${b.title[lang]}` : `Download PDF: ${b.title[lang]}`).replace(/"/g, '&quot;');
    return `
    <li class="b-row">
      <div class="b-date-col">
        <span class="b-date-line mono">${b.isNew ? '<span class="new-dot" aria-hidden="true"></span>' : ''}<span>${b.date[lang]}</span></span>
        <span class="b-cat ${b.isNew ? 'is-new' : ''}">${b.cat[lang]}</span>
      </div>
      <div class="b-body">
        <a href="${href}" class="b-title-btn" title="${safeTitle}">${b.title[lang]}</a>
      </div>
      <div class="b-acts">
        <a href="${href}" class="act-btn" title="${openTip}" aria-label="${openTip}">${prevTxt}</a>
        <a href="${href}" class="act-btn is-pdf" title="${pdfTip}" aria-label="${pdfTip}">${pdfTxt}</a>
      </div>
    </li>
  `;
  }).join('');

  if (animDir !== null) animateSectionItems(ul, '.b-row', animDir);
}

function renderDirectory(animDir = null) {
  const el = document.getElementById('dir-grid');
  const moreWrap = document.getElementById('dir-more-wrap');
  const moreBtn = document.getElementById('dir-more-btn');
  const moreTxt = document.getElementById('dir-more-text');
  const allRows = dirFilter === 'all' ? DIRECTORY : DIRECTORY.filter(d => d.group === dirFilter);
  const canCollapse = dirFilter === 'all' && allRows.length > 6;
  const rows = canCollapse && !dirExpanded ? allRows.slice(0, 6) : allRows;

  el.innerHTML = rows.map(c => `
    <article class="dir-card">
      <div class="dir-head">
        <span class="dir-icon-badge" style="background:${c.bg}"><svg class="ic-filled" viewBox="0 0 24 24" aria-hidden="true">${c.svg}</svg></span>
        <h3>${c.title[lang]}</h3>
      </div>
      <ul class="dir-links" role="list">
        ${c.links.map(l => {
          const tip = `${l[lang]} — ${c.title[lang]}`.replace(/"/g, '&quot;');
          return `<li><a href="#directory" class="dir-link" title="${tip}"><span>${l[lang]}</span><span aria-hidden="true">→</span></a></li>`;
        }).join('')}
      </ul>
    </article>
  `).join('');

  if (animDir !== null) animateSectionItems(el, '.dir-card', animDir);

  if (moreWrap && moreBtn && moreTxt) {
    moreWrap.hidden = !canCollapse;
    moreBtn.setAttribute('aria-expanded', String(dirExpanded));
    const hiddenCount = allRows.length - 6;
    const moreLabel = dirExpanded
      ? (lang === 'bn' ? 'কম দেখান' : 'Show fewer sections')
      : (lang === 'bn' ? `আরও ${hiddenCount}টি বিভাগ দেখুন (মোট ১৩)` : `Show all 13 sections (+${hiddenCount} more)`);
    moreTxt.textContent = moreLabel;
    moreBtn.title = moreLabel;
  }
}

function renderBooks() {
  const el = document.getElementById('books-grid');
  if (!el) return;
}

function syncStaticTooltipsAndAlts() {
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
    'site-search': isBn ? 'নোটিশ, পরিপত্র বা ডিজিটাল সেবা অনুসন্ধান করুন' : 'Search notices, circulars, or digital services',
    'mob-open': isBn ? 'নেভিগেশন মেনু খুলুন' : 'Open navigation menu',
    'mob-close': isBn ? 'নেভিগেশন মেনু বন্ধ করুন' : 'Close navigation menu',
    'qa-mob-toggle': isBn ? 'দ্রুত সেবা তালিকা খুলুন বা বন্ধ করুন' : 'Expand or collapse Quick Access services',
    'quick-clear-btn': isBn ? 'সম্প্রতি পরিদর্শিত তালিকা মুছুন' : 'Clear recently visited links',
    'gal-prev': isBn ? 'পূর্ববর্তী ছবি' : 'Previous photo',
    'gal-next': isBn ? 'পরবর্তী ছবি' : 'Next photo',
    'a11y-fab': isBn ? 'অ্যাক্সেসিবিলিটি টুলস (খুলতে ক্লিক করুন বা বাম/ডানে টেনে নিন)' : 'Accessibility tools (click to open, drag to snap left or right)',
    'a11y-reset': isBn ? 'সকল অ্যাক্সেসিবিলিটি সেটিংস রিসেট করুন' : 'Reset all accessibility settings to default',
    'a11y-close': isBn ? 'অ্যাক্সেসিবিলিটি মেনু বন্ধ করুন' : 'Close accessibility menu',
    'a-dec': isBn ? 'অক্ষরের আকার ছোট করুন' : 'Decrease text size',
    'a-inc': isBn ? 'অক্ষরের আকার বড় করুন' : 'Increase text size',
    'a11y-speak': isBn ? 'পাতার সারসংক্ষেপ পড়ে শোনান' : 'Read page summary aloud using speech synthesis',
    'mob-portal-type-btn': isBn ? 'দপ্তরের ধরন নির্বাচন করুন' : 'Select government office category',
    'mob-portal-office-btn': isBn ? 'সরকারি দপ্তরের পোর্টাল নির্বাচন করুন' : 'Select a government office portal',
    'mob-portal-go': isBn ? 'নির্বাচিত পোর্টাল খুলুন' : 'Open selected government portal',
    'mob-open-a11y': isBn ? 'অ্যাক্সেসিবিলিটি কন্ট্রোল খুলুন' : 'Open accessibility display and vision controls',
  };
  Object.entries(idTips).forEach(([id, tip]) => {
    const node = document.getElementById(id);
    if (node) node.title = tip;
  });

  const imgMeta = [
    ['.hero-crest', isBn ? 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের জাতীয় প্রতীক' : 'Government of Bangladesh National Emblem'],
    ['.hero-photo', isBn ? 'আলোকিত শ্রেণিকক্ষে ইউনিফর্ম পরা বাংলাদেশি প্রাথমিক বিদ্যালয়ের শিক্ষার্থীরা একসাথে বাংলা পাঠ্যবই পড়ছে' : 'Bangladeshi primary school students in uniform smiling and reading their Bangla textbook together beside a sunlit classroom window'],
    ['[data-idx="0"] .lead-photo img', isBn ? 'ড. আ ন ম এহছানুল হক মিলন — মাননীয় মন্ত্রী' : 'Portrait of Dr. A N M Ehsanul Hoque Milon, Honorable Minister'],
    ['[data-idx="1"] .lead-photo img', isBn ? 'জনাব ববি হাজ্জাজ — মাননীয় প্রতিমন্ত্রী' : 'Portrait of Mr. Bobby Hajjaj, Honorable State Minister'],
    ['[data-idx="2"] .lead-photo img', isBn ? 'মোঃ দাউদ মিয়া এনডিসি — সচিব' : 'Portrait of Md. Daud Miah ndc, Secretary'],
    ['[data-idx="3"] .lead-photo img', isBn ? 'মোঃ আনোয়ারুল ইসলাম — মহাপরিচালক' : 'Portrait of Md Anowarul Islam, Director General'],
    ['.support-badge img', isBn ? 'কারিগরি সহায়তায়: এটুআই, মন্ত্রিপরিষদ বিভাগ, তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ এবং ইউএনডিপি' : 'a2i, Cabinet Division, ICT Division, and UNDP Technical Support'],
  ];
  imgMeta.forEach(([sel, txt]) => {
    const img = document.querySelector(sel);
    if (img) { img.alt = txt; img.title = txt; }
  });

  document.querySelectorAll('.details-link[data-bio-idx]').forEach(btn => {
    const idx = btn.dataset.bioIdx;
    const name = DICT[lang][`lead_name_${idx}`] || '';
    btn.title = isBn ? `বিস্তারিত প্রোফাইল দেখুন — ${name}` : `View profile details — ${name}`;
  });
}

function setLanguage(next, persist = true) {
  lang = next;
  if (persist) {
    try { localStorage.setItem('mopme_lang_v1', next); } catch {}
  }
  document.documentElement.lang = next;
  const d = DICT[next];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (d[el.dataset.i18n]) el.textContent = d[el.dataset.i18n];
  });
  const searchEl = document.getElementById('site-search');
  if (searchEl && d.search_placeholder) searchEl.placeholder = d.search_placeholder;
  const lt = document.getElementById('lang-text');
  lt.textContent = next === 'en' ? 'বাংলা' : 'English';
  lt.lang = next === 'en' ? 'bn' : 'en';
  renderTicker();
  renderPersona();
  renderBulletins();
  renderDirectory();
  renderBooks();
  syncStaticTooltipsAndAlts();
  if (window.renderPortalSwitcher) window.renderPortalSwitcher();
  if (window.syncHeroCounters) window.syncHeroCounters();
  if (window.renderMoreHelplines) window.renderMoreHelplines();
  if (window.syncGalleryLang) window.syncGalleryLang();
  if (window.syncLeadSliderLang) window.syncLeadSliderLang();
  if (window.syncThemeUI) window.syncThemeUI();
  requestAnimationFrame(() => syncAllTabGlides(false));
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
    const d = DICT[lang] || DICT.bn;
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
  try {
    const savedLang = localStorage.getItem('mopme_lang_v1');
    if (savedLang === 'bn' || savedLang === 'en') lang = savedLang;
  } catch {}
  // Returning users automatically land on their Previously Visited links; new users see Most Visited by category
  if (loadRecent().length > 0) persona = 'recent';
  setLanguage(lang, false);

  // Live Updates Icon-Only Pause/Play toggle
  const tickerEl = document.querySelector('.live-ticker');
  const tickerBtn = document.getElementById('ticker-toggle');
  const icPause = document.getElementById('ticker-ic-pause');
  const icPlay = document.getElementById('ticker-ic-play');
  if (tickerEl && tickerBtn) {
    tickerBtn.title = 'Pause live updates';
    tickerBtn.addEventListener('click', () => {
      const paused = tickerEl.classList.toggle('is-paused');
      const lbl = paused ? 'Play live updates' : 'Pause live updates';
      tickerBtn.setAttribute('aria-pressed', String(paused));
      tickerBtn.setAttribute('aria-label', lbl);
      tickerBtn.title = lbl;
      icPause?.toggleAttribute('hidden', paused);
      icPlay?.toggleAttribute('hidden', !paused);
    });
  }

  // Clear Recent History button
  const clearRecentBtn = document.getElementById('quick-clear-btn');
  if (clearRecentBtn) {
    clearRecentBtn.addEventListener('click', () => {
      try { localStorage.removeItem(RECENT_KEY); } catch {}
      persona = 'teachers';
      renderPersona();
    });
  }

  // Track clicks on Directory subsection links into Recently Visited too
  document.getElementById('dir-grid')?.addEventListener('click', e => {
    const link = e.target.closest('.dir-link');
    if (!link) return;
    const card = link.closest('.dir-card');
    const cardTitle = card?.querySelector('h3')?.textContent?.trim() || 'Service';
    const linkText = link.querySelector('span')?.textContent?.trim() || cardTitle;
    const matched = DIRECTORY.find(d => d.title.en === cardTitle || d.title.bn === cardTitle);
    const matchedLink = matched?.links.find(l => l.en === linkText || l.bn === linkText);
    if (matched && matchedLink) {
      saveRecent({
        id: `dir-${matchedLink.en.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        bg: matched.bg,
        svg: matched.svg,
        title: matchedLink,
        desc: matched.title,
        href: '#directory',
      });
      syncPersonaTabs();
    }
  });

  document.getElementById('lang-btn').addEventListener('click', () => setLanguage(lang === 'en' ? 'bn' : 'en'));

  const personaBtns = Array.from(document.querySelectorAll('[data-persona]'));
  personaBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.persona === persona) return;
      const prevIdx = personaBtns.findIndex(b => b.dataset.persona === persona);
      const dir = prevIdx >= 0 && idx < prevIdx ? -1 : 1;
      personaBtns.forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('is-active'); btn.setAttribute('aria-selected', 'true');
      if (window.innerWidth <= 720) btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      persona = btn.dataset.persona;
      renderPersona(dir);
    });
  });

  const bulletinBtns = Array.from(document.querySelectorAll('[data-tab]'));
  bulletinBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tab === activeTab && !query) return;
      const prevIdx = bulletinBtns.findIndex(b => b.dataset.tab === activeTab);
      const dir = prevIdx >= 0 && idx < prevIdx ? -1 : 1;
      bulletinBtns.forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('is-active'); btn.setAttribute('aria-selected', 'true');
      syncTabGlide(btn.closest('.seg-tabs'), true);
      if (window.innerWidth <= 720) btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      activeTab = btn.dataset.tab; query = '';
      document.getElementById('site-search').value = '';
      renderBulletins(dir);
    });
  });

  const dirBtns = Array.from(document.querySelectorAll('[data-dir]'));
  dirBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.dir === dirFilter) return;
      const prevIdx = dirBtns.findIndex(b => b.dataset.dir === dirFilter);
      const dir = prevIdx >= 0 && idx < prevIdx ? -1 : 1;
      dirBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      syncTabGlide(btn.closest('.seg-tabs'), true);
      if (window.innerWidth <= 720) btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      dirFilter = btn.dataset.dir;
      renderDirectory(dir);
    });
  });

  const dirMoreBtn = document.getElementById('dir-more-btn');
  if (dirMoreBtn) {
    dirMoreBtn.addEventListener('click', () => {
      dirExpanded = !dirExpanded;
      renderDirectory(0);
    });
  }

  requestAnimationFrame(() => syncAllTabGlides(false));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => syncAllTabGlides(false));
  }
  window.addEventListener('resize', () => syncAllTabGlides(false), { passive: true });

  const SEARCH_ITEMS = [
    { label: 'Online Teacher Transfer', tag: 'e-Service', target: '#pathways', q: '' },
    { label: 'IPEMIS School Portal', tag: 'e-Service', target: '#pathways', q: '' },
    { label: 'Joining Endorsement (22 Dec 2026)', tag: 'Notice', target: '#notices', q: 'Joining' },
    { label: 'Ex-Bangladesh Leave & Passport NOC', tag: 'Notice', target: '#notices', q: 'Leave' },
    { label: 'PTI Instructor Appointment Order', tag: 'Notice', target: '#notices', q: 'PTI' },
    { label: 'All Notices & Official Circulars Archive', tag: 'Page', href: 'notices.html', q: '' },
    { label: 'Citizen Charter & Right to Information', tag: 'Directory', target: '#directory', q: '' },
    { label: 'Emergency Helplines (333 / 999 / 102)', tag: 'Helpline', target: '#helplines', q: '' },
  ];
  const sIn = document.getElementById('site-search');
  const sug = document.getElementById('sug-list');
  let sugIdx = -1;

  function showSug(val) {
    const q = val.trim().toLowerCase();
    const list = q ? SEARCH_ITEMS.filter(x => (x.label + x.tag).toLowerCase().includes(q)) : SEARCH_ITEMS.slice(0, 6);
    sug.innerHTML = list.length
      ? list.map((m, i) => `<li class="sug-item" role="option" data-si="${i}" title="${(m.label + ' (' + m.tag + ')').replace(/"/g, '&quot;')}"><span>${m.label}</span><span class="sug-tag">${m.tag}</span></li>`).join('')
      : `<li class="sug-item" title="Submit search query"><span>Press Enter to search notices for "${val}"</span></li>`;
    sug.querySelectorAll('[data-si]').forEach(li => {
      li.addEventListener('mousedown', e => {
        e.preventDefault();
        const item = list[Number(li.dataset.si)];
        sIn.value = item.label;
        if (item.href) { window.location.href = item.href; return; }
        if (item.q) { query = item.q; renderBulletins(); }
        sug.hidden = true; sIn.setAttribute('aria-expanded', 'false');
        document.querySelector(item.target)?.scrollIntoView({ behavior: 'smooth' });
      });
    });
    sugIdx = -1; sug.hidden = false; sIn.setAttribute('aria-expanded', 'true');
  }
  sIn.addEventListener('focus', () => showSug(sIn.value));
  sIn.addEventListener('input', () => { query = sIn.value.trim(); renderBulletins(); showSug(sIn.value); });
  sIn.addEventListener('blur', () => setTimeout(() => { sug.hidden = true; sIn.setAttribute('aria-expanded', 'false'); }, 150));
  sIn.addEventListener('keydown', e => {
    const rows = Array.from(sug.querySelectorAll('[data-si]'));
    if (sug.hidden || !rows.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); sugIdx = (sugIdx + 1) % rows.length; rows.forEach((r, i) => r.classList.toggle('is-active', i === sugIdx)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sugIdx = (sugIdx - 1 + rows.length) % rows.length; rows.forEach((r, i) => r.classList.toggle('is-active', i === sugIdx)); }
    else if (e.key === 'Enter' && sugIdx >= 0) { e.preventDefault(); rows[sugIdx].dispatchEvent(new MouseEvent('mousedown')); }
    else if (e.key === 'Escape') { sug.hidden = true; sIn.setAttribute('aria-expanded', 'false'); }
  });
  document.getElementById('search-form').addEventListener('submit', e => {
    e.preventDefault(); query = sIn.value.trim(); renderBulletins(); sug.hidden = true;
    document.getElementById('notices').scrollIntoView({ behavior: 'smooth' });
  });

  // Reusable finger-tracking touch + pointer horizontal swipe helper for mobile carousels
  function attachCarouselSwipe({ el, track, isEnabled, getIndex, onPause, onNext, onPrev, onSnapBack }) {
    let active = false;
    let axis = null;
    let startX = 0, startY = 0, lastDx = 0, startT = 0;
    let suppressClickUntil = 0;

    const begin = (x, y) => {
      if (!isEnabled()) return;
      active = true;
      axis = null;
      startX = x;
      startY = y;
      lastDx = 0;
      startT = Date.now();
      onPause(true);
    };

    const move = (x, y, evt) => {
      if (!active) return;
      const dx = x - startX;
      const dy = y - startY;
      if (!axis) {
        if (Math.hypot(dx, dy) < 6) return;
        axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      }
      if (axis === 'y') {
        active = false;
        onPause(false);
        return;
      }
      if (evt && evt.cancelable) evt.preventDefault();
      lastDx = dx;
      track.classList.add('no-anim');
      track.style.transform = `translateX(calc(-${getIndex() * 100}% + ${dx.toFixed(1)}px))`;
    };

    const finish = () => {
      if (!active) return;
      active = false;
      onPause(false);
      if (axis !== 'x') return;
      suppressClickUntil = Date.now() + 220;
      const elapsed = Math.max(1, Date.now() - startT);
      const velocity = Math.abs(lastDx) / elapsed;
      const threshold = Math.min(48, Math.max(28, (el.clientWidth || 320) * 0.14));
      track.classList.remove('no-anim');
      if (Math.abs(lastDx) > threshold || velocity > 0.35) {
        if (lastDx < 0) onNext();
        else onPrev();
      } else {
        onSnapBack();
      }
    };

    // Real touch devices (iOS Safari, Android Chrome)
    el.addEventListener('touchstart', e => {
      if (e.touches.length !== 1 || e.target.closest('button')) return;
      begin(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    el.addEventListener('touchmove', e => {
      if (!active || e.touches.length !== 1) return;
      move(e.touches[0].clientX, e.touches[0].clientY, e);
    }, { passive: false });
    el.addEventListener('touchend', finish, { passive: true });
    el.addEventListener('touchcancel', () => {
      if (!active) return;
      active = false;
      onPause(false);
      track.classList.remove('no-anim');
      onSnapBack();
    }, { passive: true });

    // Non-touch pointer drag fallback (mouse drag in mobile emulation / touch laptops)
    el.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch' || e.button !== 0 || e.target.closest('button')) return;
      begin(e.clientX, e.clientY);
    });
    window.addEventListener('pointermove', e => {
      if (!active || e.pointerType === 'touch') return;
      move(e.clientX, e.clientY, e);
    });
    window.addEventListener('pointerup', e => {
      if (!active || e.pointerType === 'touch') return;
      finish();
    });
    window.addEventListener('pointercancel', e => {
      if (!active || e.pointerType === 'touch') return;
      active = false;
      onPause(false);
      track.classList.remove('no-anim');
      onSnapBack();
    });

    el.addEventListener('click', e => {
      if (Date.now() < suppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  // Mobile-Only Ministry Leadership Auto-Slideshow (Desktop stays calm 4-column grid)
  const leadVp = document.getElementById('lead-viewport');
  const leadTrack = document.getElementById('lead-track');
  const leadDots = document.getElementById('lead-dots');
  if (leadVp && leadTrack && leadDots) {
    const origSlides = Array.from(leadTrack.querySelectorAll('.lead-slide'));
    const L = origSlides.length;
    if (L > 1) {
      const clone = origSlides[0].cloneNode(true);
      clone.classList.add('lead-clone');
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('button, a').forEach(el => el.setAttribute('tabindex', '-1'));
      leadTrack.appendChild(clone);

      const mobMQ = window.matchMedia('(max-width: 720px)');
      let lIdx = 0;
      let leadPaused = false;
      let leadInView = true;
      let leadTimer = 0;

      const renderLeadDots = () => {
        leadDots.innerHTML = origSlides.map((_, i) => {
          const name = DICT[lang][`lead_name_${i}`] || `Leader ${i + 1}`;
          const active = (lIdx % L) === i;
          return `<button type="button" class="lead-dot ${active ? 'is-active' : ''}" role="tab" aria-selected="${active}" aria-label="${name}" title="${name}" data-lead-idx="${i}"></button>`;
        }).join('');
      };

      const syncLeadDots = () => {
        const logical = lIdx % L;
        leadDots.querySelectorAll('[data-lead-idx]').forEach(b => {
          const active = Number(b.dataset.leadIdx) === logical;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
      };

      const goLead = (next, smooth = true) => {
        if (!mobMQ.matches) {
          leadTrack.style.transform = '';
          return;
        }
        lIdx = next;
        leadTrack.classList.toggle('no-anim', !smooth);
        leadTrack.style.transform = `translateX(-${lIdx * 100}%)`;
        if (!smooth) void leadTrack.offsetWidth;
        syncLeadDots();
      };

      const scheduleLeadAuto = () => {
        clearInterval(leadTimer);
        leadTimer = setInterval(() => {
          if (!mobMQ.matches || leadPaused || !leadInView || document.documentElement.classList.contains('a11y-lite-mode')) return;
          goLead(lIdx + 1, true);
        }, 4200);
      };

      leadTrack.addEventListener('transitionend', () => {
        if (lIdx === L) {
          leadTrack.classList.add('no-anim');
          lIdx = 0;
          leadTrack.style.transform = 'translateX(0%)';
          void leadTrack.offsetWidth;
          leadTrack.classList.remove('no-anim');
        }
      });

      leadDots.addEventListener('click', e => {
        const btn = e.target.closest('[data-lead-idx]');
        if (!btn) return;
        goLead(Number(btn.dataset.leadIdx), true);
        scheduleLeadAuto();
      });

      attachCarouselSwipe({
        el: leadVp,
        track: leadTrack,
        isEnabled: () => mobMQ.matches,
        getIndex: () => lIdx,
        onPause: p => { leadPaused = p; },
        onNext: () => { goLead(lIdx >= L ? 1 : lIdx + 1, true); scheduleLeadAuto(); },
        onPrev: () => { goLead(lIdx <= 0 ? L - 1 : lIdx - 1, true); scheduleLeadAuto(); },
        onSnapBack: () => { goLead(lIdx, true); },
      });

      if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
          leadInView = entries[0].isIntersecting;
        }, { threshold: 0.1 }).observe(leadVp);
      }

      const handleViewportSwitch = () => {
        if (mobMQ.matches) {
          goLead(lIdx % L, false);
          scheduleLeadAuto();
        } else {
          clearInterval(leadTimer);
          leadTrack.classList.add('no-anim');
          leadTrack.style.transform = '';
          lIdx = 0;
        }
      };
      if (mobMQ.addEventListener) mobMQ.addEventListener('change', handleViewportSwitch);
      else mobMQ.addListener(handleViewportSwitch);

      window.syncLeadSliderLang = () => {
        renderLeadDots();
        const cloneNodes = clone.querySelectorAll('[data-i18n]');
        cloneNodes.forEach(el => {
          if (DICT[lang][el.dataset.i18n]) el.textContent = DICT[lang][el.dataset.i18n];
        });
      };

      renderLeadDots();
      handleViewportSwitch();
    }
  }

  // Complete Accessibility Suite + Draggable Magnetic Edge-Snap FAB + Compact Popover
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
    let n = sws.filter(s => s.checked).length + (Math.abs(scale - 1) > 0.01 ? 1 : 0);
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

  const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const lowEndHardware =
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4 && (!navigator.deviceMemory || navigator.deviceMemory <= 4));
  if ((c && (c.saveData || ['slow-2g', '2g', '3g'].includes(c.effectiveType))) || lowEndHardware || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const lt = document.getElementById('sw-lt');
    if (lt) { lt.checked = true; applyOpt('lite-mode', true); }
  }

  sws.forEach(sw => sw.addEventListener('change', () => {
    applyOpt(sw.dataset.opt, sw.checked);
    aStatus.textContent = `${sw.dataset.opt} ${sw.checked ? 'on' : 'off'}`;
  }));
  window.addEventListener('pointermove', e => { if (!ruler.hidden) ruler.style.top = `${e.clientY}px`; });

  // Draggable Magnetic Edge-Snap Logic (Desktop: 14px margin; Mobile: tucked 30% off left/right edge so 70% shows)
  const getVW = () => document.documentElement.clientWidth || window.innerWidth;
  const getVH = () => document.documentElement.clientHeight || window.innerHeight;
  const isMobFab = () => getVW() <= 680;
  const getFabSize = () => (isMobFab() ? 42 : 52);
  const EDGE_GAP = 14;
  const FAB_KEY = 'mopme_a11y_fab_pos_v1';
  let fabSide = 'right';
  let fabTop = isMobFab() ? getVH() - 64 : Math.round(getVH() * 0.56);
  try {
    const saved = JSON.parse(localStorage.getItem(FAB_KEY) || 'null');
    if (saved && (saved.side === 'left' || saved.side === 'right')) {
      fabSide = saved.side;
      fabTop = Number(saved.top) || fabTop;
    }
  } catch {}

  const clampTop = y => Math.max(70, Math.min(getVH() - getFabSize() - 16, y));
  const getEdgeLeft = side => {
    const sz = getFabSize();
    if (isMobFab()) {
      const hidePx = Math.round(sz * 0.3); // 30% tucked off-screen, 70% visible
      return side === 'left' ? -hidePx : getVW() - sz + hidePx;
    }
    return side === 'left' ? EDGE_GAP : getVW() - sz - EDGE_GAP;
  };

  function positionPop() {
    if (!aPop || aPop.hidden || !aFab) return;
    const vw = getVW(), vh = getVH();
    const isMob = vw <= 680;
    const popW = isMob ? vw - 24 : Math.min(376, vw - 24);
    const popH = aPop.offsetHeight || 420;
    const left = isMob
      ? 12
      : fabSide === 'left'
        ? Math.min(vw - popW - 14, EDGE_GAP + getFabSize() + 12)
        : Math.max(14, vw - EDGE_GAP - getFabSize() - 12 - popW);
    const top = isMob
      ? Math.max(60, vh - popH - getFabSize() - 24)
      : Math.max(76, Math.min(vh - popH - 18, fabTop - Math.round(popH / 2) + 26));
    aPop.style.left = `${left}px`;
    aPop.style.top = `${top}px`;
    aPop.style.right = 'auto';
    aPop.style.bottom = 'auto';
    aPop.style.transformOrigin = isMob ? 'bottom center' : (fabSide === 'left' ? 'left center' : 'right center');
  }

  function snapFab(side, top, animate = true) {
    if (!aFab) return;
    fabSide = side;
    fabTop = clampTop(top);
    aFab.dataset.side = fabSide;
    aFab.classList.toggle('is-snapping', animate);
    aFab.style.left = `${getEdgeLeft(fabSide)}px`;
    aFab.style.top = `${fabTop}px`;
    try { localStorage.setItem(FAB_KEY, JSON.stringify({ side: fabSide, top: fabTop })); } catch {}
    if (!aPop.hidden) positionPop();
  }

  let a11yOpenedAt = 0;
  const openA11y = () => {
    aPop.hidden = false;
    a11yOpenedAt = Date.now();
    aOpen?.setAttribute('aria-expanded', 'true');
    aFab?.setAttribute('aria-expanded', 'true');
    positionPop();
    aClose?.focus();
  };
  const closeA11y = () => {
    aPop.hidden = true;
    aOpen?.setAttribute('aria-expanded', 'false');
    aFab?.setAttribute('aria-expanded', 'false');
  };
  const toggleA11y = () => (aPop.hidden ? openA11y() : closeA11y());
  const mobOpenA11y = document.getElementById('mob-open-a11y');
  const isInsideA11y = target => {
    if (!(target instanceof Node)) return false;
    return !!(
      aPop.contains(target) ||
      aFab?.contains(target) ||
      aOpen?.contains(target) ||
      mobOpenA11y?.contains(target)
    );
  };

  if (aFab) {
    snapFab(fabSide, fabTop, false);
    let dragging = false, moved = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;

    aFab.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      const r = aFab.getBoundingClientRect();
      origLeft = r.left;
      origTop = r.top;
      aFab.classList.remove('is-snapping');
      aFab.setPointerCapture(e.pointerId);
    });

    aFab.addEventListener('pointermove', e => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 6) {
        moved = true;
        aFab.classList.add('is-dragging');
        if (!aPop.hidden) closeA11y();
      }
      if (moved) {
        const nextL = Math.max(8, Math.min(window.innerWidth - getFabSize() - 8, origLeft + dx));
        const nextT = clampTop(origTop + dy);
        aFab.style.left = `${nextL}px`;
        aFab.style.top = `${nextT}px`;
      }
    });

    const endDrag = e => {
      if (!dragging) return;
      dragging = false;
      aFab.classList.remove('is-dragging');
      try { aFab.releasePointerCapture(e.pointerId); } catch {}
      if (moved) {
        const r = aFab.getBoundingClientRect();
        const centerX = r.left + getFabSize() / 2;
        const targetSide = centerX < window.innerWidth / 2 ? 'left' : 'right';
        snapFab(targetSide, r.top, true);
      } else {
        toggleA11y();
      }
    };
    aFab.addEventListener('pointerup', endDrag);
    aFab.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', () => snapFab(fabSide, fabTop, false), { passive: true });
  }

  aOpen?.addEventListener('click', e => { e.stopPropagation(); toggleA11y(); });
  aClose?.addEventListener('click', closeA11y);

  let a11yTouchDown = null;
  document.addEventListener('pointerdown', e => {
    if (aPop.hidden || Date.now() - a11yOpenedAt < 80) return;
    if (isInsideA11y(e.target)) { a11yTouchDown = null; return; }
    if (e.pointerType === 'touch') {
      a11yTouchDown = { x: e.clientX, y: e.clientY };
    } else {
      closeA11y();
    }
  }, true);

  document.addEventListener('pointerup', e => {
    if (!a11yTouchDown) return;
    const start = a11yTouchDown;
    a11yTouchDown = null;
    if (aPop.hidden || Date.now() - a11yOpenedAt < 80) return;
    if (!isInsideA11y(e.target) && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 14) {
      closeA11y();
    }
  }, true);

  document.addEventListener('click', e => {
    if (aPop.hidden || Date.now() - a11yOpenedAt < 80) return;
    if (!isInsideA11y(e.target)) closeA11y();
  }, true);

  document.getElementById('q-inc').addEventListener('click', () => setScale(scale + 0.08));
  document.getElementById('q-dec').addEventListener('click', () => setScale(scale - 0.08));
  document.getElementById('q-rst').addEventListener('click', () => setScale(1));
  document.getElementById('a-inc').addEventListener('click', () => setScale(scale + 0.08));
  document.getElementById('a-dec').addEventListener('click', () => setScale(scale - 0.08));
  document.getElementById('a11y-reset').addEventListener('click', () => {
    setScale(1);
    sws.forEach(s => { s.checked = false; applyOpt(s.dataset.opt, false); });
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    document.getElementById('a11y-speak').setAttribute('aria-pressed', 'false');
    aStatus.textContent = 'All accessibility settings reset.';
  });
  document.getElementById('a11y-speak').addEventListener('click', e => {
    if (!('speechSynthesis' in window)) return;
    if (window.speechSynthesis.speaking) { window.speechSynthesis.cancel(); e.currentTarget.setAttribute('aria-pressed', 'false'); }
    else {
      const utt = new SpeechSynthesisUtterance(lang === 'bn'
        ? 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়, গণপ্রজাতন্ত্রী বাংলাদেশ সরকার। সর্বশেষ নোটিশ ও ডিজিটাল সেবাসমূহ।'
        : 'Ministry of Primary and Mass Education, Government of Bangladesh. Official notices and digital education services.');
      utt.lang = lang === 'bn' ? 'bn-BD' : 'en-US';
      window.speechSynthesis.speak(utt);
      e.currentTarget.setAttribute('aria-pressed', 'true');
    }
  });

  // Mobile Quick Access Collapsible Dropdown Animation
  const qaBand = document.getElementById('pathways');
  const qaHead = qaBand?.querySelector('.qa-head');
  const qaToggle = document.getElementById('qa-mob-toggle');
  const qaHint = document.getElementById('qa-mob-hint');
  if (qaBand && qaToggle) {
    const syncQaHint = () => {
      const open = qaBand.classList.contains('is-qa-open');
      qaToggle.setAttribute('aria-expanded', String(open));
      if (qaHint) qaHint.textContent = open ? DICT[lang].qa_close : DICT[lang].qa_open;
    };
    const toggleQa = () => {
      qaBand.classList.toggle('is-qa-open');
      syncQaHint();
    };
    qaToggle.addEventListener('click', e => { e.stopPropagation(); toggleQa(); });
    qaHead?.addEventListener('click', e => {
      if (window.innerWidth > 680) return;
      if (e.target.closest('.quick-tabs-wrap, button')) return;
      toggleQa();
    });
    document.getElementById('lang-btn')?.addEventListener('click', () => setTimeout(syncQaHint, 0));
  }

  // Animated Mobile Nav Drawer + Animated Accordion Dropdowns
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
  document.getElementById('mob-open-a11y')?.addEventListener('click', e => { e.stopPropagation(); closeMob(); openA11y(); });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!aPop.hidden) closeA11y();
      if (!mDrawer.hidden) closeMob();
    }
  });

  // Bangladesh National Portal Custom Switcher Dropdowns (Left Header)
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

    const buildTypeItems = (useCheck) => Object.entries(PORTAL_OFFICES).map(([k, v]) => `
      <li class="c-opt ${k === pType ? 'is-selected' : ''}" role="option" aria-selected="${k === pType}" data-pt="${k}" title="${v.label[lang]}">
        <span>${v.label[lang]}</span>${useCheck ? `<span class="c-opt-check" aria-hidden="true">${k === pType ? '✓' : ''}</span>` : '<span class="dd-arr" aria-hidden="true">→</span>'}
      </li>
    `).join('');

    const buildOfficeItems = (useCheck) => offices.map((it, i) => `
      <li class="c-opt ${i === pOfficeIdx ? 'is-selected' : ''}" role="option" aria-selected="${i === pOfficeIdx}" data-po="${i}" title="${it.label[lang]}">
        <span>${it.label[lang]}</span>${useCheck ? `<span class="c-opt-check" aria-hidden="true">${i === pOfficeIdx ? '✓' : ''}</span>` : '<span class="dd-arr" aria-hidden="true">→</span>'}
      </li>
    `).join('');

    [[tMenu, false], [mtMenu, true]].forEach(([menu, useCheck]) => {
      if (!menu) return;
      menu.innerHTML = buildTypeItems(useCheck);
      menu.querySelectorAll('[data-pt]').forEach(li => {
        li.addEventListener('click', e => {
          e.stopPropagation();
          pType = li.dataset.pt;
          pOfficeIdx = 0;
          renderPortalSwitcher();
          closePortalMenus();
        });
      });
    });

    [[oMenu, false], [moMenu, true]].forEach(([menu, useCheck]) => {
      if (!menu) return;
      menu.innerHTML = buildOfficeItems(useCheck);
      menu.querySelectorAll('[data-po]').forEach(li => {
        li.addEventListener('click', e => {
          e.stopPropagation();
          pOfficeIdx = Number(li.dataset.po);
          renderPortalSwitcher();
          closePortalMenus();
        });
      });
    });
  };

  const togglePortalSel = (wrap, btn, menu) => {
    const wasOpen = wrap.classList.contains('is-open');
    closePortalMenus();
    if (!wasOpen) {
      wrap.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      menu.hidden = false;
    }
  };
  const openSelectedPortal = () => {
    const target = PORTAL_OFFICES[pType].items[pOfficeIdx];
    if (target?.url) window.open(target.url, '_blank', 'noopener');
  };

  window.renderPortalSwitcher();
  [[tWrap, tBtn, tMenu], [oWrap, oBtn, oMenu], [mtWrap, mtBtn, mtMenu], [moWrap, moBtn, moMenu]].forEach(([w, b, m]) => {
    if (!w || !b || !m) return;
    b.addEventListener('click', e => { e.stopPropagation(); togglePortalSel(w, b, m); });
  });
  document.addEventListener('click', closePortalMenus);
  goBtn?.addEventListener('click', openSelectedPortal);
  mGoBtn?.addEventListener('click', openSelectedPortal);

  // Hero KPI Analog Odometer Drum Counter (digits roll upward; last digit settles very slowly)
  const counterEls = Array.from(document.querySelectorAll('[data-count-to]'));
  const EN_DIGITS = '0123456789';
  const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
  const toLocaleDigit = d => (lang === 'bn' ? BN_DIGITS[d] : EN_DIGITS[d]);
  const formatCount = n => n.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US');

  function buildOdometer(el, animate) {
    const target = Number(el.dataset.countTo);
    const rawSuffix = el.dataset.countSuffix || '';
    const suffix = lang === 'bn' ? rawSuffix.replace('Districts', 'জেলা') : rawSuffix;
    const finalStr = `${formatCount(target)}${suffix}`;
    el.setAttribute('aria-label', finalStr);

    if (!animate) {
      el.textContent = finalStr;
      return;
    }

    const numChars = Array.from(formatCount(target));
    const digitPositions = numChars.reduce((acc, ch, idx) => {
      if (EN_DIGITS.includes(ch) || BN_DIGITS.includes(ch)) acc.push(idx);
      return acc;
    }, []);
    const totalDigits = digitPositions.length;
    const reelsToRoll = [];

    const wrap = document.createElement('span');
    wrap.className = 'odo';
    wrap.setAttribute('aria-hidden', 'true');

    numChars.forEach((ch, charIdx) => {
      const enIdx = EN_DIGITS.indexOf(ch);
      const bnIdx = BN_DIGITS.indexOf(ch);
      const digitVal = enIdx !== -1 ? enIdx : bnIdx;

      if (digitVal === -1) {
        const sep = document.createElement('span');
        sep.className = 'odo-sep';
        sep.textContent = ch;
        wrap.appendChild(sep);
        return;
      }

      const dOrder = digitPositions.indexOf(charIdx);
      const isLast = dOrder === totalDigits - 1;
      const isSecondLast = dOrder === totalDigits - 2;
      // Progressive mechanical revolutions: leading digits settle early, rightmost rolls extra cycles
      const extraCycles = dOrder === 0 ? 0 : dOrder < totalDigits - 2 ? 1 : 2;
      const totalSteps = extraCycles * 10 + (digitVal === 0 && extraCycles === 0 ? 10 : digitVal);

      const col = document.createElement('span');
      col.className = 'odo-col';
      const reel = document.createElement('span');
      reel.className = 'odo-reel';

      for (let s = 0; s <= totalSteps; s++) {
        const span = document.createElement('span');
        span.className = 'odo-digit';
        span.textContent = toLocaleDigit(s % 10);
        reel.appendChild(span);
      }

      col.appendChild(reel);
      wrap.appendChild(col);

      const duration = isLast
        ? 1650
        : isSecondLast
          ? 1750
          : 1000 + dOrder * 240;
      const easing = isLast
        ? 'cubic-bezier(0.22, 0.65, 0.35, 1)'
        : 'cubic-bezier(0.18, 0.88, 0.24, 1)';
      reelsToRoll.push({ reel, totalSteps, duration, easing, isLast });
    });

    if (suffix) {
      const suffixEl = document.createElement('span');
      suffixEl.className = 'odo-sep';
      suffixEl.textContent = suffix;
      wrap.appendChild(suffixEl);
    }

    el.innerHTML = '';
    el.appendChild(wrap);

    // Trigger upward drum roll; last digit does a 2-stage mechanical settle (last 2 digits creep very slowly)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        reelsToRoll.forEach(({ reel, totalSteps, duration, easing, isLast }) => {
          if (isLast && totalSteps >= 2) {
            const fastSteps = totalSteps - 2;
            reel.style.transition = `transform ${duration}ms ${easing}`;
            reel.style.transform = `translateY(-${fastSteps * 1.2}em)`;
            reel.addEventListener('transitionend', () => {
              // Stage 2: very slow, tactile crawl for the final 2 digits so the user clearly detects it stopping
              reel.style.transition = 'transform 1650ms cubic-bezier(0.16, 0.84, 0.28, 1)';
              reel.style.transform = `translateY(-${totalSteps * 1.2}em)`;
            }, { once: true });
          } else {
            reel.style.transition = `transform ${duration}ms ${easing}`;
            reel.style.transform = `translateY(-${totalSteps * 1.2}em)`;
          }
        });
      });
    });
  }

  window.syncHeroCounters = function syncHeroCounters() {
    counterEls.forEach(el => buildOdometer(el, false));
  };

  if (counterEls.length) {
    // Render figures immediately so the animated schoolhouse SVG remains the sole hero motion focal point
    counterEls.forEach(el => buildOdometer(el, false));
  }

  // Emergency Contacts Inline Expand (all 20 additional official helplines from live mopme.gov.bd)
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
  const helpToggle = document.getElementById('help-toggle');
  const helpMoreList = document.getElementById('help-more-list');
  const mobHelpMoreList = document.getElementById('mob-help-more-list');
  let helpExpanded = false;

  window.renderMoreHelplines = function renderMoreHelplines() {
    const extraHtml = MORE_HELPLINES.map(h => {
      const dial = lang === 'bn' ? h.bnNum : h.num;
      const tip = (lang === 'bn' ? `কল করুন ${dial} — ${h.bn}` : `Call ${dial} — ${h.en}`).replace(/"/g, '&quot;');
      return `
      <li>
        <a href="tel:${h.num}" class="help-more-row" title="${tip}" aria-label="${tip}">
          <span>${h[lang]}</span>
          <span class="mono help-more-num">${dial}</span>
        </a>
      </li>
    `;
    }).join('');
    if (helpMoreList) helpMoreList.innerHTML = extraHtml;
    if (mobHelpMoreList) {
      const core = [
        { num: '333', bnNum: '৩৩৩', en: 'Govt Info & Services', bn: 'সরকারি তথ্য ও সেবা', urgent: false },
        { num: '999', bnNum: '৯৯৯', en: 'National Emergency', bn: 'জাতীয় জরুরি সেবা', urgent: true },
        { num: '102', bnNum: '১০২', en: 'Fire Service', bn: 'ফায়ার সার্ভিস', urgent: true },
      ];
      const coreHtml = core.map(h => {
        const dial = lang === 'bn' ? h.bnNum : h.num;
        const tip = (lang === 'bn' ? `কল করুন ${dial} — ${h.bn}` : `Call ${dial} — ${h.en}`).replace(/"/g, '&quot;');
        return `
        <li>
          <a href="tel:${h.num}" class="help-more-row" title="${tip}" aria-label="${tip}">
            <span>${h[lang]}</span>
            <span class="mono help-more-num ${h.urgent ? 'is-urgent' : ''}">${dial}</span>
          </a>
        </li>
      `;
      }).join('');
      mobHelpMoreList.innerHTML = coreHtml + extraHtml;
    }
    if (helpToggle) {
      const lbl = helpToggle.querySelector('span');
      if (lbl) lbl.textContent = helpExpanded ? DICT[lang].help_less : DICT[lang].help_all;
      helpToggle.title = helpExpanded
        ? (lang === 'bn' ? 'অতিরিক্ত জরুরি নম্বরগুলো লুকান' : 'Collapse emergency helpline list')
        : (lang === 'bn' ? 'সকল ২৩টি জাতীয় জরুরি নম্বর দেখুন' : 'Show all 23 national emergency helpline numbers');
    }
  };

  if (helpToggle && helpMoreList) {
    window.renderMoreHelplines();
    helpToggle.addEventListener('click', () => {
      helpExpanded = !helpExpanded;
      helpMoreList.hidden = !helpExpanded;
      helpToggle.setAttribute('aria-expanded', String(helpExpanded));
      window.renderMoreHelplines();
    });
  }

  // Header Hero-Color Grab Effect: trigger the instant the green hero image section ends
  const navbarEl = document.querySelector('.navbar');
  const heroGreenEl = document.querySelector('.civic-hero > .hero-grid') || document.querySelector('.civic-hero');
  if (navbarEl && heroGreenEl) {
    const syncNavbarTheme = () => {
      const heroBottom = heroGreenEl.getBoundingClientRect().bottom;
      const navH = navbarEl.offsetHeight || 52;
      navbarEl.classList.toggle('is-scrolled', heroBottom <= navH + 2);
    };
    window.addEventListener('scroll', syncNavbarTheme, { passive: true });
    window.addEventListener('resize', syncNavbarTheme, { passive: true });
    syncNavbarTheme();
  }

  // Ministry Activities & Photo Gallery — Smooth Auto-Sliding Right-to-Left Carousel (with touch swipe & offscreen auto-pause)
  const GALLERY_SLIDES = [
    {
      src: 'assets/gallery/slide-1.jpg',
      date: { en: '20 Dec 2026', bn: '২০ ডিসেম্বর ২০২৬' },
      tag: { en: 'Curriculum & Learning', bn: 'শিক্ষাক্রম ও শিখন' },
      title: {
        en: 'Coordination meeting on curriculum-aligned sports & learning materials for government primary schools',
        bn: 'সরকারি প্রাথমিক বিদ্যালয়ের শিক্ষার্থীদের শিক্ষাক্রমের সাথে সামঞ্জস্যপূর্ণ ক্রীড়া ও শিখন সামগ্রী চূড়ান্তকরণ সভা',
      },
      desc: {
        en: 'Ministry officials and education partners reviewed quality standards for classroom learning aids and co-curricular sports kits.',
        bn: 'মন্ত্রণালয়ের কর্মকর্তাবৃন্দ ও অংশীজনদের উপস্থিতিতে শ্রেণিকক্ষের শিখন উপকরণ ও ক্রীড়াসামগ্রীর মানদণ্ড পর্যালোচনা করা হয়।',
      },
    },
    {
      src: 'assets/gallery/slide-2.jpg',
      date: { en: '16 Dec 2026', bn: '১৬ ডিসেম্বর ২০২৬' },
      tag: { en: 'National Festival', bn: 'জাতীয় উৎসব' },
      title: {
        en: 'National Primary Education Material & Book Distribution Festival 2027 preparations across Bangladesh',
        bn: 'পাঠ্যপুস্তক বিতরণ উৎসব-২০২৭ উপলক্ষে দেশব্যাপী প্রাথমিক বিদ্যালয়ের প্রস্তুতি কার্যক্রম',
      },
      desc: {
        en: 'Celebration with students, teachers, and parents ensuring timely academic resources for every primary learner nationwide.',
        bn: 'শিক্ষার্থী, শিক্ষক ও অভিভাবকদের অংশগ্রহণে সময়মতো শিক্ষা উপকরণ পৌঁছে দেওয়ার জাতীয় উদ্যোগ।',
      },
    },
    {
      src: 'assets/gallery/slide-3.jpg',
      date: { en: '08 Sep 2026', bn: '০৮ সেপ্টেম্বর ২০২৬' },
      tag: { en: 'National Observance', bn: 'জাতীয় দিবস' },
      title: {
        en: 'International Literacy Day 2026 national observance and discussion seminar in Dhaka',
        bn: 'আন্তর্জাতিক সাক্ষরতা দিবস-২০২৬ উদযাপন ও জাতীয় আলোচনা সভা',
      },
      desc: {
        en: 'Ministry leadership and field officers highlighted non-formal literacy milestones and foundational learning goals.',
        bn: 'মন্ত্রণালয়ের নেতৃত্ব ও মাঠ পর্যায়ের কর্মকর্তাগণ সর্বজনীন সাক্ষরতা ও মৌলিক শিক্ষার অগ্রগতি তুলে ধরেন।',
      },
    },
    {
      src: 'assets/gallery/slide-4.jpg',
      date: { en: '12 Dec 2026', bn: '১২ ডিসেম্বর ২০২৬' },
      tag: { en: 'Student Outreach', bn: 'শিক্ষার্থী কার্যক্রম' },
      title: {
        en: 'Primary students receiving new academic year learning sets at model government primary school',
        bn: 'মডেল সরকারি প্রাথমিক বিদ্যালয়ে শিক্ষার্থীদের মাঝে নতুন শিক্ষাবর্ষের বই ও উপকরণ বিতরণ',
      },
      desc: {
        en: 'Joyful classroom engagement welcoming primary school students into the new academic session.',
        bn: 'আনন্দঘন পরিবেশে নতুন শিক্ষাবর্ষে প্রাথমিক বিদ্যালয়ের শিক্ষার্থীদের স্বাগত জানানো হয়।',
      },
    },
    {
      src: 'assets/gallery/slide-5.jpg',
      date: { en: '08 Sep 2026', bn: '০৮ সেপ্টেম্বর ২০২৬' },
      tag: { en: 'Mass Education', bn: 'গণশিক্ষা কার্যক্রম' },
      title: {
        en: 'International Literacy Day 2026 colorful rally and community awareness programme',
        bn: 'আন্তর্জাতিক সাক্ষরতা দিবস-২০২৬ উপলক্ষে বর্ণাঢ্য র‍্যালি ও জনসচেতনতা কর্মসূচি',
      },
      desc: {
        en: 'Teachers, students, and Bureau of Non-Formal Education (BNFE) representatives joined the nationwide literacy drive.',
        bn: 'শিক্ষক, শিক্ষার্থী ও উপানুষ্ঠানিক শিক্ষা ব্যুরোর প্রতিনিধিগণ দেশব্যাপী সাক্ষরতা অভিযানে অংশগ্রহণ করেন।',
      },
    },
  ];

  const galCard = document.getElementById('gallery-card');
  const galStage = document.getElementById('gal-stage');
  const galTrack = document.getElementById('gal-track');
  const galInfo = galCard?.querySelector('.gal-info');
  const galThumbs = document.getElementById('gal-thumbs');
  const galDots = document.getElementById('gal-dots');
  const galCounter = document.getElementById('gal-counter');
  const galTag = document.getElementById('gal-tag');
  const galDate = document.getElementById('gal-date');
  const galTitle = document.getElementById('gal-caption-title');
  const galDesc = document.getElementById('gal-caption-desc');
  const galProgress = document.getElementById('gal-progress-bar');
  const galPrev = document.getElementById('gal-prev');
  const galNext = document.getElementById('gal-next');
  const galPause = document.getElementById('gal-pause');

  if (galCard && galTrack && GALLERY_SLIDES.length) {
    const N = GALLERY_SLIDES.length;
    // Render slides + seamless clone of slide 0 at end for smooth right-to-left loop
    const allSlides = [...GALLERY_SLIDES, GALLERY_SLIDES[0]];
    galTrack.innerHTML = allSlides.map((s, idx) => {
      const caption = s.title[lang].replace(/"/g, '&quot;');
      return `
      <div class="gal-slide" ${idx === N ? 'aria-hidden="true"' : ''}>
        <img src="${s.src}" alt="${caption}" title="${caption}" width="1000" height="666" decoding="async">
      </div>
    `;
    }).join('');

    galThumbs.innerHTML = GALLERY_SLIDES.map((s, i) => {
      const caption = s.title[lang].replace(/"/g, '&quot;');
      const thumbAlt = `${lang === 'bn' ? 'ছবি' : 'Photo'} ${i + 1}: ${caption}`;
      return `
      <button type="button" class="gal-thumb ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="${thumbAlt}" title="${caption}" data-gal-idx="${i}">
        <img src="${s.src}" alt="${thumbAlt}" title="${caption}" width="120" height="75" loading="lazy">
      </button>
    `;
    }).join('');

    galDots.innerHTML = GALLERY_SLIDES.map((s, i) => {
      const caption = s.title[lang].replace(/"/g, '&quot;');
      return `
      <button type="button" class="gal-dot ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="${lang === 'bn' ? 'স্লাইড' : 'Slide'} ${i + 1}: ${caption}" title="${caption}" data-gal-idx="${i}"></button>
    `;
    }).join('');

    let gIdx = 0;
    let userPaused = false;
    let hovered = false;
    let inView = true;
    let timerId = 0;

    const pad2 = n => {
      const s = String(n).padStart(2, '0');
      return lang === 'bn' ? s.replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[Number(d)]) : s;
    };

    function restartProgress() {
      if (!galProgress) return;
      galProgress.classList.remove('is-running');
      void galProgress.offsetWidth;
      if (!userPaused && !document.documentElement.classList.contains('a11y-lite-mode')) {
        galProgress.classList.add('is-running');
      }
    }

    function syncMeta(logicalIdx, animateFade = true) {
      const item = GALLERY_SLIDES[logicalIdx];
      const updateText = () => {
        if (galCounter) galCounter.textContent = `${pad2(logicalIdx + 1)} / ${pad2(N)}`;
        if (galTag) galTag.textContent = item.tag[lang];
        if (galDate) galDate.textContent = item.date[lang];
        if (galTitle) galTitle.textContent = item.title[lang];
        if (galDesc) galDesc.textContent = item.desc[lang];
      };
      if (animateFade && galInfo) {
        galInfo.classList.add('is-switching');
        setTimeout(() => { updateText(); galInfo.classList.remove('is-switching'); }, 130);
      } else {
        updateText();
      }
      galThumbs.querySelectorAll('[data-gal-idx]').forEach(b => {
        const active = Number(b.dataset.galIdx) === logicalIdx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      galDots.querySelectorAll('[data-gal-idx]').forEach(b => {
        const active = Number(b.dataset.galIdx) === logicalIdx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    }

    function goTo(nextIdx, smooth = true) {
      gIdx = nextIdx;
      galTrack.classList.toggle('no-anim', !smooth);
      galTrack.style.transform = `translateX(-${gIdx * 100}%)`;
      if (!smooth) void galTrack.offsetWidth;
      syncMeta(gIdx % N, smooth);
      restartProgress();
    }

    function scheduleAuto() {
      clearInterval(timerId);
      timerId = setInterval(() => {
        if (userPaused || hovered || !inView || document.documentElement.classList.contains('a11y-lite-mode')) return;
        goTo(gIdx + 1, true);
      }, 4500);
    }

    galTrack.addEventListener('transitionend', () => {
      if (gIdx === N) {
        galTrack.classList.add('no-anim');
        gIdx = 0;
        galTrack.style.transform = 'translateX(0%)';
        void galTrack.offsetWidth;
        galTrack.classList.remove('no-anim');
      }
    });

    galNext?.addEventListener('click', () => { goTo(gIdx >= N ? 1 : gIdx + 1, true); scheduleAuto(); });
    galPrev?.addEventListener('click', () => { goTo(gIdx <= 0 ? N - 1 : gIdx - 1, true); scheduleAuto(); });
    galPause?.addEventListener('click', () => {
      userPaused = !userPaused;
      galCard.classList.toggle('is-paused', userPaused);
      galPause.setAttribute('aria-pressed', String(userPaused));
      const pauseLbl = userPaused
        ? (lang === 'bn' ? 'স্লাইডশো চালু করুন' : 'Play photo slideshow')
        : (lang === 'bn' ? 'স্লাইডশো বিরতি দিন' : 'Pause photo slideshow');
      galPause.setAttribute('aria-label', pauseLbl);
      galPause.title = pauseLbl;
      document.getElementById('gal-ic-pause')?.toggleAttribute('hidden', userPaused);
      document.getElementById('gal-ic-play')?.toggleAttribute('hidden', !userPaused);
      if (!userPaused) restartProgress();
    });

    galCard.addEventListener('click', e => {
      const btn = e.target.closest('[data-gal-idx]');
      if (!btn) return;
      goTo(Number(btn.dataset.galIdx), true);
      scheduleAuto();
    });

    galCard.addEventListener('mouseenter', () => { hovered = true; });
    galCard.addEventListener('mouseleave', () => { hovered = false; });

    // Finger-tracking swipe support across the gallery card (especially mobile)
    attachCarouselSwipe({
      el: galCard,
      track: galTrack,
      isEnabled: () => true,
      getIndex: () => gIdx,
      onPause: p => { hovered = p; },
      onNext: () => { goTo(gIdx >= N ? 1 : gIdx + 1, true); scheduleAuto(); },
      onPrev: () => { goTo(gIdx <= 0 ? N - 1 : gIdx - 1, true); scheduleAuto(); },
      onSnapBack: () => { goTo(gIdx, true); },
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        inView = entries[0].isIntersecting;
      }, { threshold: 0.1 }).observe(galCard);
    }

    window.syncGalleryLang = () => {
      syncMeta(gIdx % N, false);
      galTrack.querySelectorAll('.gal-slide img').forEach((img, idx) => {
        const cap = GALLERY_SLIDES[idx % N].title[lang];
        img.alt = cap;
        img.title = cap;
      });
      galThumbs.querySelectorAll('[data-gal-idx]').forEach(btn => {
        const i = Number(btn.dataset.galIdx);
        const cap = GALLERY_SLIDES[i].title[lang];
        const thumbAlt = `${lang === 'bn' ? 'ছবি' : 'Photo'} ${i + 1}: ${cap}`;
        btn.title = cap;
        btn.setAttribute('aria-label', thumbAlt);
        const img = btn.querySelector('img');
        if (img) { img.alt = thumbAlt; img.title = cap; }
      });
      galDots.querySelectorAll('[data-gal-idx]').forEach(btn => {
        const i = Number(btn.dataset.galIdx);
        const cap = GALLERY_SLIDES[i].title[lang];
        btn.title = cap;
        btn.setAttribute('aria-label', `${lang === 'bn' ? 'স্লাইড' : 'Slide'} ${i + 1}: ${cap}`);
      });
      if (galPause) {
        const pauseLbl = userPaused
          ? (lang === 'bn' ? 'স্লাইডশো চালু করুন' : 'Play photo slideshow')
          : (lang === 'bn' ? 'স্লাইডশো বিরতি দিন' : 'Pause photo slideshow');
        galPause.setAttribute('aria-label', pauseLbl);
        galPause.title = pauseLbl;
      }
    };
    syncMeta(0, false);
    restartProgress();
    scheduleAuto();
  }
});
