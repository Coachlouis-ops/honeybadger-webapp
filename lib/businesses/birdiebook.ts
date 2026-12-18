import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const birdiebookExample = {
  fee: 50,
  lowGolfers: 500,
  highGolfers: 10000,
};

const lowYear = birdiebookExample.lowGolfers * birdiebookExample.fee;
const highYear = birdiebookExample.highGolfers * birdiebookExample.fee;

export const birdiebookFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How much do you love golf and spend time around golfers?",
    options: [
      { text: "A lot, I play and know many golfers", points: 2 },
      { text: "I play now and then", points: 1 },
      { text: "Not really", points: 0 },
    ],
  },
  {
    prompt: "A golfer asks why they should pay R50 a year. What do you say?",
    options: [
      { text: "Show how it finds where they lose shots, so they know what to practise, for less than a sleeve of balls", points: 2 },
      { text: "Say everyone is using it", points: 1 },
      { text: "Tell them it is free so they download it", points: 0 },
    ],
  },
  {
    prompt: "How comfortable are you with phones, apps and social media?",
    options: [
      { text: "Very, I use them every day", points: 2 },
      { text: "Okay, I would learn", points: 1 },
      { text: "Not at all", points: 0 },
    ],
  },
  {
    prompt: "How would you get golfers to download Birdiebook?",
    options: [
      { text: "A plan: golf days, club notice boards, golf groups and regular social posts", points: 2 },
      { text: "Post about it now and then", points: 1 },
      { text: "Wait for golfers to find it", points: 0 },
    ],
  },
  {
    prompt: "After the first month only 50 golfers have paid. What do you do?",
    options: [
      { text: "Keep promoting, visit more clubs and groups each week", points: 2 },
      { text: "Slow down and wait a bit", points: 1 },
      { text: "Give up", points: 0 },
    ],
  },
  {
    prompt: "A golfer leaves a bad review about a missing feature. What do you do?",
    options: [
      { text: "Thank them, answer kindly and pass the idea to Honey Badger", points: 2 },
      { text: "Ignore it and hope it gets buried", points: 1 },
      { text: "Argue with them", points: 0 },
    ],
  },
  {
    prompt: "How do you keep track of downloads, renewals and questions?",
    options: [
      { text: "I check the store numbers and a list every week", points: 2 },
      { text: "I mostly remember", points: 1 },
      { text: "I often forget", points: 0 },
    ],
  },
  {
    prompt: "Renewal time comes and some golfers might not renew. What do you do?",
    options: [
      { text: "Remind them what they gained and share new features before renewal", points: 2 },
      { text: "Hope they renew by themselves", points: 1 },
      { text: "Nothing, it is out of my hands", points: 0 },
    ],
  },
  {
    prompt: "How many hours a week can you give Birdiebook?",
    options: [
      { text: "More than 20", points: 2 },
      { text: "10 to 20", points: 1 },
      { text: "Less than 10", points: 0 },
    ],
  },
  {
    prompt: "Why do you want to own Birdiebook?",
    options: [
      { text: "To build a real golf business that helps golfers improve, and grow it with Honey Badger", points: 2 },
      { text: "I want extra money on the side", points: 1 },
      { text: "To get rich quick without work", points: 0 },
    ],
  },
];

