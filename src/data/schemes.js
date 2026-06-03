/**
 * West Bengal Government Schemes Data
 * --------------------------------------
 * Updated: June 2026 — Post–BJP Election Victory
 * Government: BJP-led, Chief Minister: Suvendu Adhikari
 * Sworn in: May 9, 2026 | First Cabinet: May 11, 2026
 *
 * Key policy shifts:
 *  - Lakshmir Bhandar replaced by Annapurna Bhandar (₹3,000/month, from June 1 2026)
 *  - Swasthya Sathi replaced by Ayushman Bharat PM-JAY (from May 11, 2026)
 *  - SVMCM revived as Vivekananda Merit Scholarship Yojana
 *  - Central schemes now active in WB: PM Fasal Bima Yojana, PM Vishwakarma,
 *    Beti Bachao Beti Padhao, Ujjwala Yojana 3.0, PM-Kisan convergence with Krishak Bandhu
 *  - BJP manifesto (Bhoroshar Shopoth) commits ₹3,000/month also for unemployed youth
 *    and enhanced pension for seniors/widows
 *
 * To add a new scheme, append a new object to the schemes array.
 * To edit a scheme, modify its properties below.
 * Each scheme must include a unique `id` and `slug`.
 */

export const categories = [
  { key: "Agriculture", icon: "🌾", color: "from-emerald-500 to-green-600" },
  { key: "Education", icon: "🎓", color: "from-blue-500 to-indigo-600" },
  { key: "Healthcare", icon: "🏥", color: "from-rose-500 to-red-600" },
  { key: "Housing", icon: "🏠", color: "from-amber-500 to-orange-600" },
  { key: "Women Welfare", icon: "👩", color: "from-pink-500 to-fuchsia-600" },
  { key: "Employment", icon: "💼", color: "from-cyan-500 to-sky-600" },
  { key: "Scholarships", icon: "📚", color: "from-violet-500 to-purple-600" },
  { key: "Senior Citizens", icon: "👴", color: "from-teal-500 to-emerald-600" },
  { key: "Entrepreneurship", icon: "🚀", color: "from-orange-500 to-red-500" },
  { key: "Financial Assistance", icon: "💰", color: "from-yellow-500 to-amber-600" },
  { key: "Minority Affairs", icon: "🤝", color: "from-indigo-500 to-blue-700" },
  { key: "Rural Development", icon: "🌳", color: "from-lime-500 to-green-600" },
  { key: "Skill Development", icon: "🛠️", color: "from-slate-500 to-gray-700" },
  { key: "Central Schemes", icon: "🇮🇳", color: "from-saffron-500 to-orange-700" },
];

export const departments = [
  "Department of Women and Child Development",
  "Department of Agriculture",
  "Department of Education",
  "Department of Health and Family Welfare",
  "Department of Housing",
  "Department of Labour",
  "Department of Higher Education",
  "Department of Pension & Social Welfare",
  "Department of MSME & Textiles",
  "Department of Finance",
  "Department of Minority Affairs",
  "Department of Panchayats & Rural Development",
  "Department of Technical Education & Skill Development",
  "Department of Backward Classes Welfare",
  "Ministry of Health & Family Welfare (Central)", // newly active in WB
  "Ministry of Agriculture & Farmers Welfare (Central)", // newly active in WB
  "Ministry of Skill Development & Entrepreneurship (Central)", // newly active in WB
];

