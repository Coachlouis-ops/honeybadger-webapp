import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const schoolExample = {
  low: {
    schools: 2,
    appEach: 1500,
    listings: 10,
    listingEach: 200,
    banners: 2,
    bannerEach: 400,
    posts: 4,
    postEach: 150,
    setupEach: 5000,
  },
  high: {
    schools: 12,
    appEach: 2500,
    listings: 80,
    listingEach: 300,
    banners: 15,
    bannerEach: 800,
    posts: 30,
    postEach: 200,
    setupEach: 8000,
  },
};

function side(input: typeof schoolExample.low) {
  const apps = input.schools * input.appEach;
  const listings = input.listings * input.listingEach;
  const banners = input.banners * input.bannerEach;
  const posts = input.posts * input.postEach;
  return {
    apps,
    listings,
    banners,
    posts,
    monthly: apps + listings + banners + posts,
    setup: input.schools * input.setupEach,
  };
}

const low = side(schoolExample.low);
const high = side(schoolExample.high);

export const schoolFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How well do you know the schools, clubs or churches in your area?",
    options: [
      { text: "Very well, I know the people who run them", points: 2 },
      { text: "I know a few", points: 1 },
      { text: "Not at all", points: 0 },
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
    prompt: "A business wants to place an advert that does not suit children. What do you do?",
    options: [
      { text: "Say no and keep the app family-friendly", points: 2 },
      { text: "Ask the school first", points: 1 },
      { text: "Take the money. It is just an advert", points: 0 },
    ],
  },
  {
    prompt: "A new school has just signed. How would you get parents to download the app?",
    options: [
      { text: "Use the launch pack: notices, posts and a word at school events", points: 2 },
      { text: "Send one message to parents", points: 1 },
      { text: "Wait for them to find it", points: 0 },
    ],
  },
  {
    prompt: "A school or business says not now. What do you do?",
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
    prompt: "Another owner is also selling to schools near you. How do you feel?",
    options: [
      { text: "Fine. I will give better service", points: 2 },
      { text: "A bit worried, but I will carry on", points: 1 },
      { text: "I would give up", points: 0 },
    ],
  },
  {
    prompt: "Why do you want this business?",
    options: [
      { text: "To build my own income and help local schools and clubs", points: 2 },
      { text: "For extra money on the side", points: 1 },
      { text: "I am not sure yet", points: 0 },
    ],
  },
];

