import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const storefrontExample = {
  low: {
    shops: 3,
    monthlyEach: 1200,
    alertEach: 300,
    adBuyers: 1,
    adEach: 1000,
    setupEach: 3000,
    loadingEach: 1500,
  },
  high: {
    shops: 15,
    monthlyEach: 2500,
    alertEach: 500,
    adBuyers: 8,
    adEach: 2000,
    setupEach: 6000,
    loadingEach: 3000,
  },
};

function side(input: typeof storefrontExample.low) {
  const shops = input.shops * input.monthlyEach;
  const alerts = input.shops * input.alertEach;
  const ads = input.adBuyers * input.adEach;
  const setup = input.shops * input.setupEach;
  const loading = input.shops * input.loadingEach;
  return {
    shops,
    alerts,
    ads,
    monthly: shops + alerts + ads,
    setup,
    loading,
    once: setup + loading,
  };
}

const low = side(storefrontExample.low);
const high = side(storefrontExample.high);

export const storefrontFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How do you feel about walking into a shop or phoning a shop owner you have never met?",
    options: [
      { text: "I enjoy it. I like talking to new people", points: 2 },
      { text: "I can do it if I have a script", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "How much do you like retail, shopping and good-looking brands?",
    options: [
      { text: "I love it and notice what shops do well", points: 2 },
      { text: "A little, but I am keen to learn", points: 1 },
      { text: "Not at all", points: 0 },
    ],
  },
  {
    prompt: "A shop sends you dark, blurry product photos. What do you do?",
    options: [
      { text: "Help them get better photos before the app goes live", points: 2 },
      { text: "Use them anyway", points: 1 },
      { text: "Leave it to them", points: 0 },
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
    prompt: "A shop has a big sale coming up. What do you suggest?",
    options: [
      { text: "Send a specials alert to their shoppers and run an ad", points: 2 },
      { text: "Tell them to post it on Facebook", points: 1 },
      { text: "Nothing, it is their job", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about asking a shop for a set-up fee and a monthly fee?",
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
    prompt: "Your first month brings no new shops. What do you do?",
    options: [
      { text: "Keep going. That is normal", points: 2 },
      { text: "Feel worried, but carry on", points: 1 },
      { text: "Give up", points: 0 },
    ],
  },
  {
    prompt: "Why do you want this business?",
    options: [
      { text: "To build my own income selling to shops", points: 2 },
      { text: "For extra money on the side", points: 1 },
      { text: "I am not sure yet", points: 0 },
    ],
  },
];

export const storefrontBusiness: BusinessPageData = {
  kicker: "You sell it. Honey Badger sets it up",
  title: "Branded storefront app",
  lede: "A shop app in the shop’s own name and colours. Shoppers browse the range, see the specials and send an order.",
  stepsLabel: "Three steps",
  testPath: "/business/branded-storefront-app/test",
  interestPath: "/business/branded-storefront-app/interest",
  hero: {
    src: "/shop/05-branded-storefront-600.webp",
    alt: "A phone showing a furniture shop with sofas, beds and dining, next to a leather sofa in a room.",
    frame: "shop",
  },
  steps: [
    { label: "Browse the range", icon: "search" },
    { label: "See the specials", hint: "New stock and offers", main: true, icon: "tag" },
    { label: "Send the order", icon: "chat" },
  ],
  slides: [
    {
      title: "Vision and mission",
      cards: [
        {
          title: "You sell. Honey Badger sets it up.",
          text: "The app is in the shop’s own name and colours",
          strong: true,
        },
        {
          title: "Vision",
          text: "Shoppers keep the shop on their phone and see specials as they come in",
        },
        {
          title: "Mission",
          text: "You sell this shop app to shops. Honey Badger builds it",
        },
        {
          title: "One place",
          text: "Browse the range, see the specials, then send the order",
        },
      ],
      more: "Shops that sell to the public lose shoppers to the big online stores. Their products sit on a social page or a paper flyer, and shoppers forget about them. This is a shop app on the phone, in the shop’s own name, logo and colours. Shoppers browse the ranges, see the specials, and send an order or an enquiry. They get a phone alert when new stock or specials come in. You sell it. Honey Badger sets each shop up.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Any shop", text: "If it sells to the public" },
        { title: "Own name", text: "Their logo and their colours" },
        { title: "Ranges and specials", text: "The full range, any time" },
        { title: "Phone alerts", text: "New stock and specials go to the shopper’s phone" },
      ],
      more: "Shoppers keep the shop’s own app on their phone, so the shop stays in mind. Specials and new stock go straight to their phones as alerts. There are no flyers and no printing. Shoppers browse the full range any time and send an order or an enquiry in seconds. The shop looks as professional as the big online stores, in its own name and colours.",
    },
    {
      title: "How you make money",
      intro: "The shops you sign pay you. You choose what to offer, and you set the prices.",
      cards: [
        { title: "Set-up fee", text: "To build the shop app when a shop starts" },
        { title: "Monthly fee", text: "To keep it running" },
        { title: "Loading fee", text: "For putting in the products and photos" },
        { title: "Specials alerts", text: "A monthly fee for the phone alerts" },
        { title: "Paid ads", text: "A fee for setting them up and running them" },
      ],
      more: "You sell. Honey Badger sets the shop app up and supports the shop. You collect the product lists, photos and specials. Honey Badger loads them. The system sends the specials alerts and runs the ads with smart automation. You sell the ads and check with the shop that they are working. You earn when the first shop signs up and pays the set-up fee.",
    },
    {
      title: "Free to start",
      badge: "Free to start",
      cards: [
        { title: "Ready to sell", text: "The shop app system is included" },
        { title: "A demo shop app", text: "Show it to a shop on a phone" },
        { title: "Training", text: "How to sell it" },
        { title: "Sales sheets", text: "And a short demo video" },
      ],
      more: "You do not pay to start. You get the shop app system ready to sell, a demo shop app to show shops, training on how to sell it, sales sheets and a short demo video. There is no start-up cost and no monthly fee contract.",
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
          { amount: low.alerts, tone: "cyan" },
          { amount: low.shops, tone: "purple" },
        ],
        highSegments: [
          { amount: high.ads, tone: "orange" },
          { amount: high.alerts, tone: "cyan" },
          { amount: high.shops, tone: "purple" },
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
        more: `The low example is ${storefrontExample.low.shops} shops at ${formatRand(storefrontExample.low.monthlyEach)} a month (${formatRand(low.shops)}) plus alerts at ${formatRand(storefrontExample.low.alertEach)} each (${formatRand(low.alerts)}) plus ${storefrontExample.low.adBuyers} ad at ${formatRand(storefrontExample.low.adEach)} (${formatRand(low.ads)}), about ${formatRand(low.monthly)} a month. Set-up is ${storefrontExample.low.shops} times ${formatRand(storefrontExample.low.setupEach)} (${formatRand(low.setup)}) plus loading ${storefrontExample.low.shops} times ${formatRand(storefrontExample.low.loadingEach)} (${formatRand(low.loading)}), ${formatRand(low.once)} once-off. The high example is ${storefrontExample.high.shops} shops at ${formatRand(storefrontExample.high.monthlyEach)} a month (${formatRand(high.shops)}) plus alerts at ${formatRand(storefrontExample.high.alertEach)} each (${formatRand(high.alerts)}) plus ${storefrontExample.high.adBuyers} ads at ${formatRand(storefrontExample.high.adEach)} (${formatRand(high.ads)}), about ${formatRand(high.monthly)} a month. Set-up is ${storefrontExample.high.shops} times ${formatRand(storefrontExample.high.setupEach)} (${formatRand(high.setup)}) plus loading ${storefrontExample.high.shops} times ${formatRand(storefrontExample.high.loadingEach)} (${formatRand(high.loading)}), ${formatRand(high.once)} once-off. These amounts are before costs. This is an example only, not a promise of income.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Find shops", text: "Show them the demo app" },
        { title: "Agree the work", text: "Needs and price with each shop" },
        { title: "Collect the list", text: "Products, photos and specials" },
        { title: "Sell the ads", text: "Then check they are working" },
        { title: "Keep in touch", text: "So your shops stay happy" },
        { title: "Check your own numbers", text: "Sales and income" },
      ],
      more: "How full the day is depends on you. You sell, you collect the product lists, photos and specials, and you stay in touch. Honey Badger sets each shop app up and loads what you collected. The system sends the alerts and runs the ads.",
    },
    {
      title: "Am I the right fit",
      cards: [
        { title: "Likes selling", text: "Happy talking to shop owners" },
        { title: "Likes shops", text: "Retail, shopping and good-looking brands" },
        { title: "An eye for it", text: "Good photos and specials" },
        { title: "Keeps going", text: "A no is not the end" },
        { title: "Stays in touch", text: "Follow-ups happen on time" },
        { title: "Asks for a fair fee", text: "Comfortable talking about price" },
      ],
      more: "You do well if you enjoy selling to shop owners, you like retail and good-looking brands, you notice a good photo and a good special, and you follow up when you said you would.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "Set-up", text: "Each shop’s app, in its own name and colours" },
        { title: "Products and specials", text: "Honey Badger loads what you collect" },
        { title: "Alerts", text: "The system sends them" },
        { title: "Ads", text: "The system sets them up and runs them" },
        { title: "Help for your shops", text: "When they have a question" },
        { title: "Training and updates", text: "How to sell it, and the system stays current" },
      ],
      more: "You sell the ads and check with the shop that they are working. The system sends the specials alerts and runs the ads with smart automation. You do not do the technical work. You collect the product lists, photos and specials. Honey Badger loads them.",
    },
    {
      title: "Many owners",
      badge: "Many owners. No exclusive area",
      more: "More than one person can run this business. You do not get a town or a region to yourself.",
    },
    {
      title: "Honest risks",
      cards: [
        { title: "Shops first", text: "Income depends on how many shops you sign" },
        {
          title: "No tech work for you",
          text: "Honey Badger sets up each shop’s app, loads the products and specials, and the system sends the alerts and runs the ads",
          good: true,
        },
      ],
      more: "If shops do not sign, there is less to earn. The good part: you do not do the technical work. Honey Badger sets up each shop’s app, loads the products and specials, and the system sends the alerts and runs the ads.",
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
