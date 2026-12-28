// Real bilingual datasets reused from MOPME portal (EN + বাংলা)
// Single source of truth for mopme-v2/index.html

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

const BIOS = [
  { name: 'Dr. A N M Ehsanul Hoque Milon', role: { en: 'Honorable Minister', bn: 'মাননীয় মন্ত্রী' }, bio: { en: 'Leads national policy for 65,566+ government primary schools, universal literacy, and primary education modernization across Bangladesh.', bn: 'দেশের ৬৫,৫৬৬টিরও বেশি সরকারি প্রাথমিক বিদ্যালয়ের নীতি-নির্ধারণ, সর্বজনীন সাক্ষরতা ও প্রাথমিক শিক্ষার মানোন্নয়নে নেতৃত্ব দিচ্ছেন।' } },
  { name: 'Mr. Bobby Hajjaj', role: { en: 'Honorable State Minister', bn: 'মাননীয় প্রতিমন্ত্রী' }, bio: { en: 'Supports primary curriculum modernization, teacher capacity building, and inclusive digital education delivery.', bn: 'প্রাথমিক শিক্ষাক্রম আধুনিকায়ন, শিক্ষকদের দক্ষতা উন্নয়ন এবং অন্তর্ভুক্তিমূলক ডিজিটাল শিক্ষা নিশ্চিতে কাজ করছেন।' } },
  { name: 'Md. Daud Miah ndc', role: { en: 'Secretary', bn: 'সচিব' }, bio: { en: 'Oversees ministry administration, PEDP-4 implementation, and field-level primary education governance nationwide.', bn: 'মন্ত্রণালয়ের প্রশাসনিক কার্যক্রম, পিইডিপি-৪ বাস্তবায়ন এবং মাঠ পর্যায়ের প্রাথমিক শিক্ষা ব্যবস্থাপনা তদারকি করছেন।' } },
];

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

const SUBORDINATE_AGENCIES = [
  { code: 'DPE', url: 'https://dpe.gov.bd/', en: 'Directorate of Primary Education (DPE)', bn: 'প্রাথমিক শিক্ষা অধিদপ্তর (DPE)', desc: { en: '65,566+ government primary schools & field offices', bn: '৬৫,৫৬৬+ সরকারি প্রাথমিক বিদ্যালয় ও মাঠ অফিস' } },
  { code: 'BNFE', url: 'https://bnfe.gov.bd/', en: 'Bureau of Non-Formal Education (BNFE)', bn: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো (BNFE)', desc: { en: 'Universal adult literacy & non-formal learning', bn: 'সর্বজনীন সাক্ষরতা ও উপানুষ্ঠানিক শিক্ষা' } },
  { code: 'NAPE', url: 'https://nape.gov.bd/', en: 'National Academy for Primary Education (NAPE)', bn: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (NAPE)', desc: { en: 'Teacher training, research & PTI curriculum', bn: 'শিক্ষক প্রশিক্ষণ, গবেষণা ও পিটিআই শিক্ষাক্রম' } },
  { code: 'CPEIMU', url: 'https://cpeimu.gov.bd/', en: 'Compulsory Primary Education Unit (CPEIMU)', bn: 'বাধ্যতামূলক প্রাথমিক শিক্ষা বাস্তবায়ন ইউনিট (CPEIMU)', desc: { en: 'Monitoring compulsory primary education nationwide', bn: 'সারাদেশে বাধ্যতামূলক প্রাথমিক শিক্ষা পরিবীক্ষণ' } },
  { code: 'SKT', url: 'https://skt.gov.bd/', en: 'Shishu Kollyan Trust (SKT)', bn: 'শিশু কল্যাণ ট্রাস্ট (SKT)', desc: { en: 'Primary schools for underprivileged working children', bn: 'সুবিধাবঞ্চিত ও শ্রমজীবী শিশুদের প্রাথমিক শিক্ষা' } },
];

const CORE_HELPLINES = [
  { num: '333', bnNum: '৩৩৩', en: 'Govt Info & Services', bn: 'সরকারি তথ্য ও সেবা', urgent: false },
  { num: '999', bnNum: '৯৯৯', en: 'National Emergency', bn: 'জাতীয় জরুরি সেবা', urgent: true },
  { num: '102', bnNum: '১০২', en: 'Fire Service', bn: 'ফায়ার সার্ভিস', urgent: true },
];