export const schoolBusiness: BusinessPageData = {
  kicker: "You sell it. Honey Badger sets it up",
  title: "School community app",
  lede: "You sell a branded app to schools and clubs. Honey Badger sets each one up. Parents and members use it free.",
  stepsLabel: "Three steps",
  testPath: "/business/school-community-app/test",
  interestPath: "/business/school-community-app/interest",
  hero: {
    src: "/shop/07-school-community-app-600.webp",
    alt: "A phone showing a school app with tiles for news, events, sport and the community, next to a stack of books.",
    frame: "shop",
  },
  steps: [
    { label: "Open your school’s app", icon: "box" },
    { label: "See news and fixtures", hint: "Results and events", main: true, icon: "chart" },
    { label: "Get alerts on your phone", icon: "chat" },
  ],
  slides: [
    {
      title: "Vision and mission",
      cards: [
        {
          title: "You sell. Honey Badger sets it up.",
          text: "Local businesses pay to be seen in the app",
          strong: true,
        },
        {
          title: "Vision",
          text: "Parents and members see news, fixtures and alerts in one place",
        },
        {
          title: "Mission",
          text: "You sell this app to schools and clubs. Honey Badger builds it",
        },
        {
          title: "Free to use",
          text: "Parents and members do not pay",
        },
      ],
      more: "Parents miss notices that get lost in group chats, paper letters and emails. The school has no one place to reach everyone. This is a branded phone app for one school or club: news and notices, sports fixtures and results, events and a calendar, a members’ club and a local business directory, in English and Afrikaans. It also suits sports clubs, churches and community groups. You sell it. Honey Badger sets each one up. Local businesses pay you to be seen in the app.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Primary and high schools", text: "News, fixtures and alerts for parents" },
        { title: "Private schools and colleges", text: "The same, in their own name" },
        { title: "Sports clubs", text: "Rugby, golf, cricket and more" },
        { title: "Churches and community groups", text: "Notices and events for members" },
        { title: "Local businesses", text: "They pay to be seen by parents and members" },
      ],
      more: "Schools and clubs pay because every notice, result and event reaches parents and members on their phones, and nothing is lost in group chats. They get their own app with their name, badge and colours. It saves staff time on letters, emails and the same questions again. Phone alerts mean urgent news, such as a match called off or an early pick-up, is seen right away. Local businesses pay because parents and members in their area see them every time they open the app. They are seen as backing the local school or club, which builds trust. It costs less than big online ads, and it reaches only local families.",
    },
    {
      title: "How you make money",
      intro: "Schools and clubs pay a set-up fee and a monthly app fee. Local businesses pay to be seen. You set the prices. Parents and members use the app free.",
      cards: [
        { title: "Set-up fee", text: "Once, for each school or club" },
        { title: "Monthly app fee", text: "Per school or club, while they use it" },
        { title: "Monthly listing", text: "A local business in the app’s directory" },
        { title: "Banner adverts", text: "Shown in the app" },
        { title: "Specials and sponsor posts", text: "Such as match sponsor of the week" },
      ],
      more: "You sell the app to schools and clubs. You also sign up local businesses for listings, banners and sponsor posts. Honey Badger sets up and hosts each app. You earn when the first school or club signs and pays its set-up fee.",
    },
    {
      title: "Free to start",
      badge: "Free to start",
      cards: [
        { title: "A demo school app", text: "Show it to schools and clubs" },
        { title: "Sales sheets", text: "And a short demo video" },
        { title: "A business pack", text: "Ready-made, to sell adverts to local businesses" },
        { title: "A launch pack", text: "To get parents and members to download the app" },
      ],
      more: "You do not pay to start. You get a demo school app to show schools and clubs, sales sheets with a short demo video, a ready-made business pack to sell adverts to local businesses, and a launch pack to get parents and members to download the app. There is no start-up cost and no monthly fee contract.",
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
          { amount: low.posts, tone: "pink" },
          { amount: low.banners, tone: "cyan" },
          { amount: low.listings, tone: "orange" },
          { amount: low.apps, tone: "purple" },
        ],
        highSegments: [
          { amount: high.posts, tone: "pink" },
          { amount: high.banners, tone: "cyan" },
          { amount: high.listings, tone: "orange" },
          { amount: high.apps, tone: "purple" },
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
        more: `The low example is ${schoolExample.low.schools} schools at ${formatRand(schoolExample.low.appEach)} a month (${formatRand(low.apps)}) plus ${schoolExample.low.listings} listings at ${formatRand(schoolExample.low.listingEach)} (${formatRand(low.listings)}) plus ${schoolExample.low.banners} banners at ${formatRand(schoolExample.low.bannerEach)} (${formatRand(low.banners)}) plus ${schoolExample.low.posts} sponsor posts at ${formatRand(schoolExample.low.postEach)} (${formatRand(low.posts)}), about ${formatRand(low.monthly)} a month. Set-up is ${schoolExample.low.schools} times ${formatRand(schoolExample.low.setupEach)}, ${formatRand(low.setup)} once-off. The high example is ${schoolExample.high.schools} schools and clubs at ${formatRand(schoolExample.high.appEach)} a month (${formatRand(high.apps)}) plus ${schoolExample.high.listings} listings at ${formatRand(schoolExample.high.listingEach)} (${formatRand(high.listings)}) plus ${schoolExample.high.banners} banners at ${formatRand(schoolExample.high.bannerEach)} (${formatRand(high.banners)}) plus ${schoolExample.high.posts} sponsor posts at ${formatRand(schoolExample.high.postEach)} (${formatRand(high.posts)}), about ${formatRand(high.monthly)} a month. Set-up is ${schoolExample.high.schools} times ${formatRand(schoolExample.high.setupEach)}, ${formatRand(high.setup)} once-off. These amounts are before costs. This is an example only, not a promise of income.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Help them launch", text: "Each new school or club, to parents and members" },
        { title: "Sign up businesses", text: "Listings, banners and sponsor posts" },
        { title: "Keep in touch", text: "So schools, clubs and businesses renew" },
        { title: "Keep it suitable", text: "Adverts and listings must suit a school" },
        { title: "Check your own numbers", text: "Sales and income" },
      ],
      more: "How full the day is depends on you. You help each new school or club launch the app, you sign up local businesses, you stay in touch so they renew, and you check that adverts and listings are family-friendly. Honey Badger sets up and hosts each app.",
    },
    {
      title: "Am I the right fit",
      cards: [
        { title: "Knows them", text: "Local schools, clubs or churches, and the people who run them" },
        { title: "Likes talking", text: "Happy talking to local business owners" },
        { title: "Trustworthy", text: "Careful around schools and families" },
        { title: "Keeps going", text: "A no is not the end" },
        { title: "Stays organised", text: "Follow-ups and renewals happen on time" },
        { title: "Asks for a fair fee", text: "Comfortable talking about price" },
      ],
      more: "You do well if you know the local schools, clubs or churches and the people who run them, you enjoy talking to local business owners, you are trustworthy around schools and families, and you follow up when you said you would.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "Set-up and hosting", text: "Each school’s or club’s own app" },
        { title: "Their look", text: "Name, badge and colours on the app" },
        { title: "Support for you", text: "Honey Badger trains you and helps after you start" },
        { title: "Updates", text: "The app stays current" },
      ],
      more: "Honey Badger sets up and hosts each school’s or club’s own app, puts their name, badge and colours on it, trains and supports you, and keeps the app updated. You do not do the technical work.",
    },
    {
      title: "Many owners",
      badge: "Many owners. No exclusive area",
      more: "More than one person can run this business. Anyone can sell to any school or club. You do not get a school or an area to yourself.",
    },
    {
      title: "Honest risks",
      cards: [
        { title: "Schools and clubs first", text: "Income depends on how many you sign" },
        { title: "Parents must use it", text: "Businesses see the value when parents download and use the app" },
        {
          title: "No tech work for you",
          text: "Honey Badger sets up and hosts each school’s app with its own name, badge and colours and keeps it updated, and your launch pack helps get parents using it",
          good: true,
        },
      ],
      more: "If schools and clubs do not sign, there is less to earn. Businesses only see the value when parents download and use the app. The good part: you do not do the technical work. Honey Badger sets up and hosts each school’s app with its own name, badge and colours and keeps it updated, and your launch pack helps get parents using it.",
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
