import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const salonExample = {
  low: {
    salons: 5,
    systemEach: 800,
    books: 2,
    booksEach: 500,
    social: 2,
    socialEach: 1000,
    ads: 1,
    adsEach: 1000,
    setupEach: 1500,
    training: 3,
    trainingEach: 1000,
  },
  high: {
    salons: 30,
    systemEach: 1200,
    books: 10,
    booksEach: 700,
    social: 10,
    socialEach: 1500,
    ads: 6,
    adsEach: 1500,
    setupEach: 2500,
    training: 15,
    trainingEach: 1500,
  },
};

function parts(row: typeof salonExample.low) {
  const system = row.salons * row.systemEach;
  const books = row.books * row.booksEach;
  const social = row.social * row.socialEach;
  const ads = row.ads * row.adsEach;
  const setup = row.salons * row.setupEach;
  const training = row.training * row.trainingEach;
  return {
    system,
    books,
    social,
    ads,
    setup,
    training,
    monthly: system + books + social + ads,
    once: setup + training,
  };
}

const low = parts(salonExample.low);
const high = parts(salonExample.high);

export const salonFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How do you feel about walking into a busy salon or barber to talk to the owner?",
    options: [
      { text: "I enjoy it. I like meeting new people", points: 2 },
      { text: "I can do it if I have a script", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "How comfortable are you showing someone how an app works on a phone?",
    options: [
      { text: "Very, I do it all the time", points: 2 },
      { text: "Fine, with a bit of practice", points: 1 },
      { text: "Not comfortable", points: 0 },
    ],
  },
  {
    prompt: "A salon owner says they already use a paper diary and it works fine. What do you do?",
    options: [
      { text: "Show how WhatsApp reminders cut no-shows and save time", points: 2 },
      { text: "Leave a sales sheet and go", points: 1 },
      { text: "Agree and leave", points: 0 },
    ],
  },
  {
    prompt: "A stylist at a salon struggles to use the booking system. What do you do?",
    options: [
      { text: "Show them step by step using the how-to guide", points: 2 },
      { text: "Send them the guide", points: 1 },
      { text: "Tell them to figure it out", points: 0 },
    ],
  },
  {
    prompt: "A salon says not now. What do you do?",
    options: [
      { text: "Follow up in a few weeks", points: 2 },
      { text: "Try once more, then stop", points: 1 },
      { text: "Move on and never contact them again", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about asking for a set-up fee and a monthly fee?",
    options: [
      { text: "Comfortable, it is fair for what they get", points: 2 },
      { text: "A bit nervous, but I can do it", points: 1 },
      { text: "I would rather not ask for money", points: 0 },
    ],
  },
  {
    prompt: "A salon is happy with bookings. Would you offer bookkeeping or social media too?",
    options: [
      { text: "Yes, I would show how it helps them grow", points: 2 },
      { text: "Maybe, if they ask", points: 1 },
      { text: "No, I would leave it", points: 0 },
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
    prompt: "Why do you want this business?",
    options: [
      { text: "To build my own income and help salons run smoothly and win clients", points: 2 },
      { text: "For extra money on the side", points: 1 },
      { text: "I am not sure yet", points: 0 },
    ],
  },
];

export const salonBusiness: BusinessPageData = {
  kicker: "You sell it. Honey Badger sets each salon up",
  title: "Hair and Beauty Salon Booking & Admin Systems",
  lede: "You sign up salons and barbers. They pay you. Their clients book free.",
  stepsLabel: "Three steps",
  testPath: "/business/salon-booking/test",
  interestPath: "/business/salon-booking/interest",
  hero: {
    src: "/shop/16-salon-booking-poster.webp",
    alt: "A purple poster for hair and beauty booking, with scissors, a calendar, and the words book, remind, grow.",
    frame: "poster",
  },
  steps: [
    { label: "Client books on their phone", icon: "search" },
    { label: "WhatsApp reminder to client and salon", main: true, icon: "chat" },
    { label: "Books and social media are taken care of", icon: "chart" },
  ],
  slides: [
    {
      title: "Vision and mission",
      cards: [
        { title: "You sell it.", text: "Honey Badger sets each salon up and supports them", strong: true },
        { title: "One system", text: "Bookings, reminders, books and social media" },
        { title: "On the phone", text: "Clients see open slots and cancellations" },
        { title: "You earn", text: "From each salon you sign" },
      ],
      more: "Salons lose time and money to phone bookings, no-shows, last-minute cancellations and messy admin. This is an all-in-one system for hair salons, nail and beauty salons and barbers. Clients book on their phones. WhatsApp reminders go to the client and the salon. The salon also gets bookkeeping, a social media presence and marketing. You sign them up and earn from each one. Honey Badger sets each one up.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Hair salons", text: "Chairs, colour and cuts" },
        { title: "Barbers", text: "Walk-ins and regulars" },
        { title: "Nail salons", text: "Appointments that fill the day" },
        { title: "Beauty and spas", text: "Treatments booked in advance" },
        { title: "Lash, brow, makeup", text: "Artists who work by appointment" },
        { title: "At home", text: "Mobile and home-based stylists" },
      ],
      more: "They get fewer no-shows and less admin, so more time for clients. It is all in one system, instead of paying for several apps. Their clients book free.",
    },
    {
      title: "How you make money",
      intro: "The salons you sign pay you. You set the prices.",
      cards: [
        { title: "Set-up fee", text: "Once, for each salon" },
        { title: "Monthly system fee", text: "Per salon, while they use it" },
        { title: "Bookkeeping", text: "A monthly fee for the books" },
        { title: "Social media", text: "A monthly fee for posts and marketing" },
        { title: "Paid ads", text: "A fee for setting them up and running them" },
        { title: "Staff training", text: "A fee to train their people" },
      ],
      more: "You earn a set-up fee when a salon starts, a monthly system fee, a monthly fee for bookkeeping, a monthly fee for social media and marketing, a fee for setting up and running paid ads, and a fee to train staff. You set the prices. Their clients book free. You earn when the first salon pays its set-up fee. The WhatsApp reminders, books and posts run with smart automation.",
    },
    {
      title: "Free to start",
      badge: "Free to start",
      cards: [
        { title: "A demo system", text: "Show the booking screen on a phone" },
        { title: "Sales sheets", text: "And a short demo video" },
        { title: "Sales training", text: "How to sell it" },
        { title: "A how-to guide", text: "You use it to train each salon’s staff" },
        { title: "A price guide", text: "Set-up, monthly and add-on fees" },
        { title: "WhatsApp reminders", text: "Set up for each salon" },
      ],
      more: "You do not pay to start. You get a demo booking system, sales sheets with a short demo video, sales training, a how-to guide so you can train each salon’s staff, a price guide, and WhatsApp reminders set up for each salon.",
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
          { amount: low.system, tone: "purple" },
          { amount: low.books, tone: "cyan" },
          { amount: low.social, tone: "pink" },
          { amount: low.ads, tone: "orange" },
        ],
        highSegments: [
          { amount: high.system, tone: "purple" },
          { amount: high.books, tone: "cyan" },
          { amount: high.social, tone: "pink" },
          { amount: high.ads, tone: "orange" },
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
        more: `The low example is ${salonExample.low.salons} salons at ${formatRand(salonExample.low.systemEach)} a month (${formatRand(low.system)}) plus bookkeeping for ${salonExample.low.books} at ${formatRand(salonExample.low.booksEach)} (${formatRand(low.books)}) plus social media for ${salonExample.low.social} at ${formatRand(salonExample.low.socialEach)} (${formatRand(low.social)}) plus ads for ${salonExample.low.ads} at ${formatRand(salonExample.low.adsEach)} (${formatRand(low.ads)}), ${formatRand(low.monthly)} a month. Set-up is ${salonExample.low.salons} times ${formatRand(salonExample.low.setupEach)} (${formatRand(low.setup)}) plus training ${salonExample.low.training} times ${formatRand(salonExample.low.trainingEach)} (${formatRand(low.training)}), ${formatRand(low.once)} once-off. The high example is ${salonExample.high.salons} salons at ${formatRand(salonExample.high.systemEach)} a month (${formatRand(high.system)}) plus bookkeeping for ${salonExample.high.books} at ${formatRand(salonExample.high.booksEach)} (${formatRand(high.books)}) plus social media for ${salonExample.high.social} at ${formatRand(salonExample.high.socialEach)} (${formatRand(high.social)}) plus ads for ${salonExample.high.ads} at ${formatRand(salonExample.high.adsEach)} (${formatRand(high.ads)}), ${formatRand(high.monthly)} a month. Set-up is ${salonExample.high.salons} times ${formatRand(salonExample.high.setupEach)} (${formatRand(high.setup)}) plus training ${salonExample.high.training} times ${formatRand(salonExample.high.trainingEach)} (${formatRand(high.training)}), ${formatRand(high.once)} once-off. These amounts are before costs. This is an example only, not a promise of income.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Sign them up", text: "New salons, and get them started" },
        { title: "Train the staff", text: "On the booking system" },
        { title: "Check in", text: "Keep salons happy, once a month" },
        { title: "Sell the extras", text: "Bookkeeping, social media and ads" },
        { title: "Collect the fees", text: "And follow up when they are due" },
      ],
      more: "How full the day is depends on you. You sign up new salons and get them started, train the staff, check in each month, sell the bookkeeping, social media and ads add-ons, and collect the monthly fees.",
    },
    {
      title: "Am I the right fit",
      cards: [
        { title: "Easy with owners", text: "Busy salon and barber owners" },
        { title: "Fine with a phone", text: "You can show how the app works" },
        { title: "Keeps going", text: "A no is not the end" },
        { title: "Keeps track", text: "Follow-ups and monthly payments" },
        { title: "Patient", text: "You explain things in plain words" },
      ],
      more: "You do well if talking to busy owners is easy, you are comfortable showing things on a phone, you keep going after a no, you stay organised, and you are patient.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "The booking system", text: "Built and kept up to date" },
        { title: "WhatsApp reminders", text: "For clients and for the salon" },
        { title: "The books", text: "A bookkeeping system for each salon" },
        { title: "Social media", text: "And the marketing tools" },
        { title: "Sales training", text: "And a demo to show" },
        { title: "Help and fixes", text: "When something needs attention" },
      ],
      more: "Honey Badger builds the booking system and keeps it up to date, sets up the WhatsApp reminders, gives each salon a bookkeeping system, gives the social media and marketing tools, trains you and gives you a demo, and helps when something needs a fix. The reminders, books and posts run with smart automation.",
    },
    {
      title: "Many owners",
      more: "Many people can sell this. Anyone can sell to any salon. There is no town or area that belongs to one person.",
    },
    {
      title: "Honest risks",
      cards: [
        { title: "Salons first", text: "Income depends on how many salons you sign" },
        {
          title: "No tech work for you",
          text: "Honey Badger sets up each booking system and the WhatsApp reminders, runs the books and social media tools, and keeps it all updated and safe",
          good: true,
        },
      ],
      more: "If you do not sign salons, there is less to earn. The good part: there is no tech work for you. Honey Badger sets up each salon’s booking system and WhatsApp reminders, runs the books and social media tools, and keeps it all updated and safe.",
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
