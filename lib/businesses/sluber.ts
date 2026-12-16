import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const sluberExample = {
  downloadFee: 29,
  providerFee: 99,
  low: { providers: 50, downloads: 500 },
  high: { providers: 1000, downloads: 20000 },
};

const lowMonthly = sluberExample.low.providers * sluberExample.providerFee;
const highMonthly = sluberExample.high.providers * sluberExample.providerFee;
const lowOnce = sluberExample.low.downloads * sluberExample.downloadFee;
const highOnce = sluberExample.high.downloads * sluberExample.downloadFee;

export const sluberFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How easy is it for you to talk to business owners you do not know?",
    options: [
      { text: "Easy, I enjoy it", points: 2 },
      { text: "Okay once I get going", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "A plumber asks why they should pay R99 a month. What do you say?",
    options: [
      { text: "Show how nearby people find them the moment they need help, so they get jobs without adverts", points: 2 },
      { text: "Say everyone is joining", points: 1 },
      { text: "Give it to them free so they join", points: 0 },
    ],
  },
  {
    prompt: "How comfortable are you with phones, apps and a simple control panel?",
    options: [
      { text: "Very, I use them every day", points: 2 },
      { text: "Okay, I would learn", points: 1 },
      { text: "Not at all", points: 0 },
    ],
  },
  {
    prompt: "Users complain about a provider who keeps arriving late. What do you do?",
    options: [
      { text: "Check the reviews, warn the provider, and remove them if it carries on", points: 2 },
      { text: "Send them a message and hope it stops", points: 1 },
      { text: "Leave it, they pay their subscription", points: 0 },
    ],
  },
  {
    prompt: "How would you get people in your area to download Sluber?",
    options: [
      { text: "A plan: social posts, local groups, flyers and asking providers to share it", points: 2 },
      { text: "Post about it now and then", points: 1 },
      { text: "Wait for people to find it", points: 0 },
    ],
  },
  {
    prompt: "After the first month only 20 providers have joined. What do you do?",
    options: [
      { text: "Keep promoting, follow up and sign up more each week", points: 2 },
      { text: "Slow down and wait a bit", points: 1 },
      { text: "Give up", points: 0 },
    ],
  },
  {
    prompt: "How do you keep track of sign-ups, payments and questions?",
    options: [
      { text: "I check the numbers and a list every day", points: 2 },
      { text: "I mostly remember", points: 1 },
      { text: "I often forget", points: 0 },
    ],
  },
  {
    prompt: "A new provider wants to join. Do you check them first?",
    options: [
      { text: "Yes, I check their details before they go live", points: 2 },
      { text: "Only if something looks wrong", points: 1 },
      { text: "No, anyone can join", points: 0 },
    ],
  },
  {
    prompt: "How many hours a week can you give Sluber?",
    options: [
      { text: "More than 20", points: 2 },
      { text: "10 to 20", points: 1 },
      { text: "Less than 10", points: 0 },
    ],
  },
  {
    prompt: "Why do you want to own Sluber?",
    options: [
      { text: "To build a real local business that helps people find help fast, and grow it with Honey Badger", points: 2 },
      { text: "I want extra money on the side", points: 1 },
      { text: "To get rich quick without work", points: 0 },
    ],
  },
];

