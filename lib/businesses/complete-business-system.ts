import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const completeExample = {
  low: {
    companies: 5,
    monthlyEach: 1500,
    adBuyers: 2,
    adEach: 1000,
    setupEach: 1500,
  },
  high: {
    companies: 15,
    monthlyEach: 4000,
    adBuyers: 8,
    adEach: 2000,
    setupEach: 3000,
  },
};

function side(input: typeof completeExample.low) {
  const companies = input.companies * input.monthlyEach;
  const ads = input.adBuyers * input.adEach;
  return {
    companies,
    ads,
    monthly: companies + ads,
    once: input.companies * input.setupEach,
  };
}

const low = side(completeExample.low);
const high = side(completeExample.high);

export const completeFitQuestions: readonly FitQuestion[] = [
  {
    prompt:
      "How do you feel about phoning, emailing or WhatsApping a small business owner you have never met?",
    options: [
      { text: "I enjoy it. I like talking to new people", points: 2 },
      { text: "I can do it if I have a script", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "A shop owner says not now. What do you do?",
    options: [
      { text: "Follow up in a few weeks", points: 2 },
      { text: "Try once more, then stop", points: 1 },
      { text: "Move on and never contact them again", points: 0 },
    ],
  },
  {
    prompt: "How much do you know about marketing and social media for a business?",
    options: [
      { text: "I know why it matters and I like it", points: 2 },
      { text: "A little, but I am willing to learn", points: 1 },
      { text: "Nothing, and I am not interested", points: 0 },
    ],
  },
  {
    prompt: "A company asks you whether paid ads will bring them sales. What do you say?",
    options: [
      { text: "Ads can help, and we will check the results together", points: 2 },
      { text: "Yes, definitely", points: 1 },
      { text: "I do not know", points: 0 },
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
    prompt: "A company you signed says they want to stop their monthly fee. What do you do?",
    options: [
      { text: "Ask what is wrong and help fix it", points: 2 },
      { text: "Ask once, then let them go", points: 1 },
      { text: "Just let them go", points: 0 },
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

export const completeBusiness: BusinessPageData = {
  kicker: "You sell it. The system does the daily work",
  title: "Complete business system",
  lede: "You sell a system that runs a company’s marketing, posts, lead follow-ups and books, on a computer or a phone. Honey Badger sets each company up.",
  stepsLabel: "Three steps",
  testPath: "/business/complete-business-system/test",
  interestPath: "/business/complete-business-system/interest",
  hero: {
    src: "/shop/03-complete-business-system-600.webp",
    alt: "A laptop showing charts for sales, stock and a map, next to tiles for marketing, sales, finance and stock.",
    frame: "shop",
  },
  steps: [
    { label: "Marketing and posts", icon: "chat" },
    { label: "Leads followed up", hint: "So they do not go cold", main: true, icon: "lead" },
    { label: "Books up to date", icon: "paid" },
  ],
  slides: [
    {
      title: "What it is",
      cards: [
        {
          title: "You sell. Honey Badger sets it up.",
          text: "The system runs the posts, leads, books and ads",
          strong: true,
        },
        { title: "Marketing and posts", text: "They go out without the owner doing them" },
        { title: "Leads followed up", text: "A quick reply, then a follow-up" },
        { title: "Books", text: "What came in and what went out" },
      ],
      more: "Small companies often have no time and no staff for marketing, posting, following up leads and the books. Posts do not go out, leads go cold, and the books fall behind. Hiring a marketing person and a bookkeeper costs too much. This system does that daily work in one place, on a computer or a phone, with smart automation. You sell it. Honey Badger sets each company up.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "No marketing staff", text: "Small companies that cannot hire for it" },
        { title: "One person or a family", text: "The owner is already doing everything" },
        { title: "Shops and local services", text: "Salons, restaurants and local companies" },
        { title: "Growing companies", text: "They want more leads without hiring" },
      ],
      more: "They need marketing and posts to go out regularly without them doing it. Every lead gets a quick reply and a follow-up, so they can win more work. The books stay up to date, so they know what came in and what went out. It costs far less than hiring a marketing person and a bookkeeper.",
    },
    {
      title: "How you make money",
      intro: "The companies you sign pay you. You choose what to offer, and you set the prices.",
      cards: [
        { title: "Set-up fee", text: "When each company starts" },
        { title: "Monthly fee", text: "Per company, while they use it" },
        { title: "Paid ads", text: "A fee for setting them up and running them" },
      ],
      more: "You sell. Honey Badger sets the company up and supports them. The system sets up and runs the ads with smart automation. You sell the ads and check with the company that they are working. You earn when the first company signs up and pays the set-up fee.",
    },
    {
      title: "Free to start",
      badge: "Free to start",
      cards: [
        { title: "Ready to sell", text: "The complete system is included" },
        { title: "A demo", text: "Show it on a computer or a phone" },
        { title: "Your own business", text: "It runs your marketing, posts, leads and books" },
        { title: "Training", text: "How to sell it" },
      ],
      more: "You do not pay to start. You get the system ready to sell, a demo to show companies, the same system running your own marketing, posts, leads and books, and training on how to sell it. There is no start-up cost and no monthly fee contract.",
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
        },
        foot: "Before costs. The monthly bars include company fees and ads. The set-up is separate.",
        more: `The low example is ${completeExample.low.companies} companies at ${formatRand(completeExample.low.monthlyEach)} a month (${formatRand(low.companies)}) plus ${completeExample.low.adBuyers} ads at ${formatRand(completeExample.low.adEach)} (${formatRand(low.ads)}), about ${formatRand(low.monthly)} a month. Set-up is ${completeExample.low.companies} times ${formatRand(completeExample.low.setupEach)}, ${formatRand(low.once)} once-off. The high example is ${completeExample.high.companies} companies at ${formatRand(completeExample.high.monthlyEach)} a month (${formatRand(high.companies)}) plus ${completeExample.high.adBuyers} ads at ${formatRand(completeExample.high.adEach)} (${formatRand(high.ads)}), about ${formatRand(high.monthly)} a month. Set-up is ${completeExample.high.companies} times ${formatRand(completeExample.high.setupEach)}, ${formatRand(high.once)} once-off. These amounts are before costs. This is an example only, not a promise of income.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Find companies", text: "Show them the demo" },
        { title: "Agree the work", text: "Needs and price with each company" },
        { title: "Sell the ads", text: "Then check they are working" },
        { title: "Keep in touch", text: "So your companies stay happy" },
        { title: "Check your own numbers", text: "Sales and income" },
      ],
      more: "How full the day is depends on you. You sell and you stay in touch. Honey Badger sets each company up. The system runs the posts, the lead follow-ups, the books and the ads.",
    },
    {
      title: "Who does well",
      cards: [
        { title: "Likes selling", text: "Happy talking to small business owners" },
        { title: "Gets marketing", text: "Or is willing to learn why it matters" },
        { title: "Keeps going", text: "A no is not the end" },
        { title: "Stays in touch", text: "Follow-ups happen on time" },
        { title: "Asks for a fair fee", text: "Comfortable talking about price" },
      ],
      more: "You do well if you enjoy selling to small business owners, you care about marketing or you are willing to learn, and you follow up when you said you would.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "Set-up", text: "Honey Badger sets up each company" },
        { title: "Help for your clients", text: "When they have a question" },
        { title: "Training for you", text: "How to sell it, and support after" },
        { title: "Updates", text: "The system stays current" },
        { title: "Posts, leads and books", text: "The system runs them" },
        { title: "Ads", text: "The system sets them up and runs them" },
      ],
      more: "You sell the ads and check with the company that they are working. The system sets the ads up and runs them with smart automation. You do not do the set-up or the technical work.",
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
        {
          title: "No set-up or tech work for you",
          text: "Honey Badger sets up each company, and the system runs the posts, leads, books and ads",
          good: true,
        },
      ],
      more: "If companies do not sign, or they leave, there is less to earn. The good part: you do not do the set-up or the technical work. Honey Badger sets up each company, and the system runs the posts, leads, books and ads.",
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
