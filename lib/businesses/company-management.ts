import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const companyExample = {
  low: { companies: 3, monthlyEach: 2500, setupEach: 2500 },
  high: { companies: 10, monthlyEach: 8000, setupEach: 5000 },
};

function side(input: { companies: number; monthlyEach: number; setupEach: number }) {
  return {
    monthly: input.companies * input.monthlyEach,
    once: input.companies * input.setupEach,
  };
}

const low = side(companyExample.low);
const high = side(companyExample.high);

export const companyFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How do you feel about phoning, emailing or WhatsApping a business owner you have never met?",
    options: [
      { text: "I enjoy it. I like talking to new people", points: 2 },
      { text: "I can do it if I have a script", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "A company owner says not now. What do you do?",
    options: [
      { text: "Follow up in a few weeks", points: 2 },
      { text: "Try once more, then stop", points: 1 },
      { text: "Move on and never contact them again", points: 0 },
    ],
  },
  {
    prompt: "How well do you know how a business runs, from a lead to an invoice?",
    options: [
      { text: "Very well. I have worked in or run one", points: 2 },
      { text: "I have some idea", points: 1 },
      { text: "Not really", points: 0 },
    ],
  },
  {
    prompt: "An owner tells you about their problems. What do you do?",
    options: [
      { text: "Listen and ask questions first", points: 2 },
      { text: "Listen a bit, then show the system", points: 1 },
      { text: "Go straight to my pitch", points: 0 },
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
    prompt: "How do you keep track of follow-ups?",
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
    prompt: "Companies can take time to decide. Your first month brings no new clients. What do you do?",
    options: [
      { text: "Keep going. That is normal", points: 2 },
      { text: "Feel worried, but carry on", points: 1 },
      { text: "Give up", points: 0 },
    ],
  },
  {
    prompt: "How comfortable are you showing a demo on a phone or laptop to a business owner?",
    options: [
      { text: "Very comfortable", points: 2 },
      { text: "Fine with some practice", points: 1 },
      { text: "Not comfortable", points: 0 },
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

export const companyBusiness: BusinessPageData = {
  kicker: "You sell it. We look after the clients",
  title: "Company management system",
  lede: "You sell one phone-first system to companies. Honey Badger sets it up, loads their details, trains their staff, and helps them when they are stuck.",
  stepsLabel: "Three steps",
  testPath: "/business/company-management-system/test",
  interestPath: "/business/company-management-system/interest",
  hero: {
    src: "/shop/02-company-management-600.webp",
    alt: "A dark screen for leads, quotes, invoices, stock, visits, sales and cashflow, next to a person in a suit.",
    frame: "shop",
  },
  steps: [
    { label: "Lead", icon: "lead" },
    { label: "Sale and stock", hint: "The work in the middle", main: true, icon: "box" },
    { label: "Invoice and paid", icon: "paid" },
  ],
  slides: [
    {
      title: "What it is",
      cards: [
        {
          title: "You sell. We set it up and look after your clients.",
          text: "You do not do the technical work",
          strong: true,
        },
        { title: "One system", text: "Lead, quote, sale, stock, invoice, paid" },
        { title: "On the phone", text: "The owner can see the whole business" },
        { title: "Smart automation", text: "The repeat steps are handled" },
      ],
      more: "Companies often run on spreadsheets, messages and paper. Leads get lost, and the owner cannot see how the business is doing. This system keeps that work in one place, from the first lead to the invoice being paid. You sell it. Honey Badger sets it up and looks after your clients.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Small and medium companies", text: "They want less mess and more time" },
        { title: "Groups and branches", text: "Several branches or brands, one view" },
        { title: "Busy teams with stock", text: "Shops, wholesalers, factories, service companies" },
      ],
      more: "These companies want to save time, stop losing leads and money, and see the whole business on the phone. You find them and show them the system.",
    },
    {
      title: "How you make money",
      intro: "The companies you sign pay you. You choose what to offer, and you set the prices.",
      cards: [
        { title: "Once-off set-up fee", text: "When a company starts" },
        { title: "Monthly fee", text: "Per company, branch or user" },
        { title: "Staff training", text: "Charged per session" },
        { title: "Loading their data", text: "Customers, stock and prices" },
        { title: "Extra reports and changes", text: "When they ask for more" },
        { title: "Support agreement", text: "Help when they are stuck" },
      ],
      more: "You can offer any mix of these. You decide the prices. You earn when the first company starts using the system.",
    },
    {
      title: "Free to start",
      badge: "Free to start",
      cards: [
        { title: "Ready to sell", text: "The company system is included" },
        { title: "A demo", text: "Show it to companies on a phone or laptop" },
        { title: "Your own system", text: "Run your sales and your clients" },
      ],
      more: "You do not pay to start. You get the system ready to sell, a demo version to show companies, and your own management system to run your business. There is no website and no social pages in this one. There is no start-up cost and no monthly fee contract.",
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
        lowLabel: "Low example",
        highLabel: "High example",
        lowSegments: [{ amount: low.monthly, tone: "purple" }],
        highSegments: [{ amount: high.monthly, tone: "purple" }],
        lowTotal: low.monthly,
        highTotal: high.monthly,
        totalSuffix: "a month",
        onceOff: {
          heading: "Once-off set-up, separate from the monthly amount",
          lowLabel: "Low set-up",
          highLabel: "High set-up",
          low: low.once,
          high: high.once,
        },
        foot: "Before costs. Training, data loading, extras and support sit on top.",
        more: `The low example is ${companyExample.low.companies} companies at ${formatRand(companyExample.low.monthlyEach)} a month (${formatRand(low.monthly)} a month), plus set-up of ${companyExample.low.companies} times ${formatRand(companyExample.low.setupEach)} (${formatRand(low.once)} once-off). The high example is ${companyExample.high.companies} companies at ${formatRand(companyExample.high.monthlyEach)} a month (${formatRand(high.monthly)} a month), plus set-up of ${companyExample.high.companies} times ${formatRand(companyExample.high.setupEach)} (${formatRand(high.once)} once-off). These amounts are before costs. Training, data loading, extras and support sit on top. This is an example only, not a promise of income.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Find companies", text: "Show them the demo" },
        { title: "Sit with them", text: "Agree what they need" },
        { title: "Check your own system", text: "Your sales and your clients" },
      ],
      more: "How full the day is depends on you. Some people do this beside other work. Some people do it full-time. You do not set the system up and you do not train their staff. Honey Badger does that.",
    },
    {
      title: "Who does well",
      cards: [
        { title: "Likes selling", text: "Happy talking to business owners" },
        { title: "Knows a business", text: "From a lead through to an invoice" },
        { title: "Listens", text: "Hears how an owner’s day really goes" },
        { title: "Keeps going", text: "A no is not the end" },
        { title: "Follows up", text: "Organised, and on time" },
        { title: "Asks for a fair fee", text: "Comfortable talking about price" },
      ],
      more: "You do well if you enjoy selling to owners, you understand how a company runs, and you follow up when you said you would.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "Set-up and loading", text: "Each company’s details go in" },
        { title: "Staff training", text: "Honey Badger trains their people" },
        { title: "Help for your clients", text: "When they get stuck" },
        { title: "Support for you", text: "Training and someone to ask" },
        { title: "Updates", text: "Maintenance included" },
        { title: "Pitch pack", text: "Scripts and marketing help with smart automation" },
      ],
      more: "You sell. Honey Badger delivers. They set the system up, load the company’s details, train the staff, and help your clients. You also get training, support, updates, sales scripts, a pitch pack, and marketing help with smart automation.",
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
        { title: "You do the selling", text: "The system will not sell for you" },
        {
          title: "No set-up or tech work for you",
          text: "Honey Badger does it",
          good: true,
        },
      ],
      more: "If companies do not sign, there is little to earn. The system will not find them for you. The good part: you do not do the set-up or the technical work.",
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
