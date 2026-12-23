export type FitOption = { text: string; points: 0 | 1 | 2 };

export type FitQuestion = {
  prompt: string;
  options: readonly FitOption[];
};

export const furnitureFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "How do you feel about phoning, emailing or WhatsApping a business owner you have never met?",
    options: [
      { text: "I enjoy it. I like talking to new people", points: 2 },
      { text: "I can do it if I have a script", points: 1 },
      { text: "I would rather not", points: 0 },
    ],
  },
  {
    prompt: "A supplier says no thanks. What do you do?",
    options: [
      { text: "Ask why, and try again later with a better offer", points: 2 },
      { text: "Move on to the next one", points: 1 },
      { text: "It puts me off for the day", points: 0 },
    ],
  },
  {
    prompt: "How do you keep track of people you need to call back?",
    options: [
      { text: "I write it down and call back when I said I would", points: 2 },
      { text: "I remember most of them", points: 1 },
      { text: "I usually forget", points: 0 },
    ],
  },
  {
    prompt: "Would you be happy to sell monthly deals and ads to business owners?",
    options: [
      { text: "Yes, selling is fine for me", points: 2 },
      { text: "Maybe, if I get training", points: 1 },
      { text: "No, I do not like selling", points: 0 },
    ],
  },
  {
    prompt: "How many hours a week can you give this business?",
    options: [
      { text: "20 hours or more", points: 2 },
      { text: "5 to 20 hours", points: 1 },
      { text: "Less than 5 hours", points: 0 },
    ],
  },
  {
    prompt: "The first few months can be slow while suppliers join. How do you feel about that?",
    options: [
      { text: "Fine. I am building something for the long run", points: 2 },
      { text: "I can handle a slow start for a short while", points: 1 },
      { text: "I need money straight away", points: 0 },
    ],
  },
  {
    prompt: "How do you feel about following a set system and checking your numbers each week?",
    options: [
      { text: "I like having a system and seeing my numbers", points: 2 },
      { text: "I will do it if it is easy", points: 1 },
      { text: "I prefer to wing it", points: 0 },
    ],
  },
  {
    prompt: "Are you comfortable using a cellphone app and a computer for work?",
    options: [
      { text: "Yes, easily", points: 2 },
      { text: "I will learn", points: 1 },
      { text: "Not really", points: 0 },
    ],
  },
  {
    prompt: "A supplier calls with a complaint. What do you do?",
    options: [
      { text: "Listen, fix it fast and keep them happy", points: 2 },
      { text: "Pass it on to someone else", points: 1 },
      { text: "Avoid the call", points: 0 },
    ],
  },
  {
    prompt: "Why do you want this business?",
    options: [
      { text: "I want to build my own income and I am ready to work for it", points: 2 },
      { text: "I am curious and want to try something new", points: 1 },
      { text: "I want easy money without much effort", points: 0 },
    ],
  },
];

export const sharedFitQuestions: readonly FitQuestion[] = [
  {
    prompt: "Do you want financial freedom to do the nice things in life?",
    options: [
      { text: "Yes", points: 2 },
      { text: "Sometimes", points: 1 },
      { text: "No", points: 0 },
    ],
  },
  {
    prompt: "Do you consider yourself a motivated person?",
    options: [
      { text: "Yes", points: 2 },
      { text: "Sometimes", points: 1 },
      { text: "No", points: 0 },
    ],
  },
  {
    prompt: "Have you ever overcome a challenge in life?",
    options: [
      { text: "Yes", points: 2 },
      { text: "Sometimes", points: 1 },
      { text: "No", points: 0 },
    ],
  },
  {
    prompt: "Can you see yourself building your business and getting more from life?",
    options: [
      { text: "Yes", points: 2 },
      { text: "Sometimes", points: 1 },
      { text: "No", points: 0 },
    ],
  },
  {
    prompt: "Do you want to own your own business?",
    options: [
      { text: "Yes", points: 2 },
      { text: "Sometimes", points: 1 },
      { text: "No", points: 0 },
    ],
  },
];

export function withSharedFitQuestions(
  questions: readonly FitQuestion[],
  extra: readonly FitQuestion[] = sharedFitQuestions,
): FitQuestion[] {
  return [...questions, ...extra];
}

export const furnitureFitDisclaimer =
  "This test is a guide only, not a promise of success or income.";

export type FitAnswer = { question: string; answer: string; points: 0 | 1 | 2 };

export function fitRawBounds(questions: readonly FitQuestion[]) {
  let min = 0;
  let max = 0;
  for (const question of questions) {
    const points = question.options.map((option) => option.points);
    min += Math.min(...points);
    max += Math.max(...points);
  }
  return { min, max };
}

/** Lowest raw score maps to 75%, a perfect raw score maps to 100%. */
export function fitPercent(raw: number, questions: readonly FitQuestion[]) {
  const { min, max } = fitRawBounds(questions);
  if (max <= min) return 100;
  const scaled = 75 + ((raw - min) / (max - min)) * 25;
  return Math.round(Math.min(100, Math.max(75, scaled)));
}

export function fitVerdict(percent: number) {
  if (percent >= 100) return "success" as const;
  if (percent >= 90) return "excellent" as const;
  return "good" as const;
}
