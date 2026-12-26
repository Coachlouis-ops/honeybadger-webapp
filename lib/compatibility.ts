/**
 * 10-point business compatibility test.
 * Approved rewrite 26 Dec 2026: score the 15 shop businesses, then rank them.
 */

export const COMPATIBILITY_SLUGS = [
  "vector-agents",
  "furniture-supplier-search",
  "company-management-system",
  "complete-business-system",
  "industrial-catalogue",
  "branded-storefront-app",
  "town-business-directory",
  "school-community-app",
  "bookkeeping-system",
  "social-posting-and-lead-system",
  "sport-management-talent-agency",
  "salon-booking",
  "birdiebook",
  "sluber",
  "memorial-bloom",
] as const;

export type CompatibilitySlug = (typeof COMPATIBILITY_SLUGS)[number];

export type CompatibilityLocale = "en" | "af";

export type CompatibilityGroup = "selling" | "running" | "promoting";

export const SELLING_SLUGS = [
  "vector-agents",
  "furniture-supplier-search",
  "company-management-system",
  "complete-business-system",
  "industrial-catalogue",
  "branded-storefront-app",
  "town-business-directory",
  "school-community-app",
  "bookkeeping-system",
  "social-posting-and-lead-system",
  "salon-booking",
] as const satisfies readonly CompatibilitySlug[];

export const RUNNING_SLUGS = [
  "sport-management-talent-agency",
  "sluber",
  "memorial-bloom",
] as const satisfies readonly CompatibilitySlug[];

export const PROMOTING_SLUGS = ["birdiebook"] as const satisfies readonly CompatibilitySlug[];

const GROUP_SLUGS: Record<CompatibilityGroup, readonly CompatibilitySlug[]> = {
  selling: SELLING_SLUGS,
  running: RUNNING_SLUGS,
  promoting: PROMOTING_SLUGS,
};

export type CompatibilityOption = {
  text: string;
  points: Partial<Record<CompatibilitySlug, number>>;
};

export type CompatibilityQuestion = {
  prompt: string;
  options: readonly CompatibilityOption[];
};

export type CompatibilityCopy = {
  title: string;
  description: string;
  introTitle: string;
  introBody: string;
  start: string;
  count: string;
  back: string;
  resultKicker: string;
  resultLead: string;
  seeBusiness: string;
  retake: string;
  disclaimer: string;
  percent: string;
};

export type RankedBusiness = {
  slug: CompatibilitySlug;
  score: number;
  percent: number;
};

/** Shop tile slug for furniture differs from the business page slug. */
export const SHOP_LOOKUP_SLUG: Record<CompatibilitySlug, string> = {
  "vector-agents": "vector-agents",
  "furniture-supplier-search": "multi-supplier-search",
  "company-management-system": "company-management-system",
  "complete-business-system": "complete-business-system",
  "industrial-catalogue": "industrial-catalogue",
  "branded-storefront-app": "branded-storefront-app",
  "town-business-directory": "town-business-directory",
  "school-community-app": "school-community-app",
  "bookkeeping-system": "bookkeeping-system",
  "social-posting-and-lead-system": "social-posting-and-lead-system",
  "sport-management-talent-agency": "sport-management-talent-agency",
  "salon-booking": "salon-booking",
  birdiebook: "birdiebook",
  sluber: "sluber",
  "memorial-bloom": "memorial-bloom",
};

const NOTE_SLUGS = new Set<CompatibilitySlug>([
  "birdiebook",
  "sluber",
  "memorial-bloom",
]);

export function showsShopNote(slug: CompatibilitySlug) {
  return NOTE_SLUGS.has(slug);
}

