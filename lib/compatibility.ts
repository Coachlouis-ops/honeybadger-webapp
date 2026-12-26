/**
 * 10-point business compatibility test.
 * Scoring: each chosen answer adds one point to every listed business.
 * Highest score wins. Ties are broken by the rule in resolveCompatibility.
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

export type CompatibilityOption = {
  text: string;
  businesses: readonly CompatibilitySlug[];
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
      "Take this 10-point test to see which business matches you best.",
    introTitle: "Which business matches you?",
    introBody:
      "Answer 10 short questions. Pick the answer that feels most like you. At the end we show you one business from the shop.",
    start: "Start the test",
    count: "{n} of {total}",
    back: "Back",
    resultKicker: "Your match",
    resultLead: "This business matches you best.",
    seeBusiness: "See this business",
    retake: "Take the test again",
    disclaimer: "This is not a promise of income.",
  },
  af: {
    title: "Watter besigheid pas by jou?",
    description:
      "Doen hierdie toets van 10 punte om te sien watter besigheid die beste by jou pas.",
    introTitle: "Watter besigheid pas by jou?",
    introBody:
      "Antwoord 10 kort vrae. Kies die antwoord wat die meeste soos jy voel. Aan die einde wys ons jou een besigheid uit die winkel.",
    start: "Begin die toets",
    count: "{n} van {total}",
    back: "Terug",
    resultKicker: "Jou pas",
    resultLead: "Hierdie besigheid pas die beste by jou.",
    seeBusiness: "Sien hierdie besigheid",
    retake: "Doen die toets weer",
    disclaimer: "Dit is nie 'n belofte van inkomste nie.",
  },
};

const scoring: readonly (readonly (readonly CompatibilitySlug[])[])[] = [
  [
    ["vector-agents", "complete-business-system"],
    [
      "furniture-supplier-search",
      "branded-storefront-app",
      "industrial-catalogue",
    ],
    ["town-business-directory", "school-community-app"],
    ["sport-management-talent-agency", "birdiebook", "memorial-bloom"],
    [
      "salon-booking",
      "bookkeeping-system",
      "social-posting-and-lead-system",
      "company-management-system",
      "sluber",
    ],
  ],
  [
    ["vector-agents", "furniture-supplier-search"],
    ["branded-storefront-app", "complete-business-system"],
    ["town-business-directory"],
    ["school-community-app"],
    ["salon-booking", "sluber"],
  ],
  [
    ["town-business-directory", "school-community-app", "salon-booking"],
    [
      "vector-agents",
      "complete-business-system",
      "social-posting-and-lead-system",
    ],
    ["birdiebook", "sluber"],
    ["memorial-bloom"],
  ],
  [
    ["vector-agents"],
    ["furniture-supplier-search", "industrial-catalogue"],
    [
      "company-management-system",
      "complete-business-system",
      "bookkeeping-system",
    ],
    ["social-posting-and-lead-system"],
    ["sport-management-talent-agency", "school-community-app"],
  ],
  [
    ["vector-agents"],
    ["birdiebook"],
    ["sport-management-talent-agency"],
    ["salon-booking"],
    ["memorial-bloom"],
  ],
  [
    ["bookkeeping-system"],
    ["company-management-system"],
    ["vector-agents", "town-business-directory"],
    ["social-posting-and-lead-system"],
    ["branded-storefront-app", "industrial-catalogue"],
  ],
  [
    ["social-posting-and-lead-system", "salon-booking"],
    ["complete-business-system", "company-management-system"],
    ["birdiebook", "sluber"],
    ["town-business-directory", "school-community-app"],
    ["vector-agents"],
  ],
  [
    ["furniture-supplier-search"],
    ["industrial-catalogue"],
    ["branded-storefront-app"],
    ["salon-booking"],
    ["sluber"],
  ],
  [
    ["birdiebook", "vector-agents"],
    ["school-community-app"],
    ["town-business-directory"],
    ["salon-booking"],
    ["sport-management-talent-agency"],
    [
      "complete-business-system",
      "company-management-system",
      "bookkeeping-system",
    ],
  ],
  [
    ["social-posting-and-lead-system", "sluber"],
    ["town-business-directory"],
    ["birdiebook", "memorial-bloom"],
    ["complete-business-system", "branded-storefront-app"],
    ["vector-agents"],
  ],
];

const englishPrompts = [
  "What kind of work feels most like you?",
  "Who would you rather spend your day with?",
  "Do you want to work in one place, or anywhere?",
  "What are you most comfortable doing?",
  "Which of these would you be proud to run?",
  "How do you feel about numbers and paperwork?",
  "Would you rather start small on the side, or go full-time?",
  "What kind of customer do you understand best?",
  "Where do you already know people?",
  "What would you most like to give your family?",
] as const;

const englishOptions: readonly (readonly string[])[] = [
  [
    "Being out, meeting people and selling",
    "Helping a shop or a supplier sell",
    "Looking after a town, a school or a club",
    "Sport, golf or helping families",
    "Keeping things tidy: bookings, books, posts",
  ],
  [
    "Buyers and sellers",
    "Shop owners",
    "Local businesses in one town",
    "Parents, schools and clubs",
    "People who need a booking or a service",
  ],
  [
    "My own town",
    "Anywhere in South Africa",
    "One business that only I own",
    "A few areas",
  ],
  [
    "Talking people into something",
    "Comparing and finding the right thing",
    "Setting up a system for someone else",
    "Posting and following up enquiries",
    "Organising people and events",
  ],
  [
    "Selling golf carts and e-bikes",
    "A golf app",
    "A sports academy or talent agency",
    "A salon booking system",
    "Something that helps families remember a loved one",
  ],
  [
    "I like books, invoices and reports",
    "I like a system that runs the whole company",
    "I'd rather be out with people",
    "I like posts and messages",
    "I like orders and stock",
  ],
  [
    "On the side, from my phone",
    "Full-time, building something of my own",
    "One owner, one app",
    "Local, in my community",
    "Out selling",
  ],
  [
    "People buying furniture",
    "People buying parts for work",
    "Shoppers who want a shop's own app",
    "People booking hair and beauty",
    "People who need a service, like Uber but for services",
  ],
  [
    "Golf",
    "Schools or clubs",
    "My town's businesses",
    "Salons",
    "Sport",
    "I know people who run companies",
  ],
  [
    "More freedom to choose my own hours",
    "A business people in my town know",
    "Something I can be proud to own",
    "Work that helps other businesses grow",
    "A clear result from selling",
  ],
];

const afrikaansPrompts = [
  "Watter soort werk voel die meeste soos jy?",
  "Saam met wie wil jy eerder jou dag deurbring?",
  "Wil jy op een plek werk, of oral?",
  "Waarmee is jy die gemaklikste?",
  "Watter een hiervan sal jy trots wees om te bestuur?",
  "Hoe voel jy oor syfers en papierwerk?",
  "Wil jy eerder klein begin as ’n sylyn, of voltyds?",
  "Watter soort klant verstaan jy die beste?",
  "Waar ken jy reeds mense?",
  "Wat wil jy die graagste vir jou gesin gee?",
] as const;

const afrikaansOptions: readonly (readonly string[])[] = [
  [
    "Buite wees, mense ontmoet en verkoop",
    "’n Winkel of verskaffer help om te verkoop",
    "Omsien na ’n dorp, ’n skool of ’n klub",
    "Sport, gholf of gesinne help",
    "Dinge netjies hou: besprekings, boeke, plasings",
  ],
  [
    "Kopers en verkopers",
    "Winkeleienaars",
    "Plaaslike besighede in een dorp",
    "Ouers, skole en klubs",
    "Mense wat ’n bespreking of ’n diens nodig het",
  ],
  [
    "My eie dorp",
    "Oral in Suid-Afrika",
    "Een besigheid wat net ek besit",
    "’n Paar areas",
  ],
  [
    "Mense oortuig",
    "Vergelyk en die regte ding vind",
    "’n Stelsel vir iemand anders opstel",
    "Plaas en navrae opvolg",
    "Mense en geleenthede reël",
  ],
  [
    "Gholfkarre en e-fietse verkoop",
    "’n Gholftoep",
    "’n Sportakademie of talentagentskap",
    "’n Salonbesprekingstelsel",
    "Iets wat gesinne help om ’n geliefde te onthou",
  ],
  [
    "Ek hou van boeke, fakture en verslae",
    "Ek hou van ’n stelsel wat die hele maatskappy bestuur",
    "Ek is eerder buite by mense",
    "Ek hou van plasings en boodskappe",
    "Ek hou van bestellings en voorraad",
  ],
  [
    "As ’n sylyn, van my foon af",
    "Voltyds, iets van my eie bou",
    "Een eienaar, een toep",
    "Plaaslik, in my gemeenskap",
    "Buite verkoop",
  ],
  [
    "Mense wat meubels koop",
    "Mense wat onderdele vir werk koop",
    "Kopers wat ’n winkel se eie toep wil hê",
    "Mense wat haar- en skoonheidsdienste bespreek",
    "Mense wat ’n diens nodig het, soos Uber maar vir dienste",
  ],
  [
    "Gholf",
    "Skole of klubs",
    "My dorp se besighede",
    "Salonne",
    "Sport",
    "Ek ken mense wat maatskappye bestuur",
  ],
  [
    "Meer vryheid om my eie ure te kies",
    "’n Besigheid wat mense in my dorp ken",
    "Iets waarop ek trots kan wees om te besit",
    "Werk wat ander besighede help groei",
    "’n Duidelike resultaat uit verkoop",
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
        businesses: targets[optionIndex] ?? [],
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
  businesses: readonly CompatibilitySlug[],
) {
  for (const slug of businesses) {
    scores[slug] += 1;
  }
}

/**
 * Tie rule:
 * 1. The business with the most points is the match.
 * 2. If two or more businesses share that top score, walk the chosen answers
 *    from question 10 down to question 1.
 * 3. At each question, keep only the still-tied businesses that the chosen
 *    answer named. If that leaves exactly one, it is the match. If it leaves
 *    more than one, continue with that smaller set. If the answer named none
 *    of the still-tied businesses, or named all of them, skip the question.
 * 4. If more than one business is still tied after question 1, pick the one
 *    listed first in the draft shop list (COMPATIBILITY_SLUGS order).
 */