export const schemes = [
  // ─────────────────────────────────────────────────────────────────────────────
  // ID 1 — REPLACED: Lakshmir Bhandar → Annapurna Bhandar
  // Official Notification No. 2411-WCD/O/AB-4/2026 | Live from June 1, 2026
  // Portal socialsecurity.wb.gov.in formally renamed to Annapurna Yojana Portal (May 18, 2026)
  // Existing Lakshmir Bhandar beneficiaries auto-migrated; no fresh application needed.
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 1,
    slug: "annapurna-bhandar",
    name: "Annapurna Bhandar",
    shortDescription:
      "Upgraded monthly income support of ₹3,000 for women — replaces Lakshmir Bhandar from June 1, 2026.",
    description:
      "Annapurna Bhandar (also referred to as Annapurna Yojana) is the BJP government's flagship women's welfare scheme, announced at the first Cabinet meeting under Chief Minister Suvendu Adhikari on May 11, 2026. It formally replaces the previous government's Lakshmir Bhandar scheme. A uniform ₹3,000 per month is transferred to all eligible women via Aadhaar-linked DBT — removing the earlier caste-based differential and the mandatory Swasthya Sathi card requirement. Existing Lakshmir Bhandar beneficiaries are automatically migrated and will begin receiving ₹3,000 from June 1, 2026 without a fresh application.",
    category: "Women Welfare",
    department: "Department of Women and Child Development",
    benefits: [
      "₹3,000 per month for ALL eligible women (uniform — no caste-based difference)",
      "Direct Benefit Transfer (DBT) to Aadhaar-linked bank account",
      "No Swasthya Sathi card requirement (removed)",
      "Existing Lakshmir Bhandar beneficiaries auto-migrated from June 1, 2026",
      "Income Certificate now required (new eligibility document)",
    ],
    eligibility: [
      "Female head of family aged 25 to 60 years",
      "Resident of West Bengal",
      "Annual family income below ₹2,50,000",
      "Should not be a government employee or pensioner",
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Bank Passbook (single account)",
      "Income Certificate",
      "Caste Certificate (optional — no differential benefit)",
      "Recent passport-size photograph",
    ],
    applicationMode: "Online/Offline",
    applicationLink: "https://socialsecurity.wb.gov.in/", // portal renamed but URL retained
    officialWebsite: "https://socialsecurity.wb.gov.in/",
    deadline: "2026-12-31",
    importantDates: [
      { label: "Cabinet Approval", date: "2026-05-11" },
      { label: "Portal Renamed", date: "2026-05-18" },
      { label: "Official Notification", date: "2026-05-19" },
      { label: "Scheme Live (DBT starts)", date: "2026-06-01" },
    ],
    featured: true,
    status: "Active",
    thumbnail: "🌸",
    bannerImage: "",
    tags: ["women", "monthly income", "DBT", "flagship", "BJP", "Annapurna"],
    lastUpdated: "2026-06-01",
    replacedScheme: "Lakshmir Bhandar",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 2 — Kanyashree Prakalpa (continuing, under policy review for possible rebrand)
  // Note: BJP's Beti Bachao Beti Padhao is now active in WB in parallel.
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 2,
    slug: "kanyashree-prakalpa",
    name: "Kanyashree Prakalpa",
    shortDescription:
      "Conditional cash transfer scheme to delay marriage and promote girls' education — continuing under review.",
    description:
      "Kanyashree Prakalpa is an internationally awarded conditional cash transfer scheme aimed at improving the well-being of girls by incentivising schooling and delaying marriages until the age of 18. The BJP government has confirmed the scheme continues for 2026-27. The parallel rollout of the Central government's Beti Bachao Beti Padhao (BBBP) programme in West Bengal — now operational for the first time — will complement Kanyashree at the district level. A comprehensive review of possible integration between the two programmes is expected by Q3 2026.",
    category: "Education",
    department: "Department of Women and Child Development",
    benefits: [
      "K1: Annual scholarship of ₹1,000",
      "K2: One-time grant of ₹25,000 at age 18",
      "K3: Monthly stipend for higher studies",
      "Complemented by new Central BBBP benefits at district level",
    ],
    eligibility: [
      "Unmarried girls aged 13 to 18 (K1)",
      "Unmarried girls aged 18 to 19 (K2)",
      "Enrolled in recognized educational institution",
      "Annual family income up to ₹1,20,000",
    ],
    requiredDocuments: [
      "Birth Certificate",
      "School/College ID",
      "Income Certificate",
      "Unmarried Declaration",
      "Bank Account details",
    ],
    applicationMode: "Online",
    applicationLink: "https://wbkanyashree.gov.in/",
    officialWebsite: "https://wbkanyashree.gov.in/",
    deadline: "2026-08-31",
    importantDates: [
      { label: "Application Opens", date: "2026-04-01" },
      { label: "Application Closes", date: "2026-08-31" },
    ],
    featured: true,
    status: "Active",
    thumbnail: "👧",
    bannerImage: "",
    tags: ["girls", "scholarship", "education", "award-winning"],
    lastUpdated: "2026-05-20",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 3 — Krishak Bandhu (continuing + PM-Kisan & PM Fasal Bima Yojana convergence)
  // TMC had blocked PM-Kisan and PMFBY; BJP government has now enabled both in WB.
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 3,
    slug: "krishak-bandhu",
    name: "Krishak Bandhu (New) + PM-Kisan Convergence",
    shortDescription:
      "Assured income support for farmers — now supplemented by PM-Kisan Samman Nidhi and PM Fasal Bima Yojana for the first time in WB.",
    description:
      "Krishak Bandhu continues under the BJP government as the state's own farmer income-support scheme. However, in a major policy shift, Chief Minister Suvendu Adhikari's first cabinet has also officially enabled the Central government's PM-Kisan Samman Nidhi in West Bengal — adding ₹6,000/year from the Centre on top of state benefits. Additionally, the Pradhan Mantri Fasal Bima Yojana (PMFBY), long blocked by the previous TMC government, is now being actively enrolled across all districts for Kharif 2026. Farmers can benefit from all three programmes simultaneously.",
    category: "Agriculture",
    department: "Department of Agriculture",
    benefits: [
      "Krishak Bandhu: Up to ₹10,000/acre/year (state scheme, continuing)",
      "PM-Kisan Samman Nidhi: ₹6,000/year in 3 instalments from Centre (new in WB)",
      "PM Fasal Bima Yojana: Crop loss insurance up to sum insured (new in WB)",
      "Life insurance cover of ₹2,00,000 under Krishak Bandhu",
    ],
    eligibility: [
      "Farmer with cultivable land in West Bengal",
      "Bargadars and registered sharecroppers eligible (Krishak Bandhu)",
      "Aged between 18 and 60 years",
      "Resident of West Bengal",
    ],
    requiredDocuments: [
      "Land records (RoR)",
      "Aadhaar Card (linked to bank for PM-Kisan)",
      "Bank Passbook",
      "Voter ID",
      "Recent photograph",
    ],
    applicationMode: "Offline",
    applicationLink: "https://krishakbandhu.net/",
    officialWebsite: "https://matirkatha.net/",
    deadline: "2026-10-15",
    importantDates: [
      { label: "Kharif Instalment (Krishak Bandhu)", date: "2026-06-01" },
      { label: "PM-Kisan 1st Instalment (WB)", date: "2026-06-15" },
      { label: "PMFBY Kharif 2026 Enrollment Starts", date: "2026-06-10" },
      { label: "Rabi Instalment (Krishak Bandhu)", date: "2026-10-01" },
    ],
    featured: true,
    status: "Active",
    thumbnail: "🌾",
    bannerImage: "",
    tags: ["farmers", "agriculture", "insurance", "DBT", "PM-Kisan", "PMFBY"],
    lastUpdated: "2026-05-25",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 4 — REPLACED: Swasthya Sathi → Ayushman Bharat PM-JAY
  // Cabinet decision: May 11, 2026. Swasthya Sathi being phased out.
  // Note: Coverage is targeted (BPL/lower income), not near-universal like Swasthya Sathi.
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 4,
    slug: "ayushman-bharat-pmjay-wb",
    name: "Ayushman Bharat PM-JAY (West Bengal)",
    shortDescription:
      "Central health insurance of ₹5 lakh per family — now active in WB, replacing Swasthya Sathi.",
    description:
      "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) was approved for West Bengal at the BJP government's first Cabinet meeting on May 11, 2026, ending years of Central-state policy deadlock. West Bengal had been the only state in India not implementing this scheme. AB PM-JAY provides cashless health cover of ₹5 lakh per annum per family at empanelled hospitals across India (not just WB). Swasthya Sathi is being phased out in parallel; existing Swasthya Sathi cardholders will transition to Ayushman cards. Note: Unlike Swasthya Sathi's near-universal coverage, AB PM-JAY is targeted at BPL and economically weaker section families as per SECC data, meaning some households covered under Swasthya Sathi may not qualify.",
    category: "Healthcare",
    department: "Ministry of Health & Family Welfare (Central)",
    benefits: [
      "Cashless hospitalization up to ₹5,00,000 per family per year",
      "Valid across 25,000+ empanelled hospitals PAN India (not just WB)",
      "Covers secondary and tertiary care with no cap per hospitalization",
      "No premium from beneficiary — funded by Centre (60%) and State (40%)",
      "Portable: usable in any state, unlike Swasthya Sathi",
    ],
    eligibility: [
      "Families listed in SECC 2011 database (BPL/deprived categories)",
      "No income limit beyond SECC criteria",
      "Family-floater policy",
      "Residents of West Bengal (Swasthya Sathi cardholders being migrated)",
    ],
    requiredDocuments: [
      "Aadhaar Card of all members",
      "Ration Card / SECC documentation",
      "Existing Swasthya Sathi card (for transitioning beneficiaries)",
      "Address proof",
    ],
    applicationMode: "Online/Offline",
    applicationLink: "https://pmjay.gov.in/",
    officialWebsite: "https://pmjay.gov.in/",
    deadline: "",
    importantDates: [
      { label: "Cabinet Approval (WB)", date: "2026-05-11" },
      { label: "Enrollment Drive Begins", date: "2026-06-01" },
    ],
    featured: true,
    status: "Active",
    thumbnail: "🏥",
    bannerImage: "",
    tags: ["health", "insurance", "cashless", "central", "Ayushman", "PMJAY"],
    lastUpdated: "2026-05-25",
    replacedScheme: "Swasthya Sathi",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 5 — Banglar Bari (continuing, likely aligned with PMAY)
  // BJP has committed to full PMAY implementation in WB; convergence expected.
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 5,
    slug: "banglar-bari",
    name: "Banglar Bari + PMAY Convergence",
    shortDescription:
      "Pucca house construction assistance — now supplemented by PM Awas Yojana (Gramin) for additional coverage.",
    description:
      "Banglar Bari Prakalpa continues for existing state beneficiaries. In parallel, the BJP government is enrolling eligible homeless families under the Pradhan Mantri Awas Yojana – Gramin (PMAY-G), which had been under-implemented in West Bengal under the previous government. Families not covered under the state scheme may now apply under PMAY-G for central assistance. Instalments continue to be released after geo-tagged construction verification.",
    category: "Housing",
    department: "Department of Housing",
    benefits: [
      "₹1,20,000 financial assistance — plain area (state scheme)",
      "₹1,30,000 for hilly/difficult areas (state scheme)",
      "PMAY-G: ₹1,20,000 (plain) / ₹1,30,000 (hills) from Centre (new avenue)",
      "Released in 3 instalments via DBT",
      "Includes toilet construction grant",
    ],
    eligibility: [
      "Homeless or kutcha-house resident",
      "Annual family income below ₹1,20,000",
      "PMAY-G: as per Awaas+ survey listing",
    ],
    requiredDocuments: [
      "BPL/Income Certificate",
      "Land ownership document",
      "Aadhaar & Voter ID",
      "Bank passbook",
    ],
    applicationMode: "Offline",
    applicationLink: "https://pmayg.nic.in/",
    officialWebsite: "https://wb.gov.in/",
    deadline: "2026-09-30",
    importantDates: [
      { label: "PMAY-G Enrollment Drive", date: "2026-06-15" },
    ],
    featured: false,
    status: "Active",
    thumbnail: "🏠",
    bannerImage: "",
    tags: ["housing", "rural", "BPL", "PMAY"],
    lastUpdated: "2026-05-22",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 6 — Yuvashree Arpan (continuing)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 6,
    slug: "yuvashree-arpan",
    name: "Yuvashree Arpan",
    shortDescription:
      "Self-employment capital grant of ₹1,00,000 for ITI/Polytechnic-passed youth.",
    description:
      "Yuvashree Arpan provides one-time financial assistance of ₹1,00,000 to ITI/Polytechnic-passed youth to start micro enterprises. The scheme continues under the new government with enhanced focus on PM Vishwakarma Yojana dovetailing for artisan-category beneficiaries. Youth in manufacturing, handicraft and allied trades are encouraged to apply under both programmes.",
    category: "Entrepreneurship",
    department: "Department of Technical Education & Skill Development",
    benefits: [
      "One-time grant of ₹1,00,000",
      "Skill enhancement workshops",
      "Hand-holding for first 12 months",
      "Linkage with marketing networks",
      "PM Vishwakarma Yojana available in parallel for artisan trades (new)",
    ],
    eligibility: [
      "ITI / Polytechnic pass-outs",
      "Aged 18 to 45 years",
      "Resident of West Bengal",
      "Should not be a regular employee",
    ],
    requiredDocuments: [
      "ITI/Polytechnic Certificate",
      "Project Report",
      "Aadhaar & PAN",
      "Bank Account details",
    ],
    applicationMode: "Online",
    applicationLink: "https://wbsdtw.in/",
    officialWebsite: "https://wbsdtw.in/",
    deadline: "2026-12-31",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "🚀",
    bannerImage: "",
    tags: ["youth", "self-employment", "MSME"],
    lastUpdated: "2026-05-18",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 7 — Sikshashree Scholarship (continuing)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 7,
    slug: "sikshashree",
    name: "Sikshashree Scholarship",
    shortDescription:
      "Pre-matric scholarship for SC/ST students from Class V to VIII.",
    description:
      "Sikshashree provides scholarship and book grant to SC and ST students of Class V to VIII studying in government and aided schools. The scheme continues under the new government. SC/ST students are additionally now eligible for Central pre-matric scholarship top-ups that were partially blocked under the previous administration.",
    category: "Scholarships",
    department: "Department of Backward Classes Welfare",
    benefits: [
      "Annual scholarship of ₹800 (Class V-VIII)",
      "Book grant of ₹500 per annum",
      "Direct credit to student's account",
      "Central pre-matric scholarship top-up now available (new)",
    ],
    eligibility: [
      "SC/ST student in Class V to VIII",
      "Studying in West Bengal govt/aided school",
      "Minimum 60% attendance",
    ],
    requiredDocuments: [
      "Caste Certificate",
      "School Bonafide",
      "Aadhaar Card",
      "Bank Passbook (joint with guardian)",
    ],
    applicationMode: "Online",
    applicationLink: "https://www.wbbcdev.gov.in/",
    officialWebsite: "https://www.wbbcdev.gov.in/",
    deadline: "2026-11-30",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "📘",
    bannerImage: "",
    tags: ["SC", "ST", "students", "scholarship"],
    lastUpdated: "2026-05-20",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 8 — Rupashree Prakalpa (continuing)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 8,
    slug: "rupashree-prakalpa",
    name: "Rupashree Prakalpa",
    shortDescription:
      "One-time financial assistance of ₹25,000 for marriage of poor adult girls.",
    description:
      "Rupashree Prakalpa continues under the BJP government for economically stressed families' adult daughters. The grant is released into the bank account of the girl prior to the date of marriage. The scheme is being reviewed for possible income eligibility enhancement in the 2026-27 budget.",
    category: "Women Welfare",
    department: "Department of Women and Child Development",
    benefits: [
      "One-time grant of ₹25,000",
      "Directly transferred to girl's account",
      "Released before marriage date",
    ],
    eligibility: [
      "Unmarried adult girl (18+) about to marry",
      "Annual family income up to ₹1,50,000",
      "First marriage of the girl",
      "Resident of West Bengal",
    ],
    requiredDocuments: [
      "Age proof",
      "Income Certificate",
      "Wedding card/declaration",
      "Aadhaar & Bank Passbook",
    ],
    applicationMode: "Online",
    applicationLink: "https://wbrupashree.gov.in/",
    officialWebsite: "https://wbrupashree.gov.in/",
    deadline: "",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "💍",
    bannerImage: "",
    tags: ["women", "marriage", "one-time grant"],
    lastUpdated: "2026-05-18",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 9 — Jai Johar Pension (continuing, enhancement under review)
  // BJP manifesto promised ₹3,000/month pension for all seniors/widows.
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 9,
    slug: "jai-johar",
    name: "Jai Johar Pension",
    shortDescription:
      "Monthly old-age pension for Scheduled Tribe senior citizens — enhancement to ₹3,000/month under review per BJP manifesto.",
    description:
      "Jai Johar provides monthly pension to Scheduled Tribe senior citizens aged 60+ residing in West Bengal. The BJP manifesto (Bhoroshar Shopoth) committed to raising the pension amount to ₹3,000/month for all elderly and widows; the enhancement notification for existing Jai Johar beneficiaries is currently under review by the Finance Department and expected to be notified in Q3 2026.",
    category: "Senior Citizens",
    department: "Department of Pension & Social Welfare",
    benefits: [
      "₹1,000 per month (current — enhancement to ₹3,000 under review)",
      "DBT to Aadhaar-linked account",
      "Lifetime benefit",
    ],
    eligibility: [
      "Scheduled Tribe (ST) individual",
      "Aged 60 years or above",
      "Resident of West Bengal",
      "Not covered by other pension",
    ],
    requiredDocuments: [
      "ST Certificate",
      "Age proof",
      "Aadhaar Card",
      "Bank Passbook",
    ],
    applicationMode: "Offline",
    applicationLink: "https://jaibangla.wb.gov.in/",
    officialWebsite: "https://jaibangla.wb.gov.in/",
    deadline: "",
    importantDates: [
      { label: "Enhancement Notification Expected", date: "2026-09-01" },
    ],
    featured: false,
    status: "Active",
    thumbnail: "👴",
    bannerImage: "",
    tags: ["ST", "pension", "senior"],
    lastUpdated: "2026-05-18",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 10 — Tapashili Bandhu Pension (continuing, enhancement under review)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 10,
    slug: "tapashili-bandhu",
    name: "Tapashili Bandhu Pension",
    shortDescription:
      "Monthly pension to Scheduled Caste senior citizens — enhancement to ₹3,000/month under review.",
    description:
      "Tapashili Bandhu is a pension scheme for SC senior citizens (60+). Like Jai Johar, the BJP manifesto committed to raising this pension to ₹3,000/month. Enhancement is pending Finance Department approval and is expected to be notified in Q3 2026.",
    category: "Senior Citizens",
    department: "Department of Pension & Social Welfare",
    benefits: [
      "₹1,000 per month (current — enhancement to ₹3,000 under review)",
      "DBT through bank",
      "Issued under Jai Bangla umbrella",
    ],
    eligibility: [
      "Scheduled Caste (SC) individual",
      "Aged 60+ years",
      "Resident of West Bengal",
      "Not covered under other pension scheme",
    ],
    requiredDocuments: [
      "SC Certificate",
      "Age Proof",
      "Aadhaar",
      "Bank Passbook",
    ],
    applicationMode: "Offline",
    applicationLink: "https://jaibangla.wb.gov.in/",
    officialWebsite: "https://jaibangla.wb.gov.in/",
    deadline: "",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "🧓",
    bannerImage: "",
    tags: ["SC", "pension", "senior"],
    lastUpdated: "2026-05-18",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 11 — Manabik Pension (continuing)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 11,
    slug: "manabik-pension",
    name: "Manabik Pension",
    shortDescription:
      "Monthly financial support for persons with 40%+ disability.",
    description:
      "Manabik Pension supports differently-abled persons with monthly cash assistance. Continuing under the new government. The BJP administration is also working to link WB beneficiaries to the Central NSAP (National Social Assistance Programme) disability pension top-up that was not fully implemented previously.",
    category: "Financial Assistance",
    department: "Department of Pension & Social Welfare",
    benefits: [
      "₹1,000 per month",
      "Lifelong benefit",
      "Direct Benefit Transfer",
      "NSAP top-up linkage being implemented (new)",
    ],
    eligibility: [
      "Person with 40%+ disability",
      "Resident of West Bengal",
      "Not employed in govt service",
      "Annual income below ₹1,00,000",
    ],
    requiredDocuments: [
      "Disability Certificate",
      "Income Certificate",
      "Aadhaar",
      "Bank Passbook",
    ],
    applicationMode: "Offline",
    applicationLink: "https://jaibangla.wb.gov.in/",
    officialWebsite: "https://jaibangla.wb.gov.in/",
    deadline: "",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "♿",
    bannerImage: "",
    tags: ["disability", "pension", "inclusion"],
    lastUpdated: "2026-05-18",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 12 — Aikyashree Scholarship (continuing)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 12,
    slug: "aikyashree",
    name: "Aikyashree Scholarship",
    shortDescription:
      "Scholarship for minority students from pre-matric to post-matric levels.",
    description:
      "Aikyashree continues as West Bengal's unified minority scholarship platform. The new government has assured continuity for all enrolled students. Central government minority scholarship schemes that were not fully leveraged under the previous regime are now being integrated into the Aikyashree portal for single-window access.",
    category: "Minority Affairs",
    department: "Department of Minority Affairs",
    benefits: [
      "Pre-matric: up to ₹1,100",
      "Post-matric: up to ₹10,200",
      "Merit-cum-means: up to ₹33,000",
      "Central minority scholarships now integrated (new)",
    ],
    eligibility: [
      "Student of notified minority community",
      "Family income criteria as per category",
      "Studying in Class I to PG",
    ],
    requiredDocuments: [
      "Minority community declaration",
      "Income Certificate",
      "Institute Verification",
      "Aadhaar & Bank details",
    ],
    applicationMode: "Online",
    applicationLink: "https://wbmdfcscholarship.org/",
    officialWebsite: "https://wbmdfcscholarship.org/",
    deadline: "2026-10-31",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "📖",
    bannerImage: "",
    tags: ["minority", "scholarship", "students"],
    lastUpdated: "2026-05-20",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 13 — Utkarsh Bangla (continuing, aligned with National Skill Development)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 13,
    slug: "utkarsh-bangla",
    name: "Utkarsh Bangla",
    shortDescription:
      "Flagship skill development mission — now aligned with National Skill Development Corporation (NSDC) for wider certification.",
    description:
      "Utkarsh Bangla continues as the state's skill development mission. Under the BJP government, training curricula and certifications are being aligned with the National Skill Development Corporation (NSDC) framework, improving portability of certificates across states and enhancing placement prospects. PM Vishwakarma Yojana trainees (artisan trades) are being routed through Utkarsh Bangla infrastructure.",
    category: "Skill Development",
    department: "Department of Technical Education & Skill Development",
    benefits: [
      "Free short-term skill training",
      "Certified by PBSSD + NSDC alignment (enhanced)",
      "Placement assistance",
      "Stipend during training",
    ],
    eligibility: [
      "Aged 18 to 35 years",
      "Resident of West Bengal",
      "Minimum educational qualification per course",
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Educational Certificates",
      "Bank Passbook",
      "Photograph",
    ],
    applicationMode: "Online",
    applicationLink: "https://pbssd.gov.in/",
    officialWebsite: "https://pbssd.gov.in/",
    deadline: "2026-12-31",
    importantDates: [],
    featured: true,
    status: "Active",
    thumbnail: "🛠️",
    bannerImage: "",
    tags: ["skill", "youth", "training", "placement", "NSDC"],
    lastUpdated: "2026-05-20",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 14 — Swavalamban (continuing)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 14,
    slug: "swavalamban",
    name: "Swavalamban Self-Employment Loan",
    shortDescription:
      "Collateral-free loan up to ₹5 lakh for educated unemployed youth.",
    description:
      "Swavalamban continues under the BJP government. With the Central PM Mudra Yojana now being aggressively pushed in WB for the first time, beneficiaries can additionally access Mudra loans (Shishu / Kishor / Tarun categories up to ₹10 lakh) alongside Swavalamban state assistance.",
    category: "Employment",
    department: "Department of MSME & Textiles",
    benefits: [
      "Loan up to ₹5,00,000",
      "Interest subvention up to 50%",
      "Collateral-free for small loans",
      "PM Mudra Yojana top-up available (new)",
    ],
    eligibility: [
      "Aged 18 to 50",
      "Class VIII pass minimum",
      "Resident of West Bengal",
      "Viable project proposal",
    ],
    requiredDocuments: [
      "Project Report",
      "Aadhaar & PAN",
      "Educational Certificate",
      "Bank Account details",
    ],
    applicationMode: "Online",
    applicationLink: "https://wbmsme.gov.in/",
    officialWebsite: "https://wbmsme.gov.in/",
    deadline: "2026-09-15",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "💼",
    bannerImage: "",
    tags: ["employment", "loan", "MSME", "Mudra"],
    lastUpdated: "2026-05-20",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 15 — Matir Srishti (continuing under MGNREGA)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 15,
    slug: "matir-srishti",
    name: "Matir Srishti",
    shortDescription:
      "Integrated farming initiative on dryland/fallow land for rural livelihood.",
    description:
      "Matir Srishti continues under MGNREGA convergence. The BJP government has committed to clearing the backlog of pending MGNREGA wage arrears in West Bengal that had accumulated under the previous regime, which is expected to improve fund flow for this scheme.",
    category: "Rural Development",
    department: "Department of Panchayats & Rural Development",
    benefits: [
      "Integrated farming infrastructure",
      "MGNREGA wages during work (arrears being cleared)",
      "Sustainable rural livelihood",
      "Convergence with multiple schemes",
    ],
    eligibility: [
      "Owner of barren / dryland",
      "Resident of West Bengal",
      "Willing to participate in group farming",
    ],
    requiredDocuments: [
      "Land documents",
      "Job Card",
      "Aadhaar",
      "Bank Passbook",
    ],
    applicationMode: "Offline",
    applicationLink: "https://wbprd.gov.in/",
    officialWebsite: "https://wbprd.gov.in/",
    deadline: "",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "🌳",
    bannerImage: "",
    tags: ["rural", "livelihood", "MGNREGA"],
    lastUpdated: "2026-05-18",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 16 — Sabuj Sathi (continuing)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 16,
    slug: "sabuj-sathi",
    name: "Sabuj Sathi",
    shortDescription:
      "Free bicycles to school students of Class IX-XII in govt-aided institutions.",
    description:
      "Sabuj Sathi continues unchanged under the new government. Distribution drives are on schedule for the 2026-27 academic year.",
    category: "Education",
    department: "Department of Education",
    benefits: [
      "Free bicycle for school commuting",
      "Improved attendance",
      "Reduced dropout rate",
    ],
    eligibility: [
      "Student of Class IX to XII",
      "Studying in govt/aided school or madrasah",
      "Resident of West Bengal",
    ],
    requiredDocuments: [
      "School ID",
      "Bonafide Certificate",
      "Aadhaar (if available)",
    ],
    applicationMode: "Offline",
    applicationLink: "https://wbsabujsathi.gov.in/",
    officialWebsite: "https://wbsabujsathi.gov.in/",
    deadline: "",
    importantDates: [{ label: "Distribution Drive", date: "2026-07-15" }],
    featured: false,
    status: "Active",
    thumbnail: "🚲",
    bannerImage: "",
    tags: ["students", "bicycle", "education"],
    lastUpdated: "2026-05-20",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 17 — REBRANDED: SVMCM → Vivekananda Merit Scholarship Yojana
  // CM Suvendu Adhikari announced at Dhono Dhanyo Auditorium; Cabinet cleared.
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 17,
    slug: "vivekananda-merit-scholarship-yojana",
    name: "Vivekananda Merit Scholarship Yojana",
    shortDescription:
      "Revived and rebranded merit scholarship for meritorious students from low-income families — formerly SVMCM.",
    description:
      "The Vivekananda Merit Scholarship Yojana is the BJP government's revived version of the Swami Vivekananda Merit-cum-Means Scholarship (SVMCM). CM Suvendu Adhikari announced the scheme at a felicitation programme for board toppers at Dhono Dhanyo Auditorium, Kolkata, confirming Cabinet clearance. The scheme retains the same eligibility criteria as SVMCM but is being rebranded and expanded with higher award amounts for doctoral-level scholars.",
    category: "Scholarships",
    department: "Department of Higher Education",
    benefits: [
      "₹1,000 to ₹8,000 per month across HS, UG, PG",
      "Doctoral scholars: enhanced amount under review",
      "Renewable annually on performance",
      "Announced at first batch felicitation (221 toppers, Dhono Dhanyo Auditorium)",
    ],
    eligibility: [
      "Minimum 60% in qualifying exam",
      "Family income up to ₹2,50,000",
      "Resident of West Bengal",
      "Continuing studies in WB institute",
    ],
    requiredDocuments: [
      "Marksheets",
      "Income Certificate",
      "Bonafide Certificate",
      "Aadhaar & Bank details",
    ],
    applicationMode: "Online",
    applicationLink: "https://svmcm.wbhed.gov.in/",
    officialWebsite: "https://svmcm.wbhed.gov.in/",
    deadline: "2026-10-31",
    importantDates: [
      { label: "Cabinet Clearance", date: "2026-05-15" },
      { label: "Portal Opens", date: "2026-07-01" },
      { label: "Last Date", date: "2026-10-31" },
    ],
    featured: true,
    status: "Active",
    thumbnail: "🎓",
    bannerImage: "",
    tags: ["scholarship", "merit", "higher education", "Vivekananda"],
    lastUpdated: "2026-05-25",
    replacedScheme: "Swami Vivekananda Merit-cum-Means Scholarship (SVMCM)",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 18 — Geetanjali Housing (continuing)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 18,
    slug: "geetanjali-housing",
    name: "Geetanjali Housing Scheme",
    shortDescription:
      "Pucca house grant for tea garden workers, fishermen, beedi workers and tribal communities.",
    description:
      "Geetanjali Housing Scheme continues for occupational groups not covered under Banglar Bari. The BJP government has initiated a survey to align these beneficiaries with PMAY-G eligibility lists to ensure no household falls through the gap.",
    category: "Housing",
    department: "Department of Housing",
    benefits: [
      "Housing grant ₹70,000 - ₹1,20,000",
      "Special focus on tea, fisheries, beedi workers",
      "Released in instalments after verification",
    ],
    eligibility: [
      "Belongs to identified occupational group",
      "Annual income below ₹1,20,000",
      "Homeless / kutcha house dweller",
    ],
    requiredDocuments: [
      "Occupation Certificate",
      "Income Certificate",
      "Aadhaar",
      "Bank Passbook",
    ],
    applicationMode: "Offline",
    applicationLink: "https://wb.gov.in/",
    officialWebsite: "https://wb.gov.in/",
    deadline: "2026-11-30",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "🏘️",
    bannerImage: "",
    tags: ["housing", "occupational"],
    lastUpdated: "2026-05-18",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 19 — Samarthan MSME (continuing)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 19,
    slug: "samarthan",
    name: "Samarthan MSME Credit Scheme",
    shortDescription:
      "Capital subsidy and credit guarantee for micro and small enterprises.",
    description:
      "Samarthan continues with additional linkages to Central government MSME credit guarantee schemes. The new government is working to reduce processing time and increase annual disbursal targets.",
    category: "Entrepreneurship",
    department: "Department of MSME & Textiles",
    benefits: [
      "Capital subsidy up to 25%",
      "Interest subvention up to 4%",
      "Credit guarantee for collateral-free loans",
      "Marketing & branding support",
    ],
    eligibility: [
      "Micro & Small Enterprise registered in WB",
      "Udyam Registration mandatory",
      "First-generation entrepreneur preferred",
    ],
    requiredDocuments: [
      "Udyam Certificate",
      "Project Report",
      "GST & PAN",
      "Bank statement (6 months)",
    ],
    applicationMode: "Online",
    applicationLink: "https://wbmsme.gov.in/",
    officialWebsite: "https://wbmsme.gov.in/",
    deadline: "2026-12-31",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "🏭",
    bannerImage: "",
    tags: ["MSME", "entrepreneur", "credit"],
    lastUpdated: "2026-05-18",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 20 — Karmasathi Prakalpa (continuing)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 20,
    slug: "karmasathi",
    name: "Karmasathi Prakalpa",
    shortDescription:
      "Soft loans up to ₹2 lakh for unemployed youth to start small businesses.",
    description:
      "Karmasathi Prakalpa continues under the BJP government. Additionally, the BJP manifesto committed to a separate ₹3,000/month unemployment stipend for educated unemployed youth (Yuva Shakti Yojana — notification pending). Until that scheme is notified, Karmasathi remains the primary employment loan vehicle.",
    category: "Employment",
    department: "Department of MSME & Textiles",
    benefits: [
      "Soft loan up to ₹2,00,000",
      "Interest subvention by State Govt",
      "Up to 1 lakh beneficiaries per year",
      "Simple online application",
    ],
    eligibility: [
      "Aged 18 to 50 years",
      "Educated unemployed",
      "Resident of West Bengal",
      "Viable project proposal",
    ],
    requiredDocuments: [
      "Aadhaar & PAN",
      "Project Report",
      "Educational Certificate",
      "Bank Account",
    ],
    applicationMode: "Online",
    applicationLink: "https://karmasathi.wb.gov.in/",
    officialWebsite: "https://karmasathi.wb.gov.in/",
    deadline: "2026-11-30",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "🤝",
    bannerImage: "",
    tags: ["employment", "loan", "youth"],
    lastUpdated: "2026-05-18",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 21 — Duare Sarkar (under review / rebranding)
  // BJP is conducting its own outreach model. Status changed to Under Review.
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 21,
    slug: "duare-sarkar",
    name: "Duare Sarkar (Under Review)",
    shortDescription:
      "Govt-at-doorstep outreach programme — under review by new government; future rounds suspended pending rebrand.",
    description:
      "Duare Sarkar, the TMC government's flagship outreach programme, has been placed under administrative review by the new BJP government. Camps scheduled for April-May 2026 were not held following the change of government on May 9. The BJP administration is evaluating a revamped outreach model that will integrate new Central schemes alongside continuing state schemes. An announcement on the next camp round under a new format is expected by Q3 2026.",
    category: "Rural Development",
    department: "Department of Panchayats & Rural Development",
    benefits: [
      "Direct application at local camps (suspended)",
      "35+ schemes under one roof (format under revision)",
      "Grievance redressal on-spot",
    ],
    eligibility: ["Open to all residents of West Bengal"],
    requiredDocuments: ["Aadhaar Card", "Scheme-specific documents"],
    applicationMode: "Offline",
    applicationLink: "https://ds.wb.gov.in/",
    officialWebsite: "https://ds.wb.gov.in/",
    deadline: "",
    importantDates: [
      { label: "Last Camp (9th Round)", date: "2026-04-10" },
      { label: "New Format Announcement (Expected)", date: "2026-09-01" },
    ],
    featured: false,
    status: "Under Review",
    thumbnail: "🏛️",
    bannerImage: "",
    tags: ["doorstep", "camp", "outreach"],
    lastUpdated: "2026-05-22",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 22 — Anandadhara SHG Mission (continuing under NRLM)
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 22,
    slug: "anandadhara",
    name: "Anandadhara SHG Mission",
    shortDescription:
      "State Rural Livelihoods Mission supporting women through Self Help Groups.",
    description:
      "Anandadhara continues as West Bengal's rural livelihoods mission for women's SHGs. The BJP government is strengthening convergence with the Central DAY-NRLM (Deendayal Antyodaya Yojana – National Rural Livelihoods Mission) to unlock additional Central revolving funds and skill training support for WB SHGs.",
    category: "Women Welfare",
    department: "Department of Panchayats & Rural Development",
    benefits: [
      "Revolving Fund for SHGs",
      "Bank credit linkage",
      "Skill & enterprise training",
      "Market access support",
      "DAY-NRLM Central fund integration (new)",
    ],
    eligibility: [
      "Rural woman aged 18+",
      "Member of SHG / willing to join",
      "Resident of West Bengal",
    ],
    requiredDocuments: [
      "Aadhaar",
      "SHG Membership Proof",
      "Bank Passbook",
    ],
    applicationMode: "Offline",
    applicationLink: "https://anandadhara.in/",
    officialWebsite: "https://anandadhara.in/",
    deadline: "",
    importantDates: [],
    featured: false,
    status: "Active",
    thumbnail: "🌸",
    bannerImage: "",
    tags: ["women", "SHG", "livelihood", "DAY-NRLM"],
    lastUpdated: "2026-05-20",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 23 — NEW: PM Vishwakarma Yojana (now active in WB)
  // Central scheme blocked under TMC; launched in WB by BJP cabinet May 11, 2026.
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 23,
    slug: "pm-vishwakarma-wb",
    name: "PM Vishwakarma Yojana (West Bengal)",
    shortDescription:
      "Central scheme for artisans and craftspeople — now active in WB for the first time.",
    description:
      "PM Vishwakarma Yojana, a Central Government scheme supporting artisans and traditional craftspeople, is now available in West Bengal following its formal approval at the BJP government's first Cabinet meeting on May 11, 2026. West Bengal was among the last states to adopt the scheme. Beneficiaries in 18 traditional trades (carpenter, blacksmith, potter, weaver, cobbler, mason, etc.) can access subsidised credit, skill training, and digital and market support.",
    category: "Skill Development",
    department: "Ministry of Skill Development & Entrepreneurship (Central)",
    benefits: [
      "Recognition as PM Vishwakarma (certificate + ID card)",
      "Skill training: basic (5-7 days) + advanced (15+ days)",
      "Toolkit incentive: ₹15,000",
      "Collateral-free credit: ₹1 lakh (1st tranche), ₹2 lakh (2nd tranche) @ 5% p.a.",
      "Digital transaction incentive and marketing support",
    ],
    eligibility: [
      "Artisan/craftsperson in one of 18 notified trades",
      "Aged 18+ years",
      "One member per family",
      "Not enrolled in similar Central skill/loan scheme",
    ],
    requiredDocuments: [
      "Aadhaar Card",
      "Mobile linked to Aadhaar",
      "Bank Account",
      "Occupation/caste proof (if applicable)",
    ],
    applicationMode: "Online",
    applicationLink: "https://pmvishwakarma.gov.in/",
    officialWebsite: "https://pmvishwakarma.gov.in/",
    deadline: "2026-12-31",
    importantDates: [
      { label: "Active in WB from", date: "2026-05-11" },
      { label: "Enrollment Drive", date: "2026-06-01" },
    ],
    featured: true,
    status: "Active",
    thumbnail: "🔨",
    bannerImage: "",
    tags: ["artisan", "craftsman", "central scheme", "skill", "credit"],
    lastUpdated: "2026-05-25",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 24 — NEW: Ujjwala Yojana 3.0 (now active in WB)
  // Previously under-implemented; BJP cabinet enabled full rollout.
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 24,
    slug: "ujjwala-yojana-3-wb",
    name: "PM Ujjwala Yojana 3.0 (West Bengal)",
    shortDescription:
      "Free LPG connection and subsidised refill support for BPL households — now fully active in WB.",
    description:
      "Pradhan Mantri Ujjwala Yojana 3.0 provides free LPG connections and subsidised refills to BPL households. West Bengal had under-implemented previous Ujjwala phases under the TMC government. The BJP administration has committed to a major enrollment drive targeting 50 lakh households in WB that remain without clean cooking fuel.",
    category: "Financial Assistance",
    department: "Ministry of Health & Family Welfare (Central)",
    benefits: [
      "Free LPG connection (stove + cylinder)",
      "First refill free",
      "Subsidised refill support under PAHAL",
      "Reduces indoor air pollution and health risks",
    ],
    eligibility: [
      "BPL household / listed in SECC data",
      "Woman of the household (connection in woman's name)",
      "No existing LPG connection in household",
      "Resident of West Bengal",
    ],
    requiredDocuments: [
      "Aadhaar Card (woman's)",
      "Ration Card / SECC proof",
      "Bank Account",
      "Self-declaration of no existing connection",
    ],
    applicationMode: "Offline",
    applicationLink: "https://pmuy.gov.in/",
    officialWebsite: "https://pmuy.gov.in/",
    deadline: "2026-12-31",
    importantDates: [
      { label: "WB Enrollment Drive Starts", date: "2026-06-01" },
    ],
    featured: false,
    status: "Active",
    thumbnail: "🔥",
    bannerImage: "",
    tags: ["LPG", "BPL", "women", "central scheme", "clean cooking"],
    lastUpdated: "2026-05-22",
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // ID 25 — NEW: Yuva Shakti Yojana (Pending Notification)
  // BJP manifesto committed ₹3,000/month for educated unemployed youth.
  // Not yet formally notified as of June 2026 — listed as "Upcoming".
  // ─────────────────────────────────────────────────────────────────────────────
  {
    id: 25,
    slug: "yuva-shakti-yojana",
    name: "Yuva Shakti Yojana",
    shortDescription:
      "Monthly unemployment allowance of ₹3,000 for educated unemployed youth — BJP manifesto commitment, notification pending.",
    description:
      "Yuva Shakti Yojana is a key welfare commitment from the BJP's 2026 election manifesto (Bhoroshar Shopoth), promising ₹3,000 per month to educated unemployed youth of West Bengal. As of June 2026, the formal administrative notification and application portal are being finalised by the Labour Department. Eligible youth are advised to monitor official channels. The scheme is expected to complement (not replace) employment loan schemes like Karmasathi.",
    category: "Employment",
    department: "Department of Labour",
    benefits: [
      "₹3,000 per month (proposed)",
      "DBT to Aadhaar-linked bank account",
      "Duration until employment secured (details to be notified)",
    ],
    eligibility: [
      "Educated unemployed youth (minimum Class XII pass — final criteria TBD)",
      "Aged 18 to 40 years (tentative)",
      "Resident of West Bengal",
      "Not a government employee or pensioner",
    ],
    requiredDocuments: [
      "Educational Certificate",
      "Employment Exchange Registration (likely required)",
      "Aadhaar Card",
      "Bank Passbook",
    ],
    applicationMode: "Online (portal not yet live)",
    applicationLink: "https://wb.gov.in/",
    officialWebsite: "https://wb.gov.in/",
    deadline: "",
    importantDates: [
      { label: "Formal Notification Expected", date: "2026-08-15" },
      { label: "Portal Launch Expected", date: "2026-09-01" },
    ],
    featured: true,
    status: "Upcoming",
    thumbnail: "💡",
    bannerImage: "",
    tags: ["employment", "youth", "unemployment allowance", "BJP", "manifesto"],
    lastUpdated: "2026-06-01",
  },
];

