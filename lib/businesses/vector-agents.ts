import type { BusinessPageData } from "@/lib/business-model";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. These are sales, not rand amounts. */
export const vectorExample = {
  lowSales: 1,
  highSales: 5,
};

export const vectorFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How do you feel about selling and talking to new people?",
    options: [
      { text: "I enjoy it", points: 2 },
      { text: "Okay once I get going", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "A buyer asks if you can give them a discount. What do you do?",
    options: [
      { text: "Listen to what they need, explain the value, and check with Vector before promising anything", points: 2 },
      { text: "Promise a discount straight away", points: 1 },
      { text: "Say no and end the chat", points: 0 },
    ],
  },
  {
    prompt: "How comfortable are you with a phone and a sales dashboard?",
    options: [
      { text: "Very, I use them every day", points: 2 },
      { text: "Okay, I would learn", points: 1 },
      { text: "Not at all", points: 0 },
    ],
  },
  {
    prompt: "A lead does not answer your first call. What do you do?",
    options: [
      { text: "Follow up politely a few times and keep notes in the dashboard", points: 2 },
      { text: "Try once more and then leave it", points: 1 },
      { text: "Forget about it", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about arranging test drives and demos?",
    options: [
      { text: "Happy to set them up and show the cart or e-bike", points: 2 },
      { text: "I would do it if needed", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "You have not made a sale this month. What do you do?",
    options: [
      { text: "Look at my leads, follow up, and find new buyers", points: 2 },
      { text: "Wait and see", points: 1 },
      { text: "Give up", points: 0 },
    ],
  },
  {
    prompt: "A buyer asks something about the cart you do not know. What do you do?",
    options: [
      { text: "Say I will find out, check with Vector, and get back to them", points: 2 },
      { text: "Guess an answer", points: 1 },
      { text: "Ignore the question", points: 0 },
    ],
  },
  {
    prompt: "How do you keep track of quotes, invoices and follow-ups?",
    options: [
      { text: "In the dashboard, updated every day", points: 2 },
      { text: "I mostly remember", points: 1 },
      { text: "I often forget", points: 0 },
    ],
  },
  {
    prompt: "How many hours a week can you give this?",
    options: [
      { text: "More than 20", points: 2 },
      { text: "10 to 20", points: 1 },
      { text: "Less than 10", points: 0 },
    ],
  },
  {
    prompt: "Why do you want to be a Vector agent?",
    options: [
      { text: "To build a steady commission income by helping people find the right cart or e-bike", points: 2 },
      { text: "I want extra money on the side", points: 1 },
      { text: "To earn lots without much work", points: 0 },
    ],
  },
];

export const vectorBusiness: BusinessPageData = {
  kicker: "Anywhere in South Africa",
  title: "Vector agents",
  lede: "Become a Vector agent. Sell golf carts and e-bikes on commission.",
  stepsLabel: "Three steps",
  testPath: "/business/vector-agents/test",
  interestPath: "/business/vector-agents/interest",
  hero: {
    src: "/shop/vector-agents-poster.jpg",
    alt: "A black golf cart and an e-bike, with agents wanted countrywide and a sales system and dashboard included.",
    frame: "poster",
  },
  steps: [
    { label: "Sign up and get your passcode", icon: "lead" },
    { label: "Quote and follow up from your dashboard", main: true, icon: "chart" },
    { label: "Sell and earn commission", icon: "paid" },
  ],
  slides: [
    {
      title: "Vision and mission",
      cards: [
        { title: "You sell.", text: "Honey Badger gives you the sales system", strong: true },
        { title: "Anywhere", text: "Agents are needed across South Africa" },
        { title: "Golf carts and e-bikes", text: "A quiet, easy way around a large area" },
        { title: "Commission", text: "You earn when you sell" },
      ],
      more: "Vector needs sales agents across the country. People who want to sell often have no sales system, no quotes or invoices, and no help with marketing. You become a Vector agent, sell golf carts and e-bikes on commission, and use a dashboard to quote, invoice and track leads. Honey Badger sets that system up for you.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Golf places", text: "Golf estates and golf clubs" },
        { title: "Stays", text: "Game farms, lodges and guest houses" },
        { title: "Land", text: "Farms and lifestyle estates" },
        { title: "Retirement", text: "Retirement villages and estates" },
        { title: "Big sites", text: "Factories, mines and campuses" },
        { title: "Families", text: "A home that wants an e-bike or a cart" },
      ],
      more: "These buyers want a quiet, easy way to get around a large area. The carts and e-bikes use a lithium battery and a smart screen, and the battery has a 3-year warranty.",
    },
    {
      title: "How you make money",
      intro: "You earn commission. That is the only way.",
      cards: [
        { title: "Earn commission", text: "On each golf cart and e-bike you sell" },
        { title: "From the first sale", text: "You earn when a buyer pays for a cart or an e-bike" },
      ],
      more: "You earn commission on golf cart and e-bike sales only. There is no other way to earn on this page. The commission amount is not shown here.",
    },
    {
      title: "Nothing to start",
      badge: "Sales system and dashboard included",
      cards: [
        { title: "Sales system", text: "And your dashboard" },
        { title: "Quotes and invoices", text: "Send them from the dashboard" },
        { title: "Leads and follow-ups", text: "Keep every buyer in one list" },
        { title: "Marketing help", text: "Content and ads, when you need them" },
        { title: "Your passcode", text: "You get it after you sign up" },
        { title: "Training", text: "How to sell the carts and e-bikes" },
      ],
      more: "There is nothing to pay to start. Included: the sales system and dashboard, quotes and invoices, leads and follow-ups, help with marketing, content and ads, passcode access after you sign up, and training to sell.",
    },
    {
      title: "Monthly cost",
      cards: [
        { title: "R500 a month", text: "You pay Honey Badger" },
        { title: "For the system", text: "The dashboard, quotes, invoices and follow-ups" },
      ],
      more: "The monthly cost is R500, paid by you to Honey Badger. That is the retainer for the agent sales system.",
    },
    {
      title: "Example earnings",
      money: {
        kind: "sales",
        lowLabel: "Low",
        highLabel: "High",
        lowSegments: [{ amount: vectorExample.lowSales, tone: "purple" }],
        highSegments: [{ amount: vectorExample.highSales, tone: "purple" }],
        lowTotal: vectorExample.lowSales,
        highTotal: vectorExample.highSales,
        totalSuffix: "a month",
        foot: "Commission on each sale.",
        more: "The low example is 1 sale a month. The high example is 5 sales a month. These are sales, not rand amounts. You earn commission on each sale. The commission amount is not shown. This is an example only, not a promise of income.",
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Find buyers", text: "Estates, farms, lodges and businesses" },
        { title: "Follow up leads", text: "In the dashboard" },
        { title: "Test drives", text: "Set up demos of the cart or e-bike" },
        { title: "Quotes and invoices", text: "Send them to the buyer" },
        { title: "Share posts", text: "Vector posts and ads" },
        { title: "Stay in touch", text: "After the sale as well" },
      ],
      more: "How full the day is depends on you. You find buyers, follow up leads, arrange test drives and demos, send quotes and invoices, share posts and ads, and keep in touch after the sale.",
    },
    {
      title: "Am I the right fit",
      cards: [
        { title: "You like selling", text: "Talking to people is easy" },
        { title: "Fine with a phone", text: "And with the dashboard" },
        { title: "Honest and reliable", text: "Buyers can count on you" },
      ],
      more: "You do well if you enjoy selling and talking to people, you are comfortable with a phone and a dashboard, and you are honest and reliable.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "Sales system", text: "And your dashboard" },
        { title: "Quotes and invoices", text: "Ready for you to send" },
        { title: "Leads and follow-ups", text: "So nothing is forgotten" },
        { title: "Marketing help", text: "Content and ads" },
        { title: "Your passcode", text: "After you sign up" },
        { title: "Training and support", text: "Honey Badger stays with you" },
      ],
      more: "Honey Badger gives you the sales system and dashboard, quotes and invoices, leads and follow-ups, help with marketing, content and ads, passcode access after you sign up, and training and support.",
    },
    {
      title: "Many agents",
      badge: "Anywhere in South Africa",
      country: true,
      more: "Many people can be Vector agents, anywhere in South Africa. This is not limited to one owner or one town.",
    },
    {
      title: "Honest risks",
      cards: [
        { title: "Sales first", text: "Income depends on how many sales you make" },
        {
          title: "Nothing to start",
          text: "Honey Badger gives you the system, training and support",
          good: true,
        },
      ],
      more: "If you do not make sales, there is no commission. The good part: there is nothing to start, and Honey Badger gives you the system, training and support.",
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
