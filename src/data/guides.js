const REVIEWED = "2026-12-28";

export const guides = [
  {
    slug: "west-bengal-schemes-2027",
    title: "West Bengal schemes in 2027: what is confirmed and what is not",
    summary: "The dated changes already notified for 2027, the ones only reported, and the questions still open.",
    lastUpdated: REVIEWED,
    related: ["bharsha", "mukhyamantri-krishak-samman-nidhi", "kanyashree-prakalpa", "annapurna-yojana"],
    sections: [
      { p: ["Many pages already claim to list the 2027 amounts for every scheme. Very few of those figures come from a government order. This page separates what has been notified from what has only been announced or reported, and we revise it when an order appears."] },
      { h: "Confirmed by a government notification", list: [
        "1 January 2027: BHARSHA takes effect. Your age is counted on this date, so you must be between 21 and 45 on 1 January 2027.",
        "Through 2027: the state farmer scheme pays ₹6,000 or ₹4,000 a year in two instalments. The notification places them in the Rabi season (December to March) and the Kharif season (June to September).",
        "Through 2027: PM-KISAN families in West Bengal receive a ₹3,000 state top-up in three payments of ₹1,000, one every four months.",
        "Land bought or gifted after 1 July 2026 does not count for the farmer scheme for five years. A plot purchased in 2027 will not add to the payment." ] },
      { h: "Reported, waiting for an order", list: [
        "BHARSHA payments are reported to begin on 1 February 2027. The notification gives the start of the scheme but not a payment date.",
        "Kanyaratna amounts are reported to rise to ₹2,000 a year and ₹50,000 at age 18 from the 2027 session. The official FAQ still showed ₹1,000 and ₹25,000 on 28 December 2026.",
        "Later BHARSHA increases have been reported as an intention, after the first 15 months. Nothing has been notified." ] },
      { h: "Still open", list: [
        "How new applicants will apply for BHARSHA. The department says it will announce the process.",
        "The final closing date of Swasthya Sathi cards.",
        "Which name the state farmer scheme will finally carry. Three have been used since October 2026.",
        "Scholarship dates for the 2027-28 session. These normally depend on when each portal opens." ] },
      { h: "What to do in January 2027", list: [
        "Check that your bank account is Aadhaar-seeded. BHARSHA, the farmer scheme and most scholarships depend on it.",
        "Check that your name is on the final electoral roll after SIR 2026. Several schemes now refer to it.",
        "Farmers: confirm that your land record is mutated in your own name.",
        "Students: read the notice on your scholarship portal directly and do not rely on a date from a forwarded message." ] },
    ],
  },
  {
    slug: "annapurna-bharsha-pension-which-one",
    title: "Annapurna, BHARSHA or a pension: which one can you take?",
    summary: "How the state's monthly payments fit together, with the rules that stop you holding two.",
    lastUpdated: REVIEWED,
    related: ["annapurna-yojana", "bharsha", "widow-pension-west-bengal", "disability-pension-west-bengal"],
    sections: [
      { p: ["The state now runs several monthly payments with overlapping age groups. In most cases a person can hold one. Choosing the wrong one first can cost you money, so compare before you fill in a form."] },
      { h: "The amounts side by side", table: { head: ["Scheme", "Monthly amount", "Age"], rows: [
        ["Annapurna Yojana", "₹3,000", "Women, 25 to 60"],
        ["BHARSHA, graduate or Government ITI", "₹2,000", "21 to 45"],
        ["BHARSHA, Madhyamik pass", "₹1,500", "21 to 45"],
        ["Widow, old age or disability pension", "₹1,500", "Depends on the pension"] ] } },
      { h: "If you are a woman aged 25 to 60", p: ["Look at Annapurna first. It pays more than BHARSHA or a widow pension and does not require you to be unemployed. You are ruled out if you pay income tax or hold a permanent government job."] },
      { h: "If you are 21 to 45 and out of work", p: ["BHARSHA is meant for you if you have passed at least Madhyamik. It excludes anyone covered by Annapurna or another state social security scheme. A woman aged 21 to 24 is too young for Annapurna but can qualify for BHARSHA."] },
      { h: "If you have a disability", p: ["The BHARSHA notification makes one clear exception: people who receive a disability pension such as Manabik remain eligible. An unemployed graduate with a disability could therefore receive ₹1,500 and ₹2,000 together."] },
      { h: "If you are over 60", p: ["Annapurna ends at 60. Ask for the old age pension at your BDO or municipal office before your birthday, because verification takes time and the old waiting list no longer counts."] },
      { h: "Limits within a family", p: ["BHARSHA allows no more than two applicants from one family. The farmer payment goes to one member of a farm family. These limits are counted scheme by scheme."] },
    ],
  },
  {
    slug: "farmer-payment-pm-kisan-or-state-scheme",
    title: "PM-KISAN or the state farmer scheme: which pays you more?",
    summary: "A worked comparison for farm families in West Bengal after the October 2026 notification.",
    lastUpdated: REVIEWED,
    related: ["mukhyamantri-krishak-samman-nidhi", "pm-kisan-samman-nidhi", "kisan-credit-card"],
    sections: [
      { p: ["Until 2026 many farmers in West Bengal received Krishak Bandhu alone. The October 2026 notification divides families into two groups: those on PM-KISAN, who get a state top-up, and those outside it, who get the state payment."] },
      { h: "What each route pays in a year", table: { head: ["Your situation", "Centre", "State", "Total"], rows: [
        ["On PM-KISAN", "₹6,000", "₹3,000", "₹9,000"],
        ["Not on PM-KISAN, 40 decimals or more", "None", "₹6,000", "₹6,000"],
        ["Not on PM-KISAN, under 40 decimals", "None", "₹4,000", "₹4,000"] ] } },
      { h: "Landowners", p: ["If you own cultivable land recorded in your name and no exclusion applies, PM-KISAN pays more at every farm size. Register for it first and complete e-KYC, or the payments stop."] },
      { h: "Sharecroppers and bargadars", p: ["PM-KISAN needs land ownership. The state scheme also accepts registered bargadars, patta holders and registered sharecroppers, so it is usually the route open to you. Registration matters: an unrecorded arrangement does not qualify."] },
      { h: "Three rules that catch families out", list: [
        "One payment per farm family. Family means husband, wife and minor children, so an adult son with his own recorded land is a separate family.",
        "Land is counted as it stood on 1 July 2026. Splitting a plot now does not create a second claim.",
        "If you sell all your land, you lose eligibility, and the buyer does not gain it. Inheritance is the exception." ] },
      { h: "If you were already in Krishak Bandhu", p: ["You should not need a fresh form. The notification says existing beneficiaries are considered for automatic enrolment after their eligibility and bank details are verified. If no payment arrives, visit the Assistant Director of Agriculture in your block with your bank passbook and land record, or call 033-23570021."] },
    ],
  },
  {
    slug: "how-to-spot-a-fake-scheme-website",
    title: "How to tell a real scheme portal from a fake one",
    summary: "Five checks to make before you type your Aadhaar number into any scheme website.",
    lastUpdated: REVIEWED,
    related: ["bharsha", "udyam-registration", "pm-mudra-yojana"],
    sections: [
      { p: ["While checking the schemes on this site we came across many private websites with a scheme's name in the address. Some are honest explainers. Others imitate an application form. These checks take less than a minute."] },
      { h: "1. Read the end of the address", p: ["Most West Bengal portals end in wb.gov.in, and central ones in gov.in or nic.in. The ending must come immediately before the first single slash. In bharsha.wb.gov.in the site belongs to the state. In bharsha-wb-gov.in.example.com it does not."] },
      { h: "2. Start from a page you trust", p: ["Open wb.gov.in yourself, go to Schemes, and follow the link there. Search results and forwarded messages can both lead to copies."] },
      { h: "3. Ask whether the scheme is taking applications", p: ["A form for a scheme that has not opened is a warning sign. In December 2026 the BHARSHA department said its application process was still to be announced, yet private pages already offered to register people."] },
      { h: "4. Never pay to be added", p: ["No scheme on this site charges for a place on a beneficiary list. Government registration such as Udyam and e-Shram is free."] },
      { h: "5. Never share an OTP", p: ["An OTP lets someone else act as you. No BDO office, bank or ministry will ask you to read one out over the phone."] },
      { h: "If you have already shared your details", list: ["Call your bank at once and ask it to block transactions.", "Call the national cybercrime helpline, 1930, or report at cybercrime.gov.in.", "Lock your Aadhaar biometrics on the UIDAI website or app."] },
    ],
  },
  {
    slug: "aadhaar-seeding-ekyc-dbt-checks",
    title: "Aadhaar seeding, e-KYC and DBT checks before you apply",
    summary: "Why payments fail even after approval, and how to check NPCI mapping, e-KYC, Farmer ID, NSP OTR and electoral roll status.",
    lastUpdated: REVIEWED,
    related: ["annapurna-yojana", "bharsha", "mukhyamantri-krishak-samman-nidhi", "pm-kisan-samman-nidhi", "rajya-khadya-suraksha-yojana", "pradhan-mantri-ayushman-bharat-yojana"],
    sections: [
      { p: ["Most West Bengal and central schemes now reject or hold payouts when an automated database check fails. Being eligible on paper is not enough — check these items before expecting money or free rations."] },
      { h: "1. Aadhaar seeding is not the same as Aadhaar linking", list: [
        "Linking Aadhaar to your bank account only completes KYC. To receive Direct Benefit Transfer (DBT) money, your bank must map the account on the NPCI mapper.",
        "Check your live status on myaadhaar.uidai.gov.in (Bank Seeding Status) or on npci.org.in under Consumer → Bharat Aadhaar Seeding Enabler (BASE).",
        "If seeding is inactive or points to an old or closed account, visit your active home branch with your Aadhaar card and passbook and submit an NPCI Aadhaar seeding consent form.",
        "Use an active single-holder savings account in your own name. Joint, dormant or frozen accounts often bounce automated DBT payouts." ] },
      { h: "2. Match names and dates of birth", p: ["A spelling difference or mismatched date of birth between your Aadhaar card, bank passbook and scheme form is one of the most common reasons payments stall. Fix mismatches before applying or registering at a camp."] },
      { h: "3. Complete scheme-specific e-KYC", table: { head: ["Scheme", "Where to complete it", "How"], rows: [
        ["PM-KISAN", "pmkisan.gov.in", "OTP, face auth on the PM-KISAN app, or biometrics at a CSC"],
        ["Ration cards (RKSY / PMGKAY)", "food.wb.gov.in or ration shop", "Aadhaar OTP online or free fingerprint scan on the e-PoS machine"],
        ["Ayushman Bharat / 70+ Vay Vandana", "beneficiary.nha.gov.in or Ayushman App", "Aadhaar OTP online, CSC, or hospital Arogya Mitra desk"],
        ["PM Ujjwala Yojana", "LPG distributor or oil company app", "Delivery agent, distributor biometric scan, or app + Aadhaar FaceRD"] ] } },
      { h: "4. Other current ID checks to keep ready", list: [
        "AgriStack Farmer ID: farmers should link Aadhaar with Banglarbhumi land records on the AgriStack portal to streamline PM-KISAN, KCC and state farm checks.",
        "NSP One-Time Registration (OTR): students applying to NSP-linked scholarships such as OASIS need a 14-digit OTR ID generated with Face Authentication.",
        "SIR 2026 final electoral roll: schemes such as BHARSHA require your name on the final roll (EPIC, Part and Serial numbers), or proof of a pending SIR Appellate Tribunal or CAA case." ] },
      { h: "5. Every official check is free", p: ["You never need to pay an agent for Aadhaar seeding checks, PM-KISAN e-KYC, ration card e-KYC, Ayushman card generation or NSP OTR registration. Check addresses carefully so they end in gov.in, wb.gov.in, nic.in or npci.org.in."] },
    ],
  },
];
