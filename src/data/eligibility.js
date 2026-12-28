/**
 * Rules for the home page eligibility form.
 *
 * Each rule takes the answers and returns false (does not fit) or a list of points the form
 * cannot check, shown to the reader as "Also check". When eligibility changes in schemes.js,
 * change it here too. The build stops if a scheme has no rule.
 *
 * answers: age, gender (woman|man|other), area (rural|urban), work, study (5|9|11|15, class level),
 *          passed (highest class passed), income (upper end of family income a year, or null),
 *          caste (""|SC|ST|OBC), and ticks (a Set)
 */
const between = (a, lo, hi) => a.age >= lo && a.age <= hi;
/** Income passes when it is within the limit or was not given. */
const under = (a, limit) => a.income === null || a.income <= limit;
const incomeNote = (a, limit) => (a.income === null ? [`Family income must be within ₹${limit.toLocaleString("en-IN")} a year`] : []);
const is = (a, ...list) => list.includes(a.work);
const has = (a, t) => a.ticks.has(t);
const woman = (a) => a.gender === "woman";
const student = (a) => a.work === "student";
const level = (a, ...list) => student(a) && list.includes(a.study);
const govt = (a) => a.work === "govt";
const notWorking = (a) => is(a, "unemployed", "home", "student");
const informal = (a) => is(a, "construction", "informal", "artisan", "vendor");
const farms = (a) => a.work === "farmer" || has(a, "land") || has(a, "sharecrop");
const passed = (a, cls) => (student(a) ? Math.max(a.passed, a.study === 15 ? 12 : a.study - 1) : a.passed) >= cls;
const NO_OTHER_PENSION = "You must not already receive a similar government pension";
const NO_OTHER_SCHOLARSHIP = "You must not hold another scholarship for the same study";