export const governmentUpdates = [
  {
    id: 1,
    title: "Annapurna Bhandar live from June 1 — ₹3,000/month replaces Lakshmir Bhandar",
    date: "2026-06-01",
    badge: "New",
  },
  {
    id: 2,
    title: "Ayushman Bharat PM-JAY enrollment drive begins across all WB districts",
    date: "2026-05-28",
    badge: "New",
  },
  {
    id: 3,
    title: "PM Vishwakarma Yojana — registration camps at all Block offices from June 1",
    date: "2026-05-25",
    badge: "New",
  },
  {
    id: 4,
    title: "PM-Kisan first WB instalment scheduled for June 15, 2026",
    date: "2026-05-22",
    badge: "Update",
  },
  {
    id: 5,
    title: "Vivekananda Merit Scholarship Yojana portal to open July 1",
    date: "2026-05-20",
    badge: "Notice",
  },
  {
    id: 6,
    title: "Ujjwala Yojana 3.0 enrollment drive targets 50 lakh WB households",
    date: "2026-05-18",
    badge: "Announcement",
  },
  {
    id: 7,
    title: "Swasthya Sathi phased out — Ayushman Bharat card migration underway",
    date: "2026-05-15",
    badge: "Update",
  },
  {
    id: 8,
    title: "Yuva Shakti Yojana (₹3,000/month for unemployed youth) notification expected by Aug 2026",
    date: "2026-05-12",
    badge: "Upcoming",
  },
  {
    id: 9,
    title: "BJP Government sworn in — CM Suvendu Adhikari takes charge at Nabanna",
    date: "2026-05-09",
    badge: "Announcement",
  },
  {
    id: 10,
    title: "PMFBY Kharif 2026 enrollment open — apply at nearest Krishak Bandhu centre",
    date: "2026-06-01",
    badge: "New",
  },
];

