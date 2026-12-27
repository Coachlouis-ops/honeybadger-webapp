import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const industrialExample = {
  low: {
    companies: 3,
    monthlyEach: 1500,
    adBuyers: 1,
    adEach: 1000,
    setupEach: 3000,
    loadingEach: 2000,
  },
  high: {
    companies: 12,
    monthlyEach: 4000,
    adBuyers: 6,
    adEach: 2000,
    setupEach: 8000,
    loadingEach: 5000,
  },
};

function side(input: typeof industrialExample.low) {
  const companies = input.companies * input.monthlyEach;
  const ads = input.adBuyers * input.adEach;
  const setup = input.companies * input.setupEach;
  const loading = input.companies * input.loadingEach;
  return {
    companies,
    ads,
    monthly: companies + ads,
    setup,
    loading,
    once: setup + loading,
  };
}

const low = side(industrialExample.low);
const high = side(industrialExample.high);

export const industrialFitQuestions: readonly FitQuestion[] = [
  {
    prompt:
      "How do you feel about phoning, emailing or visiting a wholesaler or factory owner you have never met?",
    options: [
      { text: "I enjoy it. I like talking to new people", points: 2 },
      { text: "I can do it if I have a script", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "How much do you know about parts, tools or industrial products?",
    options: [
      { text: "I know the trade well", points: 2 },
      { text: "A little, but I am keen to learn", points: 1 },
      { text: "Nothing, and I am not interested", points: 0 },
    ],
  },
  {
    prompt:
      "A buyer must find part number 6205-2RS among thousands of parts. How careful are you with codes and details like that?",
    options: [
      { text: "Very careful, I double-check", points: 2 },
      { text: "Careful most of the time", points: 1 },
      { text: "Details bore me", points: 0 },
    ],
  },
  {
    prompt: "A factory owner says not now. What do you do?",
    options: [
      { text: "Follow up in a few weeks", points: 2 },
      { text: "Try once more, then stop", points: 1 },
      { text: "Move on and never contact them again", points: 0 },
    ],
  },
  {
    prompt: "A company is slow to send you their product list and photos. What do you do?",
    options: [
      { text: "Remind them kindly and help them get it done", points: 2 },
      { text: "Wait and hope they send it", points: 1 },
      { text: "Give up on them", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about asking a company for a set-up fee and a monthly fee?",
    options: [
      { text: "Comfortable. It is fair for what they get", points: 2 },
      { text: "A bit nervous, but I can do it", points: 1 },
      { text: "I would rather not ask for money", points: 0 },
    ],
  },
  {
    prompt: "How do you keep track of follow-ups and keep in touch with clients?",
    options: [
      { text: "A calendar or list, always on time", points: 2 },
      { text: "I mostly remember", points: 1 },
      { text: "I often forget", points: 0 },
    ],
  },
  {
    prompt: "How many hours a week can you give this business?",
    options: [
      { text: "More than 20", points: 2 },
      { text: "10 to 20", points: 1 },
      { text: "Less than 10", points: 0 },
    ],
  },
  {
    prompt: "Your first month brings no new companies. What do you do?",
    options: [
      { text: "Keep going. That is normal", points: 2 },
      { text: "Feel worried, but carry on", points: 1 },
      { text: "Give up", points: 0 },
    ],
  },
  {
    prompt: "Why do you want this business?",
    options: [
      { text: "To build my own income selling to businesses", points: 2 },
      { text: "For extra money on the side", points: 1 },
      { text: "I am not sure yet", points: 0 },
    ],
  },
];

export const industrialBusiness: BusinessPageData = {
  kicker: "You sell it. Honey Badger sets it up",
  title: "Industrial catalogue with quote cart",
  lede: "A phone catalogue for wholesalers, factories and any other supplier. Buyers search, check stock and send a quote.",
  stepsLabel: "Three steps",
  testPath: "/business/industrial-catalogue/test",
  interestPath: "/business/industrial-catalogue/interest",
  hero: {
    src: "/shop/04-industrial-catalogue-600.webp",
    alt: "Bearings, gears and a chain on a bench, next to a phone showing a parts catalogue and a quote cart.",
    frame: "shop",
  },
  steps: [
    { label: "Search the part", icon: "search" },
    { label: "Check stock", hint: "See if it is in stock", main: true, icon: "box" },
    { label: "Send the quote", icon: "chat" },
  ],
  slides: [
    {
      title: "Vision and mission",
      cards: [
        {
          title: "You sell. Honey Badger sets it up.",
          text: "The catalogue runs on the buyer’s phone",
          strong: true,
        },
        {
          title: "Vision",
          text: "A buyer finds the part and sends a quote without phoning around",
        },
        {
          title: "Mission",
          text: "You sell this phone catalogue to suppliers. Honey Badger builds it",
        },
        {
          title: "One quote",
          text: "Search the part, check stock, then send the request",
        },
      ],
      more: "Buyers phone around and wait. Suppliers lose sales because the range sits in a paper price list or a PDF that nobody can search. This phone catalogue is for parts suppliers and trades, such as bearings, gears, belts, tools and farm equipment, and for any other supplier with a product range. A buyer searches by part number, name or size, sees the specs and whether it is in stock, adds the parts to a quote cart and sends one quote request by WhatsApp or email. You sell it. Honey Badger sets each company up.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Wholesalers", text: "A product range that buyers need to search" },
        { title: "Factories", text: "The same, when the range is theirs" },
        { title: "Any other supplier", text: "If they have a list of products" },
        { title: "Parts and trades", text: "Bearings, gears, belts, tools, farm equipment" },
      ],
      more: "Buyers find any product in seconds by code, name or size, and they see if it is in stock. Quote requests arrive complete and ready to price, with no back and forth. The sales team stops sending price lists and PDFs. The catalogue works all day and all night, even after the company has closed.",
    },
    {
      title: "How you make money",
      intro: "The companies you sign pay you. You choose what to offer, and you set the prices.",
      cards: [
        { title: "Set-up fee", text: "To build the catalogue when a company starts" },
        { title: "Monthly fee", text: "To keep it running and up to date" },
        { title: "Loading fee", text: "For putting in the products and photos" },
        { title: "Paid ads", text: "A fee for setting them up and running them" },
      ],
      more: "You sell. Honey Badger sets the catalogue up and supports the company. You collect the product lists and photos. Honey Badger loads them. The system sets up and runs the ads with smart automation. You sell the ads and check with the company that they are working. You earn when the first company signs up and pays the set-up fee.",
    },
    {
      title: "Free to start",
      badge: "Free to start",
      cards: [
        { title: "Ready to sell", text: "The catalogue system is included" },
        { title: "A demo catalogue", text: "Show it to a company on a phone" },
        { title: "Training", text: "How to sell it" },
        { title: "Sales sheets", text: "And a short demo video" },
      ],
      more: "You do not pay to start. You get the catalogue system ready to sell, a demo catalogue to show companies, training on how to sell it, sales sheets and a short demo video. There is no start-up cost and no monthly fee contract.",
    },
    {
      title: "Monthly costs",
      cards: [
        { title: "No fixed bill", text: "Nothing is set in advance" },
        { title: "We talk", text: "Honey Badger’s share and your running costs" },
        { title: "We agree together", text: "It depends how hard you run it" },
      ],
      more: "There is no fixed monthly bill. What Honey Badger keeps, and what it costs you to run the business, is agreed in a conversation. It depends on how intensely you run it.",
    },
    {
      title: "Example earnings",
      money: {
        lowLabel: "Low",
        highLabel: "High",
        lowSegments: [
          { amount: low.ads, tone: "orange" },
          { amount: low.companies, tone: "purple" },
        ],
        highSegments: [
          { amount: high.ads, tone: "orange" },
          { amount: high.companies, tone: "purple" },
        ],
        lowTotal: low.monthly,
        highTotal: high.monthly,
        totalSuffix: "a month",
        onceOff: {
          heading: "Once-off set-up",
          lowLabel: "Low",
          highLabel: "High",
          low: low.once,
          high: high.once,
          lowSegments: [
            { amount: low.loading, tone: "cyan" },
            { amount: low.setup, tone: "orange" },
          ],
          highSegments: [
            { amount: high.loading, tone: "cyan" },
            { amount: high.setup, tone: "orange" },
          ],
        },
        foot: "Before costs.",
        more: `The low example is ${industrialExample.low.companies} companies at ${formatRand(industrialExample.low.monthlyEach)} a month (${formatRand(low.companies)}) plus ${industrialExample.low.adBuyers} ad at ${formatRand(industrialExample.low.adEach)} (${formatRand(low.ads)}), about ${formatRand(low.monthly)} a month. Set-up is ${industrialExample.low.companies} times ${formatRand(industrialExample.low.setupEach)} (${formatRand(low.setup)}) plus loading ${industrialExample.low.companies} times ${formatRand(industrialExample.low.loadingEach)} (${formatRand(low.loading)}), ${formatRand(low.once)} once-off. The high example is ${industrialExample.high.companies} companies at ${formatRand(industrialExample.high.monthlyEach)} a month (${formatRand(high.companies)}) plus ${industrialExample.high.adBuyers} ads at ${formatRand(industrialExample.high.adEach)} (${formatRand(high.ads)}), about ${formatRand(high.monthly)} a month. Set-up is ${industrialExample.high.companies} times ${formatRand(industrialExample.high.setupEach)} (${formatRand(high.setup)}) plus loading ${industrialExample.high.companies} times ${formatRand(industrialExample.high.loadingEach)} (${formatRand(high.loading)}), ${formatRand(high.once)} once-off. These amounts are before costs. This is an example only, not a promise of income.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Find companies", text: "Show wholesalers and factories the demo" },
        { title: "Agree the work", text: "Needs and price with each company" },
        { title: "Collect the list", text: "Product lists and photos from the company" },
        { title: "Sell the ads", text: "Then check they are working" },
        { title: "Keep in touch", text: "So your companies stay happy" },
        { title: "Check your own numbers", text: "Sales and income" },
      ],
      more: "How full the day is depends on you. You sell, you collect the product lists and photos, and you stay in touch. Honey Badger sets each catalogue up and loads what you collected. The system runs the ads.",
    },
    {
      title: "Am I the right fit",
      cards: [
        { title: "Likes selling", text: "Happy talking to business owners" },
        { title: "Knows the trade", text: "Or is keen to learn it" },
        { title: "Careful with codes", text: "Part numbers and details get a second look" },
        { title: "Keeps going", text: "A no is not the end" },
        { title: "Stays in touch", text: "Follow-ups happen on time" },
        { title: "Asks for a fair fee", text: "Comfortable talking about price" },
      ],
      more: "You do well if you enjoy selling to business owners, you know the trade or you are keen to learn, you are careful with product codes, and you follow up when you said you would.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "Set-up", text: "Honey Badger sets up each company’s catalogue" },
        { title: "Products and photos", text: "Honey Badger loads what you collect" },
        { title: "Ads", text: "The system sets them up and runs them" },
        { title: "Help for your clients", text: "When they have a question" },
        { title: "Training for you", text: "How to sell it, and support after" },
        { title: "Updates", text: "The system stays current" },
      ],
      more: "You sell the ads and check with the company that they are working. The system sets the ads up and runs them with smart automation. You do not do the technical work. You collect the product lists and photos. Honey Badger loads them.",
    },
    {
      title: "Many owners",
      badge: "Many owners. No exclusive area",
      more: "More than one person can run this business. You do not get a town or a region to yourself.",
    },
    {
      title: "Honest risks",
      cards: [
        { title: "Companies first", text: "Income depends on who you sign" },
        { title: "They can stop", text: "A company can end the monthly fee if they are not happy" },
        { title: "They can take time", text: "Some companies are slow to decide" },
        { title: "Lists can be slow", text: "Product lists and photos can take a while to collect" },
        {
          title: "No tech work for you",
          text: "Honey Badger sets up each company’s catalogue, loads the products and photos, and the system runs the ads",
          good: true,
        },
      ],
      more: "If companies do not sign, or they leave, there is less to earn. Some take a long time to say yes, and getting the product list and photos can be slow. The good part: you do not do the technical work. Honey Badger sets up each company’s catalogue, loads the products and photos, and the system runs the ads.",
    },
    {
      title: "What happens next",
      cards: [
        { title: "Confirmation email", text: "We got it" },
        { title: "Within 2 working days", text: "Honey Badger contacts you" },
        { title: "A call or a meeting", text: "We talk it through" },
      ],
      more: "After you leave your details, you get a confirmation email. Honey Badger contacts you within 2 working days for a call or a meeting.",
    },
  ],
};