export function resolveCompatibility(
  scores: Record<CompatibilitySlug, number>,
  chosen: readonly (readonly CompatibilitySlug[])[],
): CompatibilitySlug {
  let top = 0;
  for (const slug of COMPATIBILITY_SLUGS) {
    if (scores[slug] > top) top = scores[slug];
  }

  let remaining = COMPATIBILITY_SLUGS.filter((slug) => scores[slug] === top);
  if (remaining.length === 1) return remaining[0];

  for (let index = chosen.length - 1; index >= 0; index -= 1) {
    const named = remaining.filter((slug) => chosen[index]?.includes(slug));
    if (named.length === 0 || named.length === remaining.length) continue;
    remaining = named;
    if (remaining.length === 1) return remaining[0];
  }

  return remaining[0] ?? COMPATIBILITY_SLUGS[0];
}

export function scoreCompatibility(
  locale: CompatibilityLocale,
  picks: readonly number[],
): CompatibilitySlug {
  const questions = compatibilityQuestions[locale];
  if (picks.length !== questions.length) {
    throw new Error("The compatibility test needs one answer for each question.");
  }

  const scores = emptyScores();
  const chosen: CompatibilitySlug[][] = [];

  picks.forEach((pick, index) => {
    const option = questions[index]?.options[pick];
    if (!option) {
      throw new Error(`Question ${index + 1} has no answer at position ${pick}.`);
    }
    chosen.push([...option.businesses]);
    addAnswerScores(scores, option.businesses);
  });

  return resolveCompatibility(scores, chosen);
}

export function formatCount(template: string, n: number, total: number) {
  return template.replace("{n}", String(n)).replace("{total}", String(total));
}
