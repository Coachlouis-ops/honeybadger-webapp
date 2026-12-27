import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const townExample = {
  low: {
    listings: 20,
    listingEach: 250,
    featured: 3,
    featuredEach: 300,
    banners: 1,
    bannerEach: 500,
    posts: 4,
    postEach: 100,
    setupEach: 300,
  },
  high: {
    listings: 150,
    listingEach: 350,
    featured: 20,
    featuredEach: 500,
    banners: 6,
    bannerEach: 1500,
    posts: 30,
    postEach: 150,
    setupEach: 500,
  },
};

function side(input: typeof townExample.low) {
  const listings = input.listings * input.listingEach;
  const featured = input.featured * input.featuredEach;
  const banners = input.banners * input.bannerEach;
  const posts = input.posts * input.postEach;
  const setup = input.listings * input.setupEach;
  return {
    listings,
    featured,
    banners,
    posts,
    monthly: listings + featured + banners + posts,
    setup,
  };
}

const low = side(townExample.low);
const high = side(townExample.high);

export const townFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How well do you know your town and its businesses?",
    options: [
      { text: "Very well, I know lots of owners", points: 2 },
      { text: "Fairly well", points: 1 },
      { text: "Not well, I am new here", points: 0 },
    ],
  },
  {
    prompt:
      "How do you feel about walking into a local business or phoning an owner you have never met?",
    options: [
      { text: "I enjoy it. I like talking to new people", points: 2 },
      { text: "I can do it if I have a script", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "A business with bad reviews wants to pay for a featured spot. What do you do?",
    options: [
      { text: "Check the reviews and keep the directory honest", points: 2 },
      { text: "Take the money this once", points: 1 },
      { text: "Take the money, it is not my problem", points: 0 },
    ],
  },
  {
    prompt: "A business owner says not now. What do you do?",
    options: [
      { text: "Follow up in a few weeks", points: 2 },
      { text: "Try once more, then stop", points: 1 },
      { text: "Move on and never contact them again", points: 0 },
    ],
  },
  {
    prompt: "How would you get residents to start using the directory?",
    options: [
      { text: "Post in local groups, hand out flyers and tell people", points: 2 },
      { text: "Post once on Facebook", points: 1 },
      { text: "Wait for them to find it", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about asking a business for a set-up fee and a monthly fee?",
    options: [
      { text: "Comfortable. It is fair for what they get", points: 2 },
      { text: "A bit nervous, but I can do it", points: 1 },
      { text: "I would rather not ask for money", points: 0 },
    ],
  },
  {
    prompt: "How do you keep track of follow-ups and renewals?",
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
    prompt: "Your first month brings only a few businesses. What do you do?",
    options: [
      { text: "Keep going. That is normal", points: 2 },
      { text: "Feel worried, but carry on", points: 1 },
      { text: "Give up", points: 0 },
    ],
  },
  {
    prompt: "Why do you want this business?",
    options: [
      { text: "To build my own income and help my town", points: 2 },
      { text: "For extra money on the side", points: 1 },
      { text: "I am not sure yet", points: 0 },
    ],
  },
];

export const townBusiness: BusinessPageData = {
  kicker: "Your town is yours alone",
  title: "Town business directory",
  lede: "You run the directory for your own town. Local businesses pay to be listed. Residents use it free.",
  stepsLabel: "Three steps",
  testPath: "/business/town-business-directory/test",
  interestPath: "/business/town-business-directory/interest",
  hero: {
    src: "/shop/06-town-business-directory-600.webp",
    alt: "A laptop and a phone on a cafe table, showing a town directory with tiles for shops, food, services and more.",
    frame: "shop",
  },
  steps: [
    { label: "Search what you need", icon: "search" },
    { label: "Pick a trusted business", hint: "Reviews, hours and a map", main: true, icon: "lead" },
    { label: "Contact them with one tap", icon: "chat" },
  ],
  slides: [
    {
      title: "Vision and mission",
      cards: [
        {
          title: "You run it. Honey Badger sets it up.",
          text: "Your town is yours alone",
          strong: true,
        },
        {
          title: "Vision",
          text: "Residents find a trusted local business in one search",
        },
        {
          title: "Mission",
          text: "You run the directory for your town. Local businesses pay to be found",
        },
        {
          title: "Free to search",
          text: "Residents and visitors do not pay",
        },
      ],
      more: "People struggle to find a good local business. They scroll social groups and ask neighbours, while good small businesses stay hidden behind big chains and online ads. This is a phone app and a website that lists the trusted local businesses in one town or area: shops, food, plumbers, electricians and more. Residents and visitors search by what they need, see reviews, opening hours and a map, and contact the business with one tap. It is free for them. You run it for your town. Local businesses pay to be listed, featured or to advertise.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Any local business", text: "If they want to be found in their town" },
        { title: "Residents", text: "They search free" },
        { title: "Visitors", text: "They search free too" },
        { title: "A featured spot", text: "Puts a business at the top of a search" },
      ],
      more: "Local people looking for exactly what a business sells find them first, not a big chain. One listing shows hours, photos, reviews, a map, and a one-tap call or WhatsApp button. It costs less than big online ads, and it only reaches people in their own town. A featured spot puts them at the top when someone searches for what they do.",
    },
    {
      title: "How you make money",
      intro: "The local businesses pay you. Residents do not pay. You set the prices.",
      cards: [
        { title: "Monthly listing", text: "A fee to stay on the directory" },
        { title: "Featured spot", text: "At the top of a category" },
        { title: "Banner adverts", text: "Shown in the app" },
        { title: "Specials and events", text: "A paid post" },
        { title: "Set-up fee", text: "Once, for each new listing" },
      ],
      more: "You visit and phone the businesses in your town and sign them up. You sell the featured spots, the banners and the specials posts. Honey Badger sets up the directory and loads each listing. You earn when the first business signs up and pays its set-up fee.",
    },
    {
      title: "Free to start",
      badge: "Free to start",
      cards: [
        { title: "Ready for your town", text: "The app and the website are set up" },
        { title: "Your town’s look", text: "The directory carries your town’s name" },
        { title: "Training", text: "How to sell the listings" },
        { title: "Sales sheets", text: "And a short demo video" },
        { title: "A launch pack", text: "Posts to get residents using it" },
      ],
      more: "You do not pay to start. You get the directory app and website set up for your town, your town’s name and look on it, training on how to sell it, sales sheets with a short demo video, and a launch post pack so residents start using it. There is no start-up cost and no monthly fee contract.",
    },
    {
      title: "Monthly costs",
      cards: [
        { title: "No fixed bill", text: "Nothing is set in advance" },
        { title: "We talk", text: "Honey Badger’s share and your running costs" },
        { title: "We agree together", text: "It depends how hard you run it" },
      ],
      more: "There is no fixed monthly bill. What Honey Badger keeps, and what it costs you to run the directory, is agreed in a conversation. It depends on how intensely you run it.",
    },
    {
      title: "Example earnings",
      money: {
        lowLabel: "Low",
        highLabel: "High",
        lowSegments: [
          { amount: low.posts, tone: "pink" },
          { amount: low.banners, tone: "cyan" },
          { amount: low.featured, tone: "orange" },
          { amount: low.listings, tone: "purple" },
        ],
        highSegments: [
          { amount: high.posts, tone: "pink" },
          { amount: high.banners, tone: "cyan" },
          { amount: high.featured, tone: "orange" },
          { amount: high.listings, tone: "purple" },
        ],
        lowTotal: low.monthly,
        highTotal: high.monthly,
        totalSuffix: "a month",
        onceOff: {
          heading: "Once-off set-up",
          lowLabel: "Low",
          highLabel: "High",
          low: low.setup,
          high: high.setup,
        },
        foot: "Before costs.",
        more: `The low example is ${townExample.low.listings} listings at ${formatRand(townExample.low.listingEach)} (${formatRand(low.listings)}) plus ${townExample.low.featured} featured spots at ${formatRand(townExample.low.featuredEach)} (${formatRand(low.featured)}) plus ${townExample.low.banners} banner at ${formatRand(townExample.low.bannerEach)} (${formatRand(low.banners)}) plus ${townExample.low.posts} specials posts at ${formatRand(townExample.low.postEach)} (${formatRand(low.posts)}), about ${formatRand(low.monthly)} a month. Set-up is ${townExample.low.listings} times ${formatRand(townExample.low.setupEach)}, ${formatRand(low.setup)} once-off. The high example is ${townExample.high.listings} listings at ${formatRand(townExample.high.listingEach)} (${formatRand(high.listings)}) plus ${townExample.high.featured} featured spots at ${formatRand(townExample.high.featuredEach)} (${formatRand(high.featured)}) plus ${townExample.high.banners} banners at ${formatRand(townExample.high.bannerEach)} (${formatRand(high.banners)}) plus ${townExample.high.posts} specials posts at ${formatRand(townExample.high.postEach)} (${formatRand(high.posts)}), about ${formatRand(high.monthly)} a month. Set-up is ${townExample.high.listings} times ${formatRand(townExample.high.setupEach)}, ${formatRand(high.setup)} once-off. These amounts are before costs. This is an example only, not a promise of income.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Sign businesses", text: "Visit them and phone them" },
        { title: "Sell the extras", text: "Featured spots, banners and specials posts" },
        { title: "Keep it honest", text: "Approve listings and keep them up to date" },
        { title: "Get residents using it", text: "Posts, flyers and local groups" },
        { title: "Keep in touch", text: "So businesses renew" },
        { title: "Check your own numbers", text: "Sales and income" },
      ],
      more: "How full the day is depends on you. You sign the businesses, you sell the extras, and you keep the listings honest. Honey Badger sets up the directory and loads each listing. The system handles the payments, renewals and reminders.",
    },
    {
      title: "Am I the right fit",
      cards: [
        { title: "Knows the town", text: "The people and the businesses" },
        { title: "Likes selling", text: "Happy talking to local owners" },
        { title: "Keeps it honest", text: "Fair about who gets listed" },
        { title: "Keeps going", text: "A no is not the end" },
        { title: "Stays organised", text: "Follow-ups and renewals happen on time" },
        { title: "Asks for a fair fee", text: "Comfortable talking about price" },
      ],
      more: "You do well if you know your town and its people, you enjoy selling to local business owners, you are fair about which businesses get listed, and you follow up when you said you would.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "Set-up", text: "Honey Badger sets up and hosts the app and the website" },
        { title: "Listings", text: "Honey Badger loads each new business" },
        { title: "Payments and renewals", text: "The system handles them, and the reminders" },
        { title: "Training for you", text: "How to run it, and support after" },
        { title: "Updates", text: "The system stays current" },
      ],
      more: "You sell the listings, the featured spots, the banners and the specials posts. You keep the directory honest. You do not do the technical work. Honey Badger sets up the directory and loads each listing. The system handles payments, renewals and reminders with smart automation.",
    },
    {
      title: "Your town is yours alone",
      badge: "Your town is yours alone",
      country: true,
      more: "One owner for each town or area. Nobody else runs this directory in your town.",
    },
    {
      title: "Honest risks",
      cards: [
        { title: "Businesses first", text: "Income depends on how many businesses you sign" },
        {
          title: "Your town is yours alone",
          text: "Honey Badger sets up the directory and loads each listing, and the system handles payments and renewals",
          good: true,
        },
      ],
      more: "If businesses do not sign, there is less to earn. The good part: your town is yours alone, and you do not do the technical work. Honey Badger sets up the directory and loads each listing, and the system handles payments and renewals.",
    },
    {
      title: "What happens next",
      cards: [
        { title: "Confirmation email", text: "We got it" },
        { title: "Within 2 working days", text: "Honey Badger contacts you" },
        { title: "A call or a meeting", text: "We talk it through, including which town you want" },
      ],
      more: "After you leave your details, you get a confirmation email. Honey Badger contacts you within 2 working days for a call or a meeting.",
    },
  ],
};