export const faqs = [
  {
    q: "Has Lakshmir Bhandar stopped? Do I need to reapply?",
    a: "Lakshmir Bhandar has been replaced by Annapurna Bhandar from June 1, 2026. Existing beneficiaries are automatically migrated and will receive ₹3,000/month — no fresh application is needed. New applicants should apply at the Annapurna Yojana portal (socialsecurity.wb.gov.in).",
  },
  {
    q: "Will my Swasthya Sathi card still work?",
    a: "Swasthya Sathi is being phased out and replaced by Ayushman Bharat PM-JAY. A migration drive is underway. Visit your nearest Block Development Office to get your Ayushman card. Note that Ayushman Bharat is targeted at BPL/SECC-listed families, so eligibility is narrower than Swasthya Sathi.",
  },
  {
    q: "Are all the schemes listed here free to apply?",
    a: "Yes. All Government of West Bengal and Central Government welfare schemes are free of cost. Beware of agents charging fees — report them on the official grievance portal.",
  },
  {
    q: "Where do I apply for offline schemes now that Duare Sarkar camps are suspended?",
    a: "Offline schemes are applied through your nearest BDO/SDO office or Gram Panchayat. The BJP government is developing a new outreach model to replace Duare Sarkar. A new camp format announcement is expected by September 2026.",
  },
  {
    q: "How do I receive scheme benefits?",
    a: "All financial benefits are credited directly to your Aadhaar-linked bank account through Direct Benefit Transfer (DBT). Ensure your Aadhaar is linked to your bank account at any bank branch.",
  },
  {
    q: "I am a farmer — can I get both Krishak Bandhu and PM-Kisan benefits?",
    a: "Yes. From June 2026, WB farmers are eligible for both the state Krishak Bandhu scheme and the Central PM-Kisan Samman Nidhi. Additionally, PM Fasal Bima Yojana (crop insurance) is now open for enrollment in West Bengal for the first time.",
  },
  {
    q: "Is this an official Government website?",
    a: "This portal is an informational aggregator. For official applications, please visit the official scheme website linked on each scheme's detail page.",
  },
  {
    q: "Can I save schemes to view later?",
    a: "Yes! Click the bookmark icon on any scheme card. Your bookmarks are stored locally in your browser.",
  },
];