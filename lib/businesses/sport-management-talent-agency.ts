import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";

/** Example only. Change these inputs when Louis sends new figures. */
export const sportExample = {
  low: {
    athletes: 20,
    programmeEach: 600,
    scouts: 3,
    scoutEach: 500,
    kit: 1500,
    campPlaces: 20,
    campEach: 500,
  },
  high: {
    athletes: 150,
    programmeEach: 800,
    scouts: 15,
    scoutEach: 800,
    kit: 10000,
    sponsors: 3,
    sponsorEach: 5000,
    campPlaces: 80,
    campEach: 1000,
    signing: 30000,
  },
};

const lowProgramme = sportExample.low.athletes * sportExample.low.programmeEach;
const lowScouts = sportExample.low.scouts * sportExample.low.scoutEach;
const lowKit = sportExample.low.kit;
const lowMonthly = lowProgramme + lowScouts + lowKit;
const lowCamp = sportExample.low.campPlaces * sportExample.low.campEach;

const highProgramme = sportExample.high.athletes * sportExample.high.programmeEach;
const highScouts = sportExample.high.scouts * sportExample.high.scoutEach;
const highKit = sportExample.high.kit;
const highSponsors = sportExample.high.sponsors * sportExample.high.sponsorEach;
const highMonthly = highProgramme + highScouts + highKit + highSponsors;
const highCamps = sportExample.high.campPlaces * sportExample.high.campEach;
const highSigning = sportExample.high.signing;
const highOnce = highCamps + highSigning;

