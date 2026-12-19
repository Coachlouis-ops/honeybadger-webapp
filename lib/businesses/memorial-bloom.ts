import type { BusinessPageData } from "@/lib/business-model";
import type { FitQuestion } from "@/lib/furniture-fit";

export const memorialBloomFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How do you feel about caring for a loved one's resting place?",
    options: [
      { text: "I would treat the work with care and respect", points: 2 },
      { text: "I could do it if I had a clear plan", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "Mother's Day is coming and several families booked flower visits. What do you do?",
    options: [
      { text: "Plan the visits early and make sure every date is kept", points: 2 },
      { text: "Do the visits if the week is not too busy", points: 1 },
      { text: "Hope the team remembers", points: 0 },
    ],
  },
  {
    prompt: "The after photo is dark and the headstone is hard to see. What do you do?",
    options: [
      { text: "Ask for a clearer photo before it goes to the family", points: 2 },
      { text: "Send it anyway so they get something", points: 1 },
      { text: "Skip the photos this time", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about leading a small local care team?",
    options: [
      { text: "I can plan the work and check it is done well", points: 2 },
      { text: "I would try, with some help", points: 1 },
      { text: "I would rather not lead anyone", points: 0 },
    ],
  },
  {
    prompt: "How comfortable are you using a phone to manage bookings and cemetery routes?",
    options: [
      { text: "Very, I use a phone for work every day", points: 2 },
      { text: "Okay, I would learn", points: 1 },
      { text: "Not at all", points: 0 },
    ],
  },
  {
    prompt: "A family living overseas wants to know how the grave looks. How do you talk to them?",
    options: [
      { text: "Warmly and clearly, and I send the photos they asked for", points: 2 },
      { text: "I send a short note", points: 1 },
      { text: "I would rather not talk to families", points: 0 },
    ],
  },
  {
    prompt: "How do you keep track of regular care plans and special dates?",
    options: [
      { text: "A list or calendar, checked every week", points: 2 },
      { text: "I mostly remember", points: 1 },
      { text: "I often forget", points: 0 },
    ],
  },
  {
    prompt: "How would you get local families to hear about Memorial Bloom?",
    options: [
      { text: "A plan: social posts, local groups, and asking happy families to share", points: 2 },
      { text: "Post about it now and then", points: 1 },
      { text: "Wait for people to find it", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about outdoor work, cleaning, and garden care?",
    options: [
      { text: "I take pride in neat, careful work", points: 2 },
      { text: "I can do it", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "A visit is delayed by rain the day before a birthday. What do you do?",
    options: [
      { text: "Tell the family, go as soon as it is safe, and still send the photos", points: 2 },
      { text: "Wait and hope they understand", points: 1 },
      { text: "Leave it until they ask", points: 0 },
    ],
  },
];

export const memorialBloomBusiness: BusinessPageData = {
  kicker: "Multiple areas across South Africa",
  title: "Memorial Bloom - Rest with Dignity",
  lede: "Memorial Bloom. Rest in dignity and love.",
  stepsLabel: "Three steps",
  testPath: "/business/memorial-bloom/test",
  interestPath: "/business/memorial-bloom/interest",
  mark: {
    src: "/shop/17-memorial-bloom-icon.webp",
    alt: "Memorial Bloom",
  },
  hero: {
    src: "/shop/17-memorial-bloom-poster.jpg",
    alt: "Memorial Bloom: rest in dignity and love",
    frame: "poster",
  },
  steps: [
    { label: "Choose care on phone", icon: "search" },
    { label: "Team cleans & places flowers", main: true, icon: "lead" },
    { label: "Photos sent to family", icon: "chat" },
  ],
  slides: [
    {
      title: "What it is",
      cards: [
        {
          title: "Memorial Bloom.",
          text: "Rest in dignity and love.",
          strong: true,
        },
        {
          title: "Grave cleaning",
          text: "And memorial care, ordered from a phone",
        },
        {
          title: "A local care team",
          text: "Cleans, tends the garden, and places flowers",
        },
        {
          title: "Picture and Send",
          text: "Before, after, and flowers placed, sent to the family",
        },
      ],
      more: "Memorial Bloom. Rest in dignity and love. A grave cleaning and memorial care business. Families order once-off clean-ups, restorations, regular care plans, or special-occasion flower visits from their phone. A local care team cleans the grave and headstone, tends the garden, places flowers, and takes Picture and Send photos (before, after, and flowers placed) that are checked and sent straight to the family's phone.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Local families", text: "People who live near the resting place" },
        { title: "Other cities", text: "Families who cannot visit as often as they wish" },
        { title: "Overseas", text: "Families who want photos sent to their phone" },
        {
          title: "Special days",
          text: "Birthdays, Mother's Day, Father's Day, anniversaries, and Christmas",
        },
      ],
      more: "Local families, plus families living in other cities or overseas who want loved ones' resting places kept clean and dignified — especially on birthdays, Mother's Day, Father's Day, anniversaries, and Christmas.",
    },
    {
      title: "How you make money",
      intro: "Families pay online. You earn from the first paid clean-up or care plan.",
      cards: [
        { title: "Once-off clean-ups", text: "And restorations" },
        { title: "Regular care plans", text: "Ongoing visits, paid as a plan" },
        { title: "Flower visits", text: "For special occasions" },
        { title: "Picture and Send", text: "Photo updates for the family" },
        {
          title: "Paid online",
          text: "Card, Pay by Bank, Capitec Pay, and recurring plans",
        },
      ],
      more: "Once-off clean-ups and restorations, regular care plans, special-occasion flower visits, and Picture and Send photo updates, all paid online (card, Pay by Bank, Capitec Pay, and recurring plans).",
    },
    {
      title: "Free to start",
      badge: "Free to start, ready to go",
      cards: [
        { title: "Mobile-first website", text: "Families order from their phone" },
        { title: "Online payment portal", text: "Card, Pay by Bank, and Capitec Pay" },
        { title: "Booking and care", text: "A system to manage the work" },
        { title: "Social pages", text: "Ready for local promotion" },
        { title: "Training", text: "How to run Memorial Bloom in your area" },
      ],
      more: "Free to start, ready to go. Includes the mobile-first website, online payment portal, booking and care management system, social pages, and training.",
    },
    {
      title: "Monthly costs",
      cards: [
        { title: "No fixed monthly bill", text: "Nothing is set in advance" },
        { title: "Honey Badger's share", text: "Agreed in discussion" },
        { title: "Owner running costs", text: "Depend on how you run your area" },
      ],
      more: "No fixed monthly bill — Honey Badger's share and owner running costs are agreed in discussion, depending on how you run your area.",
    },
    {
      title: "When it earns",
      intro: "You earn from the first paid clean-up or care plan.",
      cards: [
        {
          title: "From the first paid job",
          text: "A clean-up or a care plan that a family pays for",
        },
        {
          title: "Prices and income",
          text: "Prices and income depend on the area you serve and the care plans you offer.",
        },
      ],
      more: "You earn from the first paid clean-up or care plan. Prices and income depend on the area you serve and the care plans you offer. This is not a promise of income.",
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Take bookings", text: "On your phone" },
        { title: "Plan cemetery visits", text: "For your local team" },
        { title: "Check the photos", text: "Before, after, and flowers placed" },
        { title: "Care plans", text: "And special dates, kept on track" },
        { title: "Promote locally", text: "On social media" },
      ],
      more: "Take bookings on your phone; plan cemetery visits for your local team; check before, after, and flowers-placed photos before sending them to families; look after regular care plans and special dates (birthdays, Mother's Day, Father's Day, anniversaries, Christmas); promote locally on social media. Part-time or full-time, depends on the owner.",
    },
    {
      title: "Who does well",
      cards: [
        { title: "Caring and respectful", text: "And reliable" },
        { title: "Neat, dignified work", text: "You take pride in it" },
        { title: "Organised", text: "Dates, routes, and photo checks" },
        { title: "Leads a small team", text: "A local care team" },
        { title: "Warm and clear", text: "When talking to families" },
      ],
      more: "Caring, respectful, and reliable; takes pride in neat, dignified work; organised with dates, routes, and photo checks; good at leading a small local team; warm and clear when talking to families.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "Website and payments", text: "Mobile-first, with an online payment portal" },
        {
          title: "Management system",
          text: "Bookings, cemetery and grave records, team schedules, quotes, and invoices",
        },
        { title: "Picture and Send", text: "Photo reports for families" },
        { title: "Social pages", text: "And marketing help with smart automation" },
        { title: "Training and support", text: "Ongoing help and updates" },
      ],
      more: "Mobile-first website and online payment portal; management system for bookings, cemetery and grave records, team schedules, quotes, invoices, and Picture and Send photo reports; social pages and marketing help with smart automation; training, ongoing support, and updates.",
    },
    {
      title: "Your area",
      badge: "Multiple areas across South Africa",
      country: true,
      more: "Multiple areas across South Africa.",
    },
    {
      title: "Honest risks",
      cards: [
        {
          title: "Bookings and care plans",
          text: "Income depends on bookings and regular care plans in your area",
        },
        {
          title: "Every visit",
          text: "Must be neat and respectful",
        },
        {
          title: "Nothing to start",
          text: "Nothing to start, no stock or showroom needed, and Honey Badger handles the website, online payments, booking system, and updates.",
          good: true,
        },
      ],
      more: "Income depends on bookings and regular care plans in your area, and every visit must be neat and respectful. The good part: nothing to start, no stock or showroom needed, and Honey Badger handles the website, online payments, booking system, and updates.",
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