export const compatibilityCopy: Record<CompatibilityLocale, CompatibilityCopy> = {
  en: {
    title: "Which business matches you?",
    description:
      "Take this 10-point test to see which businesses match you best.",
    introTitle: "Which business matches you?",
    introBody:
      "Answer 10 short questions. At the end we rank all 15 businesses in the shop for you.",
    start: "Start the test",
    count: "{n} of {total}",
    back: "Back",
    resultKicker: "Your ranking",
    resultLead:
      "These businesses are ranked for you, from most recommended to least recommended.",
    seeBusiness: "See this business",
    retake: "Take the test again",
    disclaimer: "This is not a promise of income.",
    percent: "{n}%",
  },
  af: {
    title: "Watter besigheid pas by jou?",
    description:
      "Doen hierdie toets van 10 punte om te sien watter besighede die beste by jou pas.",
    introTitle: "Watter besigheid pas by jou?",
    introBody:
      "Antwoord 10 kort vrae. Aan die einde rangskik ons al 15 besighede in die winkel vir jou.",
    start: "Begin die toets",
    count: "{n} van {total}",
    back: "Terug",
    resultKicker: "Jou ranglys",
    resultLead:
      "Hierdie besighede is vir jou gerangskik, van die meeste aanbeveel tot die minste aanbeveel.",
    seeBusiness: "Sien hierdie besigheid",
    retake: "Doen die toets weer",
    disclaimer: "Dit is nie 'n belofte van inkomste nie.",
    percent: "{n}%",
  },
};

function pointsFor(
  slugs: readonly CompatibilitySlug[],
  value: number,
): Partial<Record<CompatibilitySlug, number>> {
  return Object.fromEntries(slugs.map((slug) => [slug, value]));
}

function groupPoints(
  group: CompatibilityGroup,
  value: number,
): Partial<Record<CompatibilitySlug, number>> {
  return pointsFor(GROUP_SLUGS[group], value);
}

const BUSINESS_OWNERS: readonly CompatibilitySlug[] = [
  "furniture-supplier-search",
  "company-management-system",
  "complete-business-system",
  "industrial-catalogue",
  "branded-storefront-app",
  "town-business-directory",
  "school-community-app",
  "bookkeeping-system",
  "social-posting-and-lead-system",
  "salon-booking",
];

const scoring: readonly (readonly Partial<Record<CompatibilitySlug, number>>[])[] = [
  [
    groupPoints("selling", 2),
    groupPoints("selling", 1),
    groupPoints("selling", -4),
  ],
  [
    groupPoints("selling", 2),
    groupPoints("selling", 1),
    groupPoints("selling", -4),
  ],
  [
    groupPoints("running", 2),
    groupPoints("promoting", 2),
    groupPoints("selling", 1),
  ],
  [
    { "vector-agents": 3 },
    { "furniture-supplier-search": 3 },
    { "company-management-system": 3 },
    { "complete-business-system": 3 },
    { "industrial-catalogue": 3 },
  ],
  [
    { "branded-storefront-app": 3 },
    { "town-business-directory": 3 },
    { "school-community-app": 3 },
    { "bookkeeping-system": 3 },
    { "social-posting-and-lead-system": 3 },
  ],
  [
    { "salon-booking": 3 },
    { birdiebook: 3 },
    { "sport-management-talent-agency": 3 },
    { sluber: 3 },
    { "memorial-bloom": 3 },
  ],
  [
    { "vector-agents": 2 },
    pointsFor(BUSINESS_OWNERS, 2),
    { birdiebook: 2 },
    { "sport-management-talent-agency": 2 },
    { "memorial-bloom": 2 },
  ],
  [
    groupPoints("selling", -3),
    groupPoints("running", -3),
    groupPoints("promoting", -3),
    {},
  ],
  [
    pointsFor(
      [
        "vector-agents",
        "furniture-supplier-search",
        "industrial-catalogue",
        "branded-storefront-app",
      ],
      1,
    ),
    pointsFor(
      [
        "company-management-system",
        "complete-business-system",
        "bookkeeping-system",
        "social-posting-and-lead-system",
      ],
      1,
    ),
    pointsFor(["sport-management-talent-agency", "birdiebook"], 1),
    pointsFor(
      [
        "town-business-directory",
        "school-community-app",
        "salon-booking",
        "sluber",
        "memorial-bloom",
      ],
      1,
    ),
  ],
  [
    groupPoints("selling", 2),
    groupPoints("running", 2),
    groupPoints("promoting", 2),
  ],
];