export const sportFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How well do you know the sport you would work in?",
    options: [
      { text: "Very well, I have played or coached it", points: 2 },
      { text: "Quite well, I follow it closely", points: 1 },
      { text: "Not much", points: 0 },
    ],
  },
  {
    prompt: "A parent asks whether their child will get a contract. What do you say?",
    options: [
      { text: "Be honest about the work needed and the real chances, and promise nothing", points: 2 },
      { text: "Say they have a good chance, to keep the parent happy", points: 1 },
      { text: "Promise a contract to win them over", points: 0 },
    ],
  },
  {
    prompt: "A scout wants to contact a 16-year-old player directly. What do you do?",
    options: [
      { text: "All contact goes through me and the parent", points: 2 },
      { text: "Ask the parent first, then share the number", points: 1 },
      { text: "Give the scout the number", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about keeping young athletes’ details and photos private?",
    options: [
      { text: "Very serious. Parents must approve first", points: 2 },
      { text: "I would be careful", points: 1 },
      { text: "Posting them is good publicity", points: 0 },
    ],
  },
  {
    prompt: "How good are you at planning camps, tours and bookings?",
    options: [
      { text: "Good, I plan ahead", points: 2 },
      { text: "Okay, I would need help", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "An athlete is not improving. What do you do?",
    options: [
      { text: "Look at the plan, talk honestly with them and their parents, and adjust", points: 2 },
      { text: "Keep going and hope", points: 1 },
      { text: "Drop them", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about asking parents for programme and camp fees?",
    options: [
      { text: "Comfortable. It is fair for what they get", points: 2 },
      { text: "A bit nervous, but I can do it", points: 1 },
      { text: "I would rather not ask for money", points: 0 },
    ],
  },
  {
    prompt: "How do you keep track of results, payments and messages?",
    options: [
      { text: "A calendar or list, always up to date", points: 2 },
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
      { text: "To help young athletes grow and get a fair chance, and build my own income", points: 2 },
      { text: "I like sport and want extra money", points: 1 },
      { text: "To find the next star and get rich", points: 0 },
    ],
  },
];

export const sportBusiness: BusinessPageData = {
  kicker: "You run it. Honey Badger sets up the system",
  title: "Sport management and talent agency system",
  lede: "You run your own sports academy or talent agency. It is sport only.",
  stepsLabel: "Three steps",
  testPath: "/business/sport-management-talent-agency/test",
  interestPath: "/business/sport-management-talent-agency/interest",
  hero: {
    src: "/shop/14-sport-management-600.webp",
    alt: "Athletes on a sports field, next to a list of player development, talent, teams and scouting.",
    frame: "shop",
  },
  steps: [
    { label: "Build each athlete’s profile and scores", icon: "lead" },
    { label: "Scouts and coaches find them through you", main: true, icon: "search" },
    { label: "Run camps, tours and the kit shop", icon: "box" },
  ],
  slides: [
    {
      title: "Vision and mission",
      cards: [
        {
          title: "You run the academy.",
          text: "Honey Badger sets up the system",
          strong: true,
        },
        {
          title: "Vision",
          text: "Young athletes get seen, with real scores and a fair chance",
        },
        {
          title: "Mission",
          text: "You develop them, keep them safe, and handle every contact",
        },
        {
          title: "Sport only",
          text: "Not school news for parents",
        },
      ],
      more: "Talented young athletes often never get seen. Results and highlights are scattered, and families do not know who to trust. This system is for running your own sports academy or talent agency. Each athlete has a profile, fitness results as a score out of 10, rankings by age group and position, video highlights, and training, food and recovery plans. Checked scouts and coaches can search. All contact goes through you. Parents approve everything for under-18s. You can book camps and tours, and run a team kit shop. It is sport only. School news for parents stays on the school community app.",
    },
    {
      title: "Who it is for",
      cards: [
        { title: "Parents of young athletes", text: "Developed properly and kept safe" },
        { title: "Athletes 18 and over", text: "Be seen, with a fair chance at a club or a bursary" },
        { title: "Scouts and coaches", text: "Checked profiles, real scores and highlights" },
        { title: "Clubs and schools", text: "A steady flow of developed players" },
        { title: "Local sponsors", text: "Seen backing young talent nearby" },
        { title: "Teams on camps or tours", text: "Bookings and kit sorted in one place" },
      ],
      more: "Parents want their child developed properly and kept safe. Athletes who are 18 or over want to be seen and to have a fair chance at a club or a bursary. Scouts and coaches want checked profiles, real scores and highlights in one place. Clubs and schools want a steady flow of developed players. Local businesses and sponsors want to be seen backing young talent nearby. Teams and groups going on camps or tours want the bookings and the kit sorted in one place.",
    },
    {
      title: "How you make money",
      intro: "You earn from the work of your own academy. You set the prices. Nothing here is a promise that an athlete will sign anywhere.",
      cards: [
        { title: "Programme fees", text: "Training plans for each athlete" },
        { title: "Camps and tours", text: "A booking fee" },
        { title: "Kit shop", text: "Profit on team kit" },
        { title: "Scout and coach access", text: "A fee to search" },
        { title: "An agreed signing fee", text: "In writing, if an athlete later signs. Never a promise" },
        { title: "Local sponsorships", text: "Businesses that back your athletes" },
      ],
      more: "You earn programme and training-plan fees, camp and tour booking fees, profit from the team kit shop, and fees from scouts and coaches who want access. If an athlete later signs somewhere, any fee or share is agreed in writing and follows that sport’s rules. It is not a promise that anyone will sign. You can also earn from local sponsorships. You earn from the first athlete’s programme fee.",
    },
    {
      title: "Free to start",
      badge: "Free to start",
      cards: [
        { title: "Set up in your name", text: "Your look on the system" },
        { title: "A launch pack", text: "For your first athletes and parents" },
        { title: "Parent forms", text: "Consent and agreement forms" },
        { title: "A setup guide", text: "Profiles, scores and rankings" },
        { title: "Camps and kit", text: "Bookings and the kit shop, ready to use" },
      ],
      more: "You do not pay to start. You get the system set up in your name and look, a launch pack for your first athletes and parents, parent consent and agreement forms, a setup guide for profiles, scores and rankings, and camp bookings and the kit shop ready to use. There is no start-up cost and no monthly fee contract.",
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
          { amount: lowKit, tone: "cyan" },
          { amount: lowScouts, tone: "orange" },
          { amount: lowProgramme, tone: "purple" },
        ],
        highSegments: [
          { amount: highSponsors, tone: "pink" },
          { amount: highKit, tone: "cyan" },
          { amount: highScouts, tone: "orange" },
          { amount: highProgramme, tone: "purple" },
        ],
        lowTotal: lowMonthly,
        highTotal: highMonthly,
        totalSuffix: "a month",
        onceOff: {
          heading: "Once-off",
          lowLabel: "Low",
          highLabel: "High",
          low: lowCamp,
          high: highOnce,
          lowSegments: [{ amount: lowCamp, tone: "orange" }],
          highSegments: [
            { amount: highSigning, tone: "pink" },
            { amount: highCamps, tone: "orange" },
          ],
        },
        foot: "Before costs.",
        more: `The low example is ${sportExample.low.athletes} athletes at ${formatRand(sportExample.low.programmeEach)} (${formatRand(lowProgramme)}) plus ${sportExample.low.scouts} scouts at ${formatRand(sportExample.low.scoutEach)} (${formatRand(lowScouts)}) plus kit ${formatRand(lowKit)}, about ${formatRand(lowMonthly)} a month. One camp is ${sportExample.low.campPlaces} places at ${formatRand(sportExample.low.campEach)}, ${formatRand(lowCamp)} once-off. The high example is ${sportExample.high.athletes} athletes at ${formatRand(sportExample.high.programmeEach)} (${formatRand(highProgramme)}) plus ${sportExample.high.scouts} scouts at ${formatRand(sportExample.high.scoutEach)} (${formatRand(highScouts)}) plus kit ${formatRand(highKit)} plus ${sportExample.high.sponsors} sponsors at ${formatRand(sportExample.high.sponsorEach)} (${formatRand(highSponsors)}), about ${formatRand(highMonthly)} a month. Two camps or tours are ${sportExample.high.campPlaces} places at ${formatRand(sportExample.high.campEach)} (${formatRand(highCamps)}) plus one agreed signing fee of ${formatRand(highSigning)}, ${formatRand(highOnce)} once-off. These amounts are before costs. This is an example only, not a promise of income, and not a promise that an athlete will sign anywhere.`,
      },
    },
    {
      title: "Your day",
      badge: "Part-time or full-time",
      cards: [
        { title: "Run the tests", text: "Training and fitness tests, or your coaches run them" },
        { title: "Load the results", text: "Scores and highlights" },
        { title: "Talk to parents", text: "Get approval before anything goes out" },
        { title: "Check the scouts", text: "You handle all contact" },
        { title: "Plan the trips", text: "Camps, tours and the kit shop" },
        { title: "Stay in touch", text: "Sponsors, clubs and schools" },
      ],
      more: "How full the day is depends on you. You run the training and the tests, or your coaches do. You load the results, scores and highlights. You talk to parents and get approval. You check scouts and handle all contact. You plan camps, tours and the kit shop. You find sponsors and keep in touch with clubs and schools.",
    },
    {
      title: "Am I the right fit",
      cards: [
        { title: "Knows a sport", text: "And cares about young people" },
        { title: "Athlete first", text: "Their wellbeing comes before the result" },
        { title: "Trusted by parents", text: "You talk openly" },
        { title: "Follows the rules", text: "Especially the rules for children" },
        { title: "Honest about chances", text: "You never promise a contract" },
        { title: "Stays organised", text: "Contacts in schools and clubs" },
      ],
      more: "You do well if you know a sport and care about young people, you put the athlete’s wellbeing first, parents trust you, you follow the rules for children, you are honest about chances, and you never promise a contract.",
    },
    {
      title: "What you get from Honey Badger",
      cards: [
        { title: "Set up in your name", text: "Your look, and it stays updated" },
        { title: "Kept private", text: "Details and videos, with parent approval built in" },
        { title: "Scores and rankings", text: "Worked out for you, out of 10" },
        { title: "Online payments", text: "Programmes, camps and the kit shop" },
        { title: "Training", text: "For you and your coaches" },
        { title: "Help by email", text: "When you are stuck" },
      ],
      more: "Honey Badger sets the system up in your name and look and keeps it updated. Athlete details and videos are kept safe and private, with parent approval built in. Fitness scores out of 10 and the rankings are worked out for you. Online payments cover programmes, camps and the kit shop. You and your coaches get training, and you can get help by email when you are stuck.",
    },
    {
      title: "Many owners",
      badge: "Many owners. No exclusive area",
      more: "More than one person can run this business. You do not get a town, a school or a sport to yourself.",
    },
    {
      title: "Honest risks",
      cards: [
        { title: "Athletes first", text: "Income depends on how many athletes join" },
        {
          title: "No tech work for you",
          text: "Honey Badger sets up your academy system in your name, works out the scores and rankings, keeps every athlete’s details safe with parent approval built in, and handles the online payments for programmes, camps and kit",
          good: true,
        },
      ],
      more: "If athletes do not join, there is less to earn. The good part: you do not do the technical work. Honey Badger sets up your academy system in your name, works out the scores and rankings, keeps every athlete’s details safe with parent approval built in, and handles the online payments for programmes, camps and kit.",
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