export const birdiebookBusiness: BusinessPageData = {
  kicker: "1 owner only",
  title: "Birdiebook",
  lede: "You own the golf app. Golfers pay R50 a year. Honey Badger sets it up.",
  stepsLabel: "Three steps",
  testPath: "/business/birdiebook/test",
  interestPath: "/business/birdiebook/interest",
  mark: {
    src: "/shop/15-birdiebook-icon.webp",
    alt: "Birdiebook",
  },
  hero: {
    src: "/shop/15-birdiebook-poster.webp",
    alt: "Birdiebook: see where you lose shots",
    frame: "poster",
  },
  steps: [
    { label: "Log your round", icon: "lead" },
    { label: "See where you lose shots", main: true, icon: "chart" },
    { label: "Practise and climb the matchplay ladder", icon: "paid" },
  ],
  slides: [
    {
      title: "Vision and mission",
      cards: [
        { title: "You own Birdiebook.", text: "Honey Badger sets it up and supports you", strong: true },
        { title: "Where shots go", text: "A handicap for each part of the game" },
        { title: "Play alone", text: "A matchplay ladder to climb" },
        { title: "1 owner only", text: "Once it is sold, it is gone" },
      ],
      more: "Most golfers only get one handicap number, so they do not know what to practise and end up guessing. Birdiebook shows exactly where the shots are lost, with a separate handicap for driving, approach, short game, sand and putting, plus a solo matchplay ladder. You are the only owner. Golfers pay R50 a year to use it. Honey Badger sets the app up and supports you.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Every week", text: "Club golfers who play regularly" },
        { title: "Want to improve", text: "Mid and high handicaps, without a coach" },
        { title: "Play alone", text: "A matchplay game when there is no partner" },
        { title: "Learning", text: "Juniors and students" },
        { title: "Weekends", text: "Social golfers" },
        { title: "Recommend it", text: "Golf clubs and coaches" },
      ],
      more: "Golfers see where their shots go and what to practise, without paying for a coach. They also get a matchplay game when they play alone. It costs less than a sleeve of golf balls a year.",
    },
    {
      title: "How you make money",
      intro: "There is one way to earn. The amounts are before the app store share.",
      cards: [
        { title: "R50 a year", text: "Each golfer pays in the app" },
        { title: "It renews", text: "The yearly fee continues on its own" },
        { title: "It comes to you", text: "This is the only way you earn" },
      ],
      more: "Golfers pay R50 a year in the app, and it renews automatically. That money comes to you. There is no other way to earn on this page. The amounts are before the app store share.",
    },
    {
      title: "The app is free",
      badge: "You pay the store fees",
      cards: [
        { title: "Live on both phones", text: "Android and iPhone, put there by Honey Badger" },
        { title: "Store listings", text: "The icon, pictures and words" },
        { title: "The R50 fee", text: "Set up as a yearly subscription" },
        { title: "Training", text: "How to run Birdiebook" },
        { title: "App upgrades", text: "New versions as they are ready" },
        { title: "Technical help", text: "Honey Badger stays with you" },
      ],
      more: "The app is free to you. You pay only the store fees: Google $25 once, and Apple $99 a year. Included: the app live on Android and iPhone, the store listings, the R50 yearly subscription set up, training to run it, app upgrades, and technical help from Honey Badger.",
    },
    {
      title: "Running cost",
      cards: [
        { title: "A retainer", text: "You pay Honey Badger, as you agree" },
        { title: "Apple $99 a year", text: "The yearly store fee" },
      ],
      more: "Your running cost is a retainer to Honey Badger, plus Apple’s $99 a year. The retainer follows the agreement you make with Honey Badger. There is no other fixed bill.",
    },
    {
      title: "Example earnings",
      money: {
        periodHeading: "Every year",
        lowLabel: "Low",
        highLabel: "High",
        lowSegments: [{ amount: lowYear, tone: "purple" }],
        highSegments: [{ amount: highYear, tone: "purple" }],
        lowTotal: lowYear,
        highTotal: highYear,
        totalSuffix: "a year",
        foot: "Before the app store share and the retainer.",
        more: `The low example is ${birdiebookExample.lowGolfers.toLocaleString("en-ZA")} golfers at ${formatRand(birdiebookExample.fee)} a year, ${formatRand(lowYear)} a year. The high example is ${birdiebookExample.highGolfers.toLocaleString("en-ZA")} golfers at ${formatRand(birdiebookExample.fee)} a year, ${formatRand(highYear)} a year. These amounts are before the app store share and the Honey Badger retainer. This is an example only, not a promise of income.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Promote it", text: "At golf clubs and in golf groups" },
        { title: "Post updates", text: "Golf tips and news about the app" },
        { title: "Answer questions", text: "From golfers who use it" },
        { title: "Watch reviews", text: "Pass ideas to Honey Badger" },
        { title: "Check the stores", text: "Downloads and renewals" },
      ],
      more: "How full the day is depends on you. You promote Birdiebook at clubs and in golf groups, post tips and updates, answer questions, watch reviews and pass ideas to Honey Badger, and check downloads and renewals in the stores.",
    },
    {
      title: "Am I the right fit",
      cards: [
        { title: "You love golf", text: "You know golfers" },
        { title: "Fine with a phone", text: "Apps and social media" },
        { title: "Keeps promoting", text: "You do not give up" },
        { title: "Keeps track", text: "Downloads, renewals and questions" },
        { title: "Thinks big", text: "You want Birdiebook to grow" },
      ],
      more: "You do well if you love golf and know golfers, you are comfortable with phones and social media, you keep promoting, you stay organised, and you want to grow.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "The app", text: "Built and kept up to date" },
        { title: "Store listings", text: "Honey Badger handles them" },
        { title: "The R50 fee", text: "Set up in the stores" },
        { title: "Training", text: "How to run Birdiebook" },
        { title: "Help and fixes", text: "When something needs attention" },
        { title: "Upgrades", text: "New features as they are ready" },
      ],
      more: "Honey Badger builds the app and keeps it up to date, handles the store listings, sets up the R50 subscription, trains you to run it, gives technical help and fixes, and ships upgrades and new features.",
    },
    {
      title: "1 owner only",
      badge: "1 owner only",
      country: true,
      more: "One person owns and runs Birdiebook. Once it is sold, it is gone. Nobody else gets this business.",
    },
    {
      title: "Honest risks",
      cards: [
        { title: "Golfers first", text: "Income depends on how many golfers pay" },
        {
          title: "You are the only Birdiebook owner",
          text: "Honey Badger is behind you",
          good: true,
        },
      ],
      more: "If golfers do not pay, there is less to earn. The good part: you are the only Birdiebook owner, with Honey Badger behind you.",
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
