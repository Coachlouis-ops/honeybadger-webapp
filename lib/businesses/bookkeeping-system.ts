import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const booksExample = {
  low: {
    businesses: 5,
    monthlyEach: 800,
    addOns: 2,
    addOnEach: 300,
    setupEach: 1500,
    oldBooks: 2,
    oldBooksEach: 2000,
    training: 3,
    trainingEach: 1000,
  },
  high: {
    businesses: 60,
    monthlyEach: 1000,
    addOns: 25,
    addOnEach: 400,
    setupEach: 2500,
    oldBooks: 20,
    oldBooksEach: 3000,
    training: 30,
    trainingEach: 1500,
  },
};

function side(input: typeof booksExample.low) {
  const fees = input.businesses * input.monthlyEach;
  const addOns = input.addOns * input.addOnEach;
  const setup = input.businesses * input.setupEach;
  const oldBooks = input.oldBooks * input.oldBooksEach;
  const training = input.training * input.trainingEach;
  return {
    fees,
    addOns,
    monthly: fees + addOns,
    setup,
    oldBooks,
    training,
    once: setup + oldBooks + training,
  };
}

const low = side(booksExample.low);
const high = side(booksExample.high);

export const booksFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How do you feel about working with numbers?",
    options: [
      { text: "I am neat and careful. I like things to add up", points: 2 },
      { text: "I am okay if I take my time", points: 1 },
      { text: "I avoid numbers", points: 0 },
    ],
  },
  {
    prompt: "A business owner does not understand how to send an invoice in the system. What do you do?",
    options: [
      { text: "Show them step by step in plain words until they get it", points: 2 },
      { text: "Send them the how-to guide", points: 1 },
      { text: "Tell them to figure it out", points: 0 },
    ],
  },
  {
    prompt: "A friend asks how much a business you signed made last month. What do you do?",
    options: [
      { text: "Keep it private. It is not mine to share", points: 2 },
      { text: "Give a rough idea", points: 1 },
      { text: "Tell them. It is just a friend", points: 0 },
    ],
  },
  {
    prompt: "A business’s books are six months behind. How would you help?",
    options: [
      { text: "Help load the old books step by step and get them up to date", points: 2 },
      { text: "Load some of it and leave the rest", points: 1 },
      { text: "Tell them it is too late", points: 0 },
    ],
  },
  {
    prompt: "A business says not now. What do you do?",
    options: [
      { text: "Follow up in a few weeks", points: 2 },
      { text: "Try once more, then stop", points: 1 },
      { text: "Move on and never contact them again", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about asking for a set-up fee and a monthly fee?",
    options: [
      { text: "Comfortable. It is fair for what they get", points: 2 },
      { text: "A bit nervous, but I can do it", points: 1 },
      { text: "I would rather not ask for money", points: 0 },
    ],
  },
  {
    prompt: "How do you keep track of follow-ups and monthly payments?",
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
    prompt: "Another owner is also selling to businesses near you. How do you feel?",
    options: [
      { text: "Fine. I will give better service", points: 2 },
      { text: "A bit worried, but I will carry on", points: 1 },
      { text: "I would give up", points: 0 },
    ],
  },
  {
    prompt: "Why do you want this business?",
    options: [
      { text: "To build my own income and help small businesses get their books in order", points: 2 },
      { text: "For extra money on the side", points: 1 },
      { text: "I am not sure yet", points: 0 },
    ],
  },
];

export const booksBusiness: BusinessPageData = {
  kicker: "You sell it. Honey Badger sets it up",
  title: "Bookkeeping system",
  lede: "You sell a simple system so small businesses can do their own books. It is books only. Honey Badger sets each one up.",
  stepsLabel: "Three steps",
  testPath: "/business/bookkeeping-system/test",
  interestPath: "/business/bookkeeping-system/interest",
  hero: {
    src: "/shop/08-bookkeeping-system-600.webp",
    alt: "A laptop showing invoices, money in and money out, and reports, beside a notebook and a calculator.",
    frame: "shop",
  },
  steps: [
    { label: "Send your invoices", icon: "chat" },
    { label: "Bring in your bank statement", hint: "See what came in and went out", main: true, icon: "box" },
    { label: "See your reports", icon: "chart" },
  ],
  slides: [
    {
      title: "Vision and mission",
      cards: [
        {
          title: "You sell. Honey Badger sets it up.",
          text: "Small businesses do their own books",
          strong: true,
        },
        {
          title: "Vision",
          text: "The books stay up to date, on a computer or a phone",
        },
        {
          title: "Mission",
          text: "You sell this books system. Honey Badger sets each business up",
        },
        {
          title: "Books only",
          text: "No marketing, posts or leads",
        },
      ],
      more: "Slips sit in a shoebox. Invoices are everywhere. The books are months behind. The owner does not know what came in or what went out. Tax time is a panic. A monthly bookkeeper costs too much. This is a simple bookkeeping system for small businesses that do their own books, on a computer or a phone. They send invoices, bring in bank statements and see clear reports. It is not a heavy finance program, and it is not a marketing system. You sell it. Honey Badger sets each business up and supports them.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Small shops and families", text: "They do their own books" },
        { title: "Trades", text: "Builders, plumbers, electricians and more" },
        { title: "Self-employed people", text: "Freelancers who invoice as they go" },
        { title: "Small practices", text: "Doctors, lawyers, consultants" },
        { title: "New businesses", text: "Just starting out" },
        { title: "Clubs and churches", text: "And other groups that are not for profit" },
      ],
      more: "Their books stay up to date each month. They see what came in, what went out, and who still owes them. Invoices go out quickly and look professional, so they get paid sooner. Tax time is calm, because everything is in one place for the accountant. It costs far less than a monthly bookkeeper. It is simple on a phone, and they do not need finance training.",
    },
    {
      title: "How you make money",
      intro: "The businesses you sign pay you. You set the prices.",
      cards: [
        { title: "Set-up fee", text: "Once, for each business" },
        { title: "Monthly fee", text: "Per business, while they use it" },
        { title: "Old books", text: "A once-off fee to load books that are behind" },
        { title: "Staff training", text: "A fee to train their people" },
        { title: "Add-ons", text: "Extra things, such as staff pay or more users" },
      ],
      more: "You sell the system. Honey Badger sets it up and supports the business. You earn when the first business pays its set-up fee.",
    },
    {
      title: "Free to start",
      badge: "Free to start",
      cards: [
        { title: "A demo system", text: "Show the books on a computer or a phone" },
        { title: "Sales sheets", text: "And a short demo video" },
        { title: "Sales training", text: "How to sell it" },
        { title: "A how-to guide", text: "You use it to train each business’s staff" },
        { title: "A price guide", text: "Set-up, monthly and add-on fees" },
      ],
      more: "You do not pay to start. You get a demo bookkeeping system to show businesses, sales sheets with a short demo video, sales training, a how-to guide so you can train each business’s staff, and a price guide for the set-up fee, the monthly fee and the add-ons. There is no start-up cost and no monthly fee contract.",
    },
    {
      title: "Monthly costs",
      cards: [
        { title: "No fixed bill", text: "Nothing is set in advance" },
        { title: "We talk", text: "Honey Badger’s share" },
        { title: "We agree together", text: "In a conversation, like the other businesses" },
      ],
      more: "There is no fixed monthly bill. What Honey Badger keeps is agreed in a conversation.",
    },
    {
      title: "Example earnings",
      money: {
        lowLabel: "Low",
        highLabel: "High",
        lowSegments: [
          { amount: low.addOns, tone: "orange" },
          { amount: low.fees, tone: "purple" },
        ],
        highSegments: [
          { amount: high.addOns, tone: "orange" },
          { amount: high.fees, tone: "purple" },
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
            { amount: low.training, tone: "pink" },
            { amount: low.oldBooks, tone: "cyan" },
            { amount: low.setup, tone: "orange" },
          ],
          highSegments: [
            { amount: high.training, tone: "pink" },
            { amount: high.oldBooks, tone: "cyan" },
            { amount: high.setup, tone: "orange" },
          ],
        },
        foot: "Before costs.",
        more: `The low example is ${booksExample.low.businesses} businesses at ${formatRand(booksExample.low.monthlyEach)} a month (${formatRand(low.fees)}) plus ${booksExample.low.addOns} add-ons at ${formatRand(booksExample.low.addOnEach)} (${formatRand(low.addOns)}), about ${formatRand(low.monthly)} a month. Set-up is ${booksExample.low.businesses} times ${formatRand(booksExample.low.setupEach)} (${formatRand(low.setup)}) plus old books ${booksExample.low.oldBooks} times ${formatRand(booksExample.low.oldBooksEach)} (${formatRand(low.oldBooks)}) plus training ${booksExample.low.training} times ${formatRand(booksExample.low.trainingEach)} (${formatRand(low.training)}), ${formatRand(low.once)} once-off. The high example is ${booksExample.high.businesses} businesses at ${formatRand(booksExample.high.monthlyEach)} a month (${formatRand(high.fees)}) plus ${booksExample.high.addOns} add-ons at ${formatRand(booksExample.high.addOnEach)} (${formatRand(high.addOns)}), about ${formatRand(high.monthly)} a month. Set-up is ${booksExample.high.businesses} times ${formatRand(booksExample.high.setupEach)} (${formatRand(high.setup)}) plus old books ${booksExample.high.oldBooks} times ${formatRand(booksExample.high.oldBooksEach)} (${formatRand(high.oldBooks)}) plus training ${booksExample.high.training} times ${formatRand(booksExample.high.trainingEach)} (${formatRand(high.training)}), ${formatRand(high.once)} once-off. These amounts are before costs. This is an example only, not a promise of income.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Show the demo", text: "To small businesses" },
        { title: "Train their staff", text: "Using the how-to guide" },
        { title: "Load old books", text: "For businesses that are behind" },
        { title: "Answer how-to questions", text: "In plain words" },
        { title: "Keep in touch", text: "So they keep paying each month" },
        { title: "Check your own numbers", text: "Sales and sign-ups" },
      ],
      more: "How full the day is depends on you. You show the demo, you train each business’s staff with the how-to guide, you help load old books, you answer simple questions, and you stay in touch. Honey Badger sets up and hosts each system.",
    },
    {
      title: "Am I the right fit",
      cards: [
        { title: "Careful with numbers", text: "Neat, and you like things to add up" },
        { title: "Patient", text: "You explain in plain words" },
        { title: "Keeps it private", text: "A business’s money stays private" },
        { title: "Keeps going", text: "A no is not the end" },
        { title: "Stays organised", text: "Follow-ups and monthly payments happen on time" },
      ],
      more: "You do well if you are neat and careful with numbers, you are patient when you explain things in plain words, you keep a business’s money information private, and you follow up when you said you would.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "Set-up and hosting", text: "Each business’s own system" },
        { title: "Their name and logo", text: "On invoices and reports" },
        { title: "Support for you", text: "Honey Badger trains you and helps after you start" },
        { title: "Updated and safe", text: "The system stays current" },
        { title: "Backups", text: "Every business’s books are backed up" },
        { title: "Payments and renewals", text: "The system handles them" },
      ],
      more: "Honey Badger sets up and hosts each business’s system, puts their name and logo on the invoices and reports, trains and supports you, keeps the system updated and safe, backs up every business’s books, and handles the payments and monthly renewals in the system. You do not do the technical work.",
    },
    {
      title: "Many owners",
      badge: "Many owners. No exclusive area",
      more: "More than one person can run this business. Anyone can sell to any business. You do not get an area to yourself.",
    },
    {
      title: "Honest risks",
      cards: [
        { title: "Businesses first", text: "Income depends on how many businesses you sign" },
        {
          title: "No tech work for you",
          text: "Honey Badger sets up and hosts each business’s system with its own name and logo, keeps it updated, safe and backed up, and handles the monthly payments and renewals",
          good: true,
        },
      ],
      more: "If businesses do not sign, there is less to earn. The good part: you do not do the technical work. Honey Badger sets up and hosts each business’s system with its own name and logo, keeps it updated, safe and backed up, and handles the monthly payments and renewals.",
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