const englishPrompts = [
  "How do you feel about selling?",
  "How do you feel about speaking with a client on the phone?",
  "If selling is not for you, what would you rather do?",
  "Which of these appeals to you most?",
  "Which of these appeals to you most?",
  "Which of these appeals to you most?",
  "Who would you most like this work to be for?",
  "What puts you off most?",
  "Which world appeals to you more?",
  "Which of these would you rather be known for?",
] as const;

const englishOptions: readonly (readonly string[])[] = [
  [
    "I am happy to sell",
    "I can sell if I have to",
    "I definitely do not want to sell",
  ],
  [
    "I am comfortable speaking with a client on the phone",
    "I can do it, but I do not enjoy it",
    "I definitely do not want to speak with clients on the phone",
  ],
  [
    "Run a business myself",
    "Promote something to the people who use it",
    "Selling is fine for me",
  ],
  [
    "Golf carts and e-bikes",
    "Furniture",
    "A system that runs a company's sales, stock and invoices",
    "A system that runs a company's marketing, posts, leads and books",
    "A phone catalogue for parts suppliers",
  ],
  [
    "A shop app in a shop's own name",
    "A directory of businesses in one town",
    "An app for a school or club",
    "A simple bookkeeping system",
    "A system that posts and follows up enquiries",
  ],
  [
    "A booking system for salons and barbers",
    "A golf app",
    "A sports academy or talent agency",
    "An app for nearby services",
    "Grave cleaning and memorial care",
  ],
  [
    "People buying golf carts or e-bikes",
    "Business owners",
    "Golfers",
    "Young athletes and their parents",
    "Families caring for a loved one's grave",
  ],
  [
    "Selling",
    "Running a business",
    "Promoting",
    "Nothing, I can do any of these",
  ],
  [
    "Products, shops and suppliers",
    "Companies and their systems",
    "Sport and golf",
    "Local services and families",
  ],
  [
    "Selling a product or a system",
    "Running a business people rely on",
    "Promoting something people use",
  ],
];

const afrikaansPrompts = [
  "Hoe voel jy oor verkoop?",
  "Hoe voel jy daaroor om met ’n kliënt oor die foon te praat?",
  "As verkoop nie vir jou is nie, wat sou jy eerder doen?",
  "Watter een hiervan trek jou die meeste aan?",
  "Watter een hiervan trek jou die meeste aan?",
  "Watter een hiervan trek jou die meeste aan?",
  "Vir wie wil jy die graagste hierdie werk doen?",
  "Wat sit jou die meeste af?",
  "Watter wêreld trek jou meer aan?",
  "Waarvoor sou jy eerder bekend wil wees?",
] as const;

const afrikaansOptions: readonly (readonly string[])[] = [
  [
    "Ek is gelukkig om te verkoop",
    "Ek kan verkoop as ek moet",
    "Ek wil beslis nie verkoop nie",
  ],
  [
    "Ek is gemaklik om met ’n kliënt oor die foon te praat",
    "Ek kan dit doen, maar ek geniet dit nie",
    "Ek wil beslis nie met kliënte oor die foon praat nie",
  ],
  [
    "Self ’n besigheid bestuur",
    "Iets bevorder aan die mense wat dit gebruik",
    "Verkoop is reg vir my",
  ],
  [
    "Gholfkarre en e-fietse",
    "Meubels",
    "’n Stelsel wat ’n maatskappy se verkope, voorraad en fakture bestuur",
    "’n Stelsel wat ’n maatskappy se bemarking, plasings, navrae en boeke bestuur",
    "’n Foonkatalogus vir onderdeleverskaffers",
  ],
  [
    "’n Winkeltoep in ’n winkel se eie naam",
    "’n Gids van besighede in een dorp",
    "’n Toep vir ’n skool of klub",
    "’n Eenvoudige boekhoudstelsel",
    "’n Stelsel wat plaas en navrae opvolg",
  ],
  [
    "’n Besprekingstelsel vir salonne en haarkappers",
    "’n Gholftoep",
    "’n Sportakademie of talentagentskap",
    "’n Toep vir dienste naby",
    "Grafskoonmaak en gedenksorg",
  ],
  [
    "Mense wat gholfkarre of e-fietse koop",
    "Besigheidseienaars",
    "Gholfspelers",
    "Jong atlete en hul ouers",
    "Families wat sorg vir ’n geliefde se graf",
  ],
  [
    "Verkoop",
    "’n Besigheid bestuur",
    "Bevordering",
    "Niks, ek kan enige van hierdie doen",
  ],
  [
    "Produkte, winkels en verskaffers",
    "Maatskappye en hul stelsels",
    "Sport en gholf",
    "Plaaslike dienste en families",
  ],
  [
    "’n Produk of ’n stelsel verkoop",
    "’n Besigheid bestuur waarop mense staatmaak",
    "Iets bevorder wat mense gebruik",
  ],
];