export const sluberBusiness: BusinessPageData = {
  kicker: "1 owner only",
  title: "Sluber",
  lede: "Works like Uber, but for services. You own it and you run it.",
  stepsLabel: "Three steps",
  testPath: "/business/sluber/test",
  interestPath: "/business/sluber/interest",
  hero: {
    src: "/shop/11-sluber.jpg",
    alt: "A phone showing the name Sluber, with tiles for a repair, a dog walk and road help.",
  },
  steps: [
    { label: "Pick the service you need", icon: "search" },
    { label: "Nearby providers, closest first", main: true, icon: "lead" },
    { label: "Choose the first one who responds", icon: "paid" },
  ],
  slides: [
    {
      title: "Vision and mission",
      cards: [
        {
          title: "You own Sluber.",
          text: "Honey Badger sets it up and supports you",
          strong: true,
        },
        {
          title: "Vision",
          text: "People find help nearby the moment they need it",
        },
        {
          title: "Mission",
          text: "You run the app. Providers get jobs without paying for adverts",
        },
        {
          title: "1 owner only",
          text: "Once it is sold, it is gone",
        },
      ],
      more: "People phone around, wait for call-backs, and do not know who is close or free. Sluber works like Uber, but for services. A person picks the service they need. The request goes to providers who have joined, nearby first and then further out. The person chooses the first provider who responds, and they get connected. You are the only owner. Honey Badger sets Sluber up and supports you.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Any service", text: "From hospitals and emergency road help to dog walkers" },
        { title: "People who download", text: "They pick a service when they need help" },
        { title: "Providers who register", text: "They get the request, closest first" },
        { title: "The first reply", text: "The person chooses the first provider who responds" },
      ],
      more: "Two sides join. People download the app. Service providers register on it. It can be any service imaginable, from hospitals and emergency road assistance to someone walking dogs. People nearby find a provider the moment they need help, closest first, so providers get more jobs without paying for adverts.",
    },
    {
      title: "How you make money",
      intro: "There are two ways to earn. You earn from the first download or the first provider who signs up.",
      cards: [
        { title: "R29 once-off", text: "A download fee from each person who gets the app" },
        { title: "R99 a month", text: "A subscription from each registered provider" },
      ],
      more: "Users pay R29 once when they download Sluber. Registered service providers pay R99 a month. There are no other ways to earn on this page. You earn from the first download or the first provider sign-up.",
    },
    {
      title: "Free to start",
      badge: "No big once-off price",
      cards: [
        { title: "The app is live", text: "On Android and iPhone" },
        { title: "Your control panel", text: "Where you see the numbers" },
        { title: "Provider sign-up", text: "And the checks before they go live" },
        { title: "Payments", text: "Set up for downloads and subscriptions" },
        { title: "Training", text: "How to run Sluber" },
        { title: "Ongoing support", text: "Honey Badger stays with you" },
      ],
      more: "There is no big once-off price. You pay Honey Badger a retainer that grows as the business grows. Included: the Sluber app live on Android and iPhone, your control panel, provider sign-up and checks, payments set up for downloads and subscriptions, training to run it, and ongoing support.",
    },
    {
      title: "Monthly costs",
      cards: [
        { title: "Hosting", text: "The cost of keeping the app online" },
        { title: "App store costs", text: "The stores’ share of what people pay" },
        { title: "A growing retainer", text: "What you pay Honey Badger as Sluber grows" },
      ],
      more: "Your monthly cost is hosting and the app store costs, plus the Honey Badger retainer. The retainer grows as the business grows. There is no other fixed bill.",
    },
    {
      title: "Example earnings",
      money: {
        lowLabel: "Low",
        highLabel: "High",
        lowSegments: [{ amount: lowMonthly, tone: "purple" }],
        highSegments: [{ amount: highMonthly, tone: "purple" }],
        lowTotal: lowMonthly,
        highTotal: highMonthly,
        totalSuffix: "a month",
        onceOff: {
          heading: "Once-off downloads",
          lowLabel: "Low",
          highLabel: "High",
          low: lowOnce,
          high: highOnce,
        },
        foot: "Before costs.",
        more: `The low example is ${sluberExample.low.providers} providers at ${formatRand(sluberExample.providerFee)} a month, ${formatRand(lowMonthly)} a month, plus ${sluberExample.low.downloads} downloads at ${formatRand(sluberExample.downloadFee)}, ${formatRand(lowOnce)} once-off. The high example is ${sluberExample.high.providers.toLocaleString("en-ZA")} providers at ${formatRand(sluberExample.providerFee)} a month, ${formatRand(highMonthly)} a month, plus ${sluberExample.high.downloads.toLocaleString("en-ZA")} downloads at ${formatRand(sluberExample.downloadFee)}, ${formatRand(highOnce)} once-off. These amounts are before the app store share, hosting and the Honey Badger retainer. This is an example only, not a promise of income.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Sign up providers", text: "And check them before they go live" },
        { title: "Promote the app", text: "So people download it" },
        { title: "Answer questions", text: "From users and from providers" },
        { title: "Watch the reviews", text: "Remove a provider who keeps letting people down" },
        { title: "Check the numbers", text: "In your control panel" },
        { title: "Add services", text: "New types of work, and new areas" },
      ],
      more: "How full the day is depends on you. You sign up and check new providers, promote Sluber so people download it, answer questions, watch reviews, check the numbers, and add new service types and areas.",
    },
    {
      title: "Am I the right fit",
      cards: [
        { title: "Easy with owners", text: "You like talking to business owners" },
        { title: "Fine with phones", text: "Apps and a simple control panel" },
        { title: "Keeps track", text: "Sign-ups, payments and questions" },
        { title: "Fair but firm", text: "Bad service does not stay" },
        { title: "Keeps promoting", text: "You do not give up" },
        { title: "Thinks big", text: "You want Sluber to grow" },
      ],
      more: "You do well if talking to business owners is easy, you are comfortable with phones and apps, you stay organised, you are fair but firm about bad service, you keep promoting, and you want to grow.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "The app", text: "Built and kept up to date" },
        { title: "App store listings", text: "Honey Badger handles them" },
        { title: "Your control panel", text: "Where you run the numbers" },
        { title: "Payments", text: "Set up for downloads and subscriptions" },
        { title: "Training", text: "How to run Sluber" },
        { title: "Support and fixes", text: "When something needs attention" },
      ],
      more: "Honey Badger builds the app and keeps it up to date, handles the app store listings, gives you the control panel, sets up the payments, trains you to run it, and supports you when something needs a fix.",
    },
    {
      title: "1 owner only",
      badge: "1 owner only",
      country: true,
      more: "One person owns and runs Sluber. Once it is sold, it is gone. Nobody else gets this business.",
    },
    {
      title: "Honest risks",
      cards: [
        { title: "Providers first", text: "Income depends on how many providers join" },
        { title: "People must hear about it", text: "They have to know Sluber exists before they download it" },
        {
          title: "You are the only Sluber owner",
          text: "Honey Badger is behind you",
          good: true,
        },
      ],
      more: "If providers do not join, there is less to earn. People also have to hear about the app before they download it. The good part: you are the only Sluber owner, with Honey Badger behind you.",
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
