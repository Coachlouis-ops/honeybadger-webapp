import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const socialExample = {
  low: {
    businesses: 5,
    monthlyEach: 900,
    adBuyers: 2,
    adEach: 700,
    extraPages: 2,
    extraEach: 250,
    setupEach: 2000,
    training: 3,
    trainingEach: 1000,
  },
  high: {
    businesses: 40,
    monthlyEach: 1200,
    adBuyers: 15,
    adEach: 1000,
    extraPages: 10,
    extraEach: 400,
    setupEach: 3000,
    training: 20,
    trainingEach: 1500,
  },
};

function side(input: typeof socialExample.low) {
  const fees = input.businesses * input.monthlyEach;
  const ads = input.adBuyers * input.adEach;
  const pages = input.extraPages * input.extraEach;
  const setup = input.businesses * input.setupEach;
  const training = input.training * input.trainingEach;
  return {
    fees,
    ads,
    pages,
    monthly: fees + ads + pages,
    setup,
    training,
    once: setup + training,
  };
}

const low = side(socialExample.low);
const high = side(socialExample.high);

export const socialFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How do you feel about social media?",
    options: [
      { text: "I enjoy it and know what a good post looks like", points: 2 },
      { text: "I use it, but I am still learning", points: 1 },
      { text: "I do not really use it", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about talking to a local business owner you have never met?",
    options: [
      { text: "I enjoy it. I like talking to new people", points: 2 },
      { text: "I can do it if I have a script", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "A post is ready to go out, but it has a spelling mistake. What do you do?",
    options: [
      { text: "Fix it before it goes out", points: 2 },
      { text: "Let it go. It is only one word", points: 1 },
      { text: "I would not notice", points: 0 },
    ],
  },
  {
    prompt: "A business owner asks how to answer an enquiry in the system. What do you do?",
    options: [
      { text: "Show them step by step using the how-to guide", points: 2 },
      { text: "Send them the guide", points: 1 },
      { text: "Tell them to figure it out", points: 0 },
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
      { text: "To build my own income and help local businesses get seen and win customers", points: 2 },
      { text: "For extra money on the side", points: 1 },
      { text: "I am not sure yet", points: 0 },
    ],
  },
];

export const socialBusiness: BusinessPageData = {
  kicker: "You sell it. Honey Badger sets it up",
  title: "Social posting and lead system",
  lede: "You sell a system that posts and follows up every enquiry. Posts and leads only. Honey Badger sets each one up.",
  stepsLabel: "Three steps",
  testPath: "/business/social-posting-and-lead-system/test",
  interestPath: "/business/social-posting-and-lead-system/interest",
  hero: {
    src: "/shop/09-social-posting-600.webp",
    alt: "A laptop showing a posting calendar, next to a phone with a checklist for social pages.",
    frame: "shop",
  },
  steps: [
    { label: "Posts go out for you", icon: "chat" },
    { label: "Every enquiry gets a reply", hint: "Even after hours", main: true, icon: "lead" },
    { label: "Leads followed up until they buy", icon: "paid" },
  ],
  slides: [
    {
      title: "Vision and mission",
      cards: [
        {
          title: "You sell. Honey Badger sets it up.",
          text: "The system posts and follows up leads",
          strong: true,
        },
        {
          title: "Vision",
          text: "Pages stay busy, and every enquiry gets a reply",
        },
        {
          title: "Mission",
          text: "You sell this system. Honey Badger sets each business up",
        },
        {
          title: "Posts and leads only",
          text: "No bookkeeping",
        },
      ],
      more: "Owners are too busy to post, so their pages go quiet for weeks. Questions in comments and messages get a late reply, or no reply, and the customer goes elsewhere. A social media person costs too much. This system, driven by smart automation, posts on a business’s social pages and answers and follows up every enquiry, on a computer or a phone. It is posts and leads only. There is no bookkeeping. You sell it. Honey Badger sets each business up and supports them.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Shops, restaurants, salons", text: "Local places that need regular posts" },
        { title: "Trades", text: "Builders, plumbers, electricians and more" },
        { title: "Small practices", text: "Doctors, dentists, lawyers" },
        { title: "Estate agents and car dealers", text: "They live on new enquiries" },
        { title: "Gyms and coaches", text: "And other wellness businesses" },
        { title: "Guest houses and venues", text: "Weddings and events included" },
      ],
      more: "Their pages stay busy with regular posts, and they do not have to do the posting. Every comment and message gets a quick reply, even after hours. Leads are followed up until they buy. They can see which posts bring enquiries. It costs far less than a social media person. They look professional online, so new customers trust them.",
    },
    {
      title: "How you make money",
      intro: "The businesses you sign pay you. You set the prices.",
      cards: [
        { title: "Set-up fee", text: "Once, for each business" },
        { title: "Monthly fee", text: "Per business, while they use it" },
        { title: "Paid ads", text: "A fee for setting them up and running them" },
        { title: "More pages", text: "An extra monthly fee for more social pages" },
        { title: "Staff training", text: "A fee to train their people" },
      ],
      more: "You sell the system. Honey Badger sets it up and connects the social pages. The system writes and plans the posts with smart automation. You earn when the first business pays its set-up fee.",
    },
    {
      title: "Free to start",
      badge: "Free to start",
      cards: [
        { title: "A demo system", text: "Show the posts and replies on a phone" },
        { title: "Sales sheets", text: "And a short demo video" },
        { title: "Sales training", text: "How to sell it" },
        { title: "A how-to guide", text: "You use it to train each business’s staff" },
        { title: "A price guide", text: "Set-up, monthly, ads and add-on fees" },
      ],
      more: "You do not pay to start. You get a demo system to show businesses, sales sheets with a short demo video, sales training, a how-to guide so you can train each business’s staff, and a price guide for the set-up fee, the monthly fee, the ads and the add-ons. There is no start-up cost and no monthly fee contract.",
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
          { amount: low.pages, tone: "cyan" },
          { amount: low.ads, tone: "orange" },
          { amount: low.fees, tone: "purple" },
        ],
        highSegments: [
          { amount: high.pages, tone: "cyan" },
          { amount: high.ads, tone: "orange" },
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
            { amount: low.setup, tone: "orange" },
          ],
          highSegments: [
            { amount: high.training, tone: "pink" },
            { amount: high.setup, tone: "orange" },
          ],
        },
        foot: "Before costs.",
        more: `The low example is ${socialExample.low.businesses} businesses at ${formatRand(socialExample.low.monthlyEach)} a month (${formatRand(low.fees)}) plus running ads for ${socialExample.low.adBuyers} at ${formatRand(socialExample.low.adEach)} (${formatRand(low.ads)}) plus extra pages for ${socialExample.low.extraPages} at ${formatRand(socialExample.low.extraEach)} (${formatRand(low.pages)}), about ${formatRand(low.monthly)} a month. Set-up is ${socialExample.low.businesses} times ${formatRand(socialExample.low.setupEach)} (${formatRand(low.setup)}) plus training ${socialExample.low.training} times ${formatRand(socialExample.low.trainingEach)} (${formatRand(low.training)}), ${formatRand(low.once)} once-off. The high example is ${socialExample.high.businesses} businesses at ${formatRand(socialExample.high.monthlyEach)} a month (${formatRand(high.fees)}) plus running ads for ${socialExample.high.adBuyers} at ${formatRand(socialExample.high.adEach)} (${formatRand(high.ads)}) plus extra pages for ${socialExample.high.extraPages} at ${formatRand(socialExample.high.extraEach)} (${formatRand(high.pages)}), about ${formatRand(high.monthly)} a month. Set-up is ${socialExample.high.businesses} times ${formatRand(socialExample.high.setupEach)} (${formatRand(high.setup)}) plus training ${socialExample.high.training} times ${formatRand(socialExample.high.trainingEach)} (${formatRand(high.training)}), ${formatRand(high.once)} once-off. These amounts are before costs. This is an example only, not a promise of income.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Show the demo", text: "To local businesses" },
        { title: "Train their staff", text: "Using the how-to guide" },
        { title: "Check the posts", text: "Before they go out" },
        { title: "Set up the ads", text: "Then check they are working" },
        { title: "Keep in touch", text: "So they keep paying each month" },
        { title: "Check your own numbers", text: "Sales and sign-ups" },
      ],
      more: "How full the day is depends on you. You show the demo, you train each business’s staff with the how-to guide, you check posts before they go out, and you set up and check paid ads for businesses that want them. Honey Badger sets up the system and connects the social pages.",
    },
    {
      title: "Am I the right fit",
      cards: [
        { title: "Likes social media", text: "You know what a good post looks like" },
        { title: "Likes talking", text: "Happy talking to business owners" },
        { title: "A good eye", text: "Spelling, and how things look" },
        { title: "Keeps going", text: "A no is not the end" },
        { title: "Stays organised", text: "Follow-ups and monthly payments happen on time" },
        { title: "Asks for a fair fee", text: "Comfortable talking about price" },
      ],
      more: "You do well if you enjoy social media and you know what a good post looks like, you enjoy talking to business owners, you notice spelling and how things look, and you follow up when you said you would.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "Set-up and hosting", text: "Each business’s own system" },
        { title: "Social pages connected", text: "Honey Badger connects them to the system" },
        { title: "Support for you", text: "Honey Badger trains you and helps after you start" },
        { title: "Updated and safe", text: "The system stays current" },
        { title: "Posts in their style", text: "The system writes and plans them" },
        { title: "Payments and renewals", text: "The system handles them" },
      ],
      more: "Honey Badger sets up and hosts each business’s system and connects its social pages. The system writes and plans the posts in that business’s style, with smart automation. Honey Badger trains and supports you, keeps the system updated and safe, and handles the payments and monthly renewals. You do not do the technical work. You check the posts before they go out.",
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
          text: "Honey Badger sets up each business’s system and connects its social pages, the system writes and plans posts in each business’s style, and Honey Badger keeps it updated and safe and handles the monthly payments and renewals",
          good: true,
        },
      ],
      more: "If businesses do not sign, there is less to earn. The good part: you do not do the technical work. Honey Badger sets up each business’s system and connects its social pages, the system writes and plans posts in each business’s style, and Honey Badger keeps it updated and safe and handles the monthly payments and renewals.",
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