function buildQuestions(
  prompts: readonly string[],
  options: readonly (readonly string[])[],
): CompatibilityQuestion[] {
  return prompts.map((prompt, questionIndex) => {
    const labels = options[questionIndex];
    const targets = scoring[questionIndex];
    if (!labels || !targets || labels.length !== targets.length) {
      throw new Error(`Compatibility question ${questionIndex + 1} is incomplete.`);
    }
    return {
      prompt,
      options: labels.map((text, optionIndex) => ({
        text,
        points: targets[optionIndex] ?? {},
      })),
    };
  });
}

export const compatibilityQuestions: Record<
  CompatibilityLocale,
  readonly CompatibilityQuestion[]
> = {
  en: buildQuestions(englishPrompts, englishOptions),
  af: buildQuestions(afrikaansPrompts, afrikaansOptions),
};

export function emptyScores(): Record<CompatibilitySlug, number> {
  return Object.fromEntries(COMPATIBILITY_SLUGS.map((slug) => [slug, 0])) as Record<
    CompatibilitySlug,
    number
  >;
}

export function addAnswerScores(
  scores: Record<CompatibilitySlug, number>,
  points: Partial<Record<CompatibilitySlug, number>>,
) {
  for (const slug of COMPATIBILITY_SLUGS) {
    const value = points[slug];
    if (value) scores[slug] += value;
  }
}

export function scoreAnswers(
  locale: CompatibilityLocale,
  picks: readonly number[],
): Record<CompatibilitySlug, number> {
  const questions = compatibilityQuestions[locale];
  if (picks.length !== questions.length) {
    throw new Error("The compatibility test needs one answer for each question.");
  }

  const scores = emptyScores();
  picks.forEach((pick, index) => {
    const option = questions[index]?.options[pick];
    if (!option) {
      throw new Error(`Question ${index + 1} has no answer at position ${pick}.`);
    }
    addAnswerScores(scores, option.points);
  });
  return scores;
}

export function percentForScore(score: number, lowest: number, highest: number) {
  if (highest === lowest) return 100;
  return Math.round(50 + (50 * (score - lowest)) / (highest - lowest));
}

export function rankCompatibility(
  scores: Record<CompatibilitySlug, number>,
): RankedBusiness[] {
  const ranked = [...COMPATIBILITY_SLUGS].sort((left, right) => {
    const diff = scores[right] - scores[left];
    if (diff !== 0) return diff;
    return COMPATIBILITY_SLUGS.indexOf(left) - COMPATIBILITY_SLUGS.indexOf(right);
  });
  const values = ranked.map((slug) => scores[slug]);
  const highest = Math.max(...values);
  const lowest = Math.min(...values);
  return ranked.map((slug) => ({
    slug,
    score: scores[slug],
    percent: percentForScore(scores[slug], lowest, highest),
  }));
}

export function rankAnswers(
  locale: CompatibilityLocale,
  picks: readonly number[],
): RankedBusiness[] {
  return rankCompatibility(scoreAnswers(locale, picks));
}

export function formatCount(template: string, n: number, total: number) {
  return template.replace("{n}", String(n)).replace("{total}", String(total));
}

export function formatPercent(template: string, n: number) {
  return template.replace("{n}", String(n));
}
