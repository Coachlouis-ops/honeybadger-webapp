export type BizCard = {
  title: string;
  text: string;
  good?: boolean;
  strong?: boolean;
};

export type BizStep = {
  label: string;
  hint?: string;
  main?: boolean;
  icon: "search" | "chart" | "chat" | "lead" | "box" | "paid" | "tag";
};

export type BarSegment = {
  amount: number;
  tone: "purple" | "orange" | "cyan" | "pink";
};

export type BizMoney = {
  lowLabel: string;
  highLabel: string;
  lowSegments: BarSegment[];
  highSegments: BarSegment[];
  lowTotal: number;
  highTotal: number;
  totalSuffix: string;
  /** Heading above the main bars. Defaults to “Every month”. */
  periodHeading?: string;
  onceOff?: {
    heading: string;
    lowLabel: string;
    highLabel: string;
    low: number;
    high: number;
    /** When set, the once-off bars stack these parts. Otherwise one bar. */
    lowSegments?: BarSegment[];
    highSegments?: BarSegment[];
  };
  legend?: { label: string; tone: "purple" | "orange" | "cyan" }[];
  /** Line under the bars. Defaults to “Before costs.” */
  foot?: string;
  /** Rand amounts, or a count of sales with no rand figure. */
  kind?: "money" | "sales";
  more: string;
};

export type BizSlide = {
  title: string;
  intro?: string;
  badge?: string;
  country?: boolean;
  cards?: BizCard[];
  money?: BizMoney;
  more?: string;
};

export type BusinessPageData = {
  kicker: string;
  title: string;
  lede: string;
  stepsLabel: string;
  steps: BizStep[];
  testPath: string;
  interestPath: string;
  hero?: { src: string; alt: string; frame?: "poster" | "shop" };
  /** Small picture beside the heading, such as an app icon. */
  mark?: { src: string; alt: string };
  slides: BizSlide[];
};