export const rules = {
  "annapurna-yojana": (a) => woman(a) && between(a, 25, 60) && !govt(a) && !has(a, "tax") && [],
  "bharsha": (a) => between(a, 21, 45) && notWorking(a) && passed(a, 10) && (!has(a, "pension") || has(a, "disability")) && [
    "Age is counted on 1 January 2027",
    ...(woman(a) && a.age >= 25 ? ["You cannot take this with Annapurna Yojana, which pays more"] : ["You must not be covered by another state social security scheme, except a disability pension"]),
    "Your name should be on the final electoral roll after SIR 2026",
  ],
  "mukhyamantri-krishak-samman-nidhi": (a) => a.age >= 18 && farms(a) && !govt(a) && !has(a, "tax") && [
    ...(has(a, "land") || has(a, "sharecrop") ? [] : ["You need a land record, or registration as a bargadar, patta holder or sharecropper"]),
    "Land must have been held on 1 July 2026", "One payment per farm family", "Families on PM-KISAN get a ₹3,000 top-up in place of this payment",
  ],
  "pm-kisan-samman-nidhi": (a) => a.age >= 18 && !govt(a) && !has(a, "tax") && (has(a, "land") || (a.work === "farmer" && !has(a, "sharecrop"))) && [
    ...(has(a, "land") ? [] : ["The farmland must be recorded in your name"]), "Families of practising professionals and most government pensioners are excluded",
  ],
  "kisan-credit-card": (a) => a.age >= 18 && (farms(a) || a.work === "fisher") && ["This is a loan, so the bank checks your credit history"],
  "agriculture-infrastructure-fund": (a) => a.age >= 18 && farms(a) && has(a, "startbiz") && ["Only for storage, processing and other post-harvest projects"],
  "soil-health-card": (a) => farms(a) && [],
  "pm-matsya-kisan-samridhi": (a) => a.age >= 18 && a.work === "fisher" && ["Register on the National Fisheries Digital Platform first"],

  "kanyashree-prakalpa": (a) => woman(a) && student(a) && between(a, 13, 19) && (has(a, "disability") || under(a, 120000)) && ["You must be unmarried", ...(has(a, "disability") ? ["The income limit is waived at 40% disability or more"] : incomeNote(a, 120000))],
  "west-bengal-student-credit-card-scheme": (a) => level(a, 11, 15) && a.age <= 40 && ["You need 10 years' residence in West Bengal and a co-borrower", "This is a loan and must be repaid"],
  "swami-vivekananda-merit-cum-means-scholarship": (a) => level(a, 11, 15) && ["Marks and income limits depend on your course", NO_OTHER_SCHOLARSHIP],
  "shikshashree-scheme": (a) => level(a, 5) && ["SC", "ST"].includes(a.caste) && under(a, 250000) && incomeNote(a, 250000),
  "medhashree-scheme": (a) => level(a, 5) && a.caste === "OBC" && under(a, 250000) && incomeNote(a, 250000),
  "pre-matric-scholarship-sc-st-obc": (a) => level(a, 9) && !!a.caste && (a.caste === "OBC" || under(a, 250000)) && [...(a.caste === "OBC" ? ["Check the current income limit for OBC students"] : incomeNote(a, 250000)), NO_OTHER_SCHOLARSHIP],
  "post-matric-scholarship-scheme": (a) => level(a, 11, 15) && !!a.caste && (a.caste === "OBC" || under(a, 250000)) && [...(a.caste === "OBC" ? ["Check the current income limit for OBC students"] : incomeNote(a, 250000)), NO_OTHER_SCHOLARSHIP],
  "aikyashree-minority-scholarship": (a) => has(a, "minority") && ((level(a, 9) && under(a, 100000)) || (level(a, 11, 15) && under(a, 200000))) && ["At least 50% marks in your last final examination", ...incomeNote(a, a.study === 9 ? 100000 : 200000)],

  "old-age-pension-west-bengal": (a) => a.age >= 60 && !has(a, "pension") && !govt(a) && ["For people in financial need, chosen after local verification", "Ask the BDO or municipal office for the exact age rule"],
  "jai-johar-old-age-pension": (a) => a.age >= 60 && a.caste === "ST" && !has(a, "pension") && !govt(a) && ["For people with little or no regular income"],
  "taposili-bandhu-scheme": (a) => a.age >= 60 && a.caste === "SC" && !has(a, "pension") && !govt(a) && [NO_OTHER_PENSION],
  "widow-pension-west-bengal": (a) => woman(a) && has(a, "widow") && !has(a, "pension") && !govt(a) && ["For widows in financial need, chosen after local verification", NO_OTHER_PENSION],
  "disability-pension-west-bengal": (a) => has(a, "disability") && !has(a, "pension") && !govt(a) && ["You need a disability certificate"],
  "rupashree-prakalpa": (a) => woman(a) && a.age >= 18 && has(a, "marriage") && under(a, 150000) && ["Apply before the wedding", ...incomeNote(a, 150000)],
  "sukanya-samriddhi-yojana": (a) => (has(a, "daughter") || (woman(a) && a.age < 10)) && ["This is a savings account that a parent or guardian pays into"],

  "e-shram-card": (a) => between(a, 16, 59) && informal(a) && ["You must not be a member of EPFO, ESIC or NPS"],
  "bina-mulya-samajik-suraksha-yojana": (a) => between(a, 18, 60) && informal(a) && (a.work === "construction" || under(a, 78000)) && [...(a.work === "construction" ? [] : ["Your work must be on the state's list of occupations"]), ...(a.income === null && a.work !== "construction" ? ["Family income must be within ₹6,500 a month"] : [])],
  "west-bengal-migrant-worker-welfare-scheme": (a) => between(a, 14, 60) && has(a, "migrant") && [],
  "pm-shram-yogi-mandhan": (a) => between(a, 18, 40) && informal(a) && !has(a, "tax") && ["Your own income must be ₹15,000 a month or less", "You pay in each month until 60"],
  "job-cards-under-mgnregs": (a) => a.age >= 18 && a.area === "rural" && (is(a, "unemployed", "farmer", "fisher", "construction", "informal") || (a.work === "home" && a.age < 60)) && ["For unskilled manual work"],

  "rojgar-seva-portal": (a) => a.age >= 18 && a.work === "unemployed" && [],
  "pm-internship-scheme": (a) => a.age >= 18 && a.age <= 35 && (level(a, 15) || (a.work === "unemployed" && passed(a, 15))) && ["Each round sets its own age and course limits"],
  "utkarsh-bangla": (a) => between(a, 15, 45) && is(a, "unemployed", "home", "informal", "construction") && ["Each course sets its own minimum education"],
  "ddu-gky": (a) => between(a, 15, 35) && a.area === "rural" && is(a, "unemployed", "home") && ["For young people from poor households"],
  "national-apprenticeship": (a) => between(a, 14, 35) && (a.work === "unemployed" || level(a, 15)) && passed(a, 5) && ["Age and education limits depend on the trade"],
  "pm-vikas": (a) => has(a, "minority") && between(a, 14, 45) && !govt(a) && a.work !== "salaried" && ["Check which courses are open near you"],

  "pm-mudra-yojana": (a) => a.age > 18 && (is(a, "business", "vendor", "artisan") || has(a, "startbiz")) && ["This is a loan for a business outside farming"],
  "pmegp": (a) => a.age >= 18 && has(a, "startbiz") && ["Only for a new project", "Larger projects need a Class VIII pass"],
  "pmfme": (a) => a.age >= 18 && has(a, "food") && ["You must be willing to take a bank loan"],
  "pm-svanidhi": (a) => a.work === "vendor" && a.area === "urban" && ["You need a vending certificate, a place in the municipal survey, or a recommendation letter"],
  "udyam-registration": (a) => a.age >= 18 && is(a, "business", "artisan") && [],
  "pradhan-mantri-vishwakarma-yojana": (a) => a.age >= 18 && a.work === "artisan" && ["Your trade must be one of the 18 listed", "One member per family"],
  "anandadhara-wbsrlm": (a) => woman(a) && a.age >= 18 && a.area === "rural" && !govt(a) && a.work !== "salaried" && ["For women from poor households, through a self-help group"],

  "banglar-awaas-yojana": (a) => a.area === "rural" && has(a, "nohouse") && ["Your family must be on the approved beneficiary list"],
  "pm-awas-yojana-urban": (a) => a.area === "urban" && has(a, "nohouse") && ["Income must be within the EWS, LIG or MIG limits", "To build, you must have rights over the land"],
  "swachh-bharat-toilet-grant": (a) => a.area === "rural" && has(a, "notoilet") && ["BPL and some other households come first"],
  "pradhan-mantri-ujjwala-yojana": (a) => woman(a) && a.age >= 18 && has(a, "nogas") && ["For poor households with no LPG connection in any name"],
  "pm-jan-dhan-yojana": (a) => a.age >= 10 && has(a, "nobank") && [],

  "pradhan-mantri-ayushman-bharat-yojana": (a) => (a.age >= 70 ? ["Aged 70 or over, you qualify at any income, but must apply separately"] : ["Your family must be in the PM-JAY list"]),
  "swasthya-sathi": () => ["Only if your family already has a card"],
  "rajya-khadya-suraksha-yojana": (a) => !govt(a) && !has(a, "tax") && ["For poorer households. Those with vehicles or large landholdings are excluded"],
  "pm-garib-kalyan-anna-yojana": () => ["Only with an AAY or PHH ration card"],
  "pm-jeevan-jyoti-bima": (a) => between(a, 18, 50) && ["Costs ₹436 a year from your savings account"],
  "pm-suraksha-bima": (a) => between(a, 18, 70) && ["Costs ₹20 a year from your savings account"],
  "atal-pension-yojana": (a) => between(a, 18, 40) && !has(a, "tax") && ["You pay in each month until 60"],
  "pm-surya-ghar-muft-bijli-yojana": () => ["You must own a house with a suitable roof"],
};

/** Schemes that depend on a card, list or purchase more than on the person. Shown in a second group. */
const WIDE = new Set(["swasthya-sathi", "rajya-khadya-suraksha-yojana", "pm-garib-kalyan-anna-yojana", "pm-jeevan-jyoti-bima", "pm-suraksha-bima", "atal-pension-yojana", "pm-surya-ghar-muft-bijli-yojana"]);

export function findSchemes(schemes, answers) {
  const fit = [], wide = [];
  for (const scheme of schemes) {
    const checks = rules[scheme.slug]?.(answers);
    if (!checks) continue;
    const general = WIDE.has(scheme.slug) || (scheme.slug === "pradhan-mantri-ayushman-bharat-yojana" && answers.age < 70);
    (general ? wide : fit).push({ scheme, checks });
  }
  const order = Object.keys(rules);
  const by = (x, y) => Number(!!y.scheme.featured) - Number(!!x.scheme.featured) || order.indexOf(x.scheme.slug) - order.indexOf(y.scheme.slug);
  return { fit: fit.sort(by), wide: wide.sort(by) };
}
