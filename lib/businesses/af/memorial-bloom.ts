import type { BusinessPageData } from "@/lib/business-model";
import type { FitQuestion } from "@/lib/furniture-fit";
import { afNext } from "@/lib/businesses/af/shared";

const opt = (a: string, b: string, c: string) => [
  { text: a, points: 2 as const },
  { text: b, points: 1 as const },
  { text: c, points: 0 as const },
];

export const memorialBloomFitQuestionsAf: readonly FitQuestion[] = [
  {
    prompt: "Hoe voel jy daaroor om vir ’n geliefde se rusplek te sorg?",
    options: opt(
      "Ek sal die werk met sorg en respek doen",
      "Ek kan dit doen as ek ’n duidelike plan het",
      "Ek sal liewer nie",
    ),
  },
  {
    prompt: "Moedersdag kom en ’n paar families het blommebesoeke bespreek. Wat doen jy?",
    options: opt(
      "Beplan die besoeke vroeg en sorg dat elke datum nagekom word",
      "Doen die besoeke as die week nie te besig is nie",
      "Hoop die span onthou",
    ),
  },
  {
    prompt: "Die na-foto is donker en die grafsteen is moeilik om te sien. Wat doen jy?",
    options: opt(
      "Vra vir ’n duideliker foto voor dit na die familie gaan",
      "Stuur dit tog, sodat hulle iets kry",
      "Slaan die foto’s hierdie keer oor",
    ),
  },
  {
    prompt: "Hoe voel jy daaroor om ’n klein plaaslike sorgspan te lei?",
    options: opt(
      "Ek kan die werk beplan en kyk dat dit goed gedoen word",
      "Ek sal probeer, met ’n bietjie hulp",
      "Ek sal liewer niemand lei nie",
    ),
  },
  {
    prompt: "Hoe gemaklik is jy om ’n foon te gebruik om besprekings en begraafplaasroetes te bestuur?",
    options: opt("Baie, ek gebruik elke dag ’n foon vir werk", "Reg, ek sal leer", "Glad nie"),
  },
  {
    prompt: "’n Familie wat oorsee woon, wil weet hoe die graf lyk. Hoe praat jy met hulle?",
    options: opt(
      "Warm en duidelik, en ek stuur die foto’s waarvoor hulle gevra het",
      "Ek stuur ’n kort nota",
      "Ek sal liewer nie met families praat nie",
    ),
  },
  {
    prompt: "Hoe hou jy tred met gereelde sorgplanne en spesiale datums?",
    options: opt("’n Lys of kalender, elke week nagegaan", "Ek onthou meestal", "Ek vergeet dikwels"),
  },
  {
    prompt: "Hoe sal jy plaaslike families van Memorial Bloom laat hoor?",
    options: opt(
      "’n Plan: sosiale plasings, plaaslike groepe, en vra tevrede families om dit te deel",
      "Plaas nou en dan daaroor",
      "Wag dat mense dit kry",
    ),
  },
  {
    prompt: "Hoe voel jy oor buitelugwerk, skoonmaak en tuinversorging?",
    options: opt("Ek is trots op netjiese, versigtige werk", "Ek kan dit doen", "Ek sal liewer nie"),
  },
  {
    prompt: "’n Besoek word deur reën vertraag, die dag voor ’n verjaarsdag. Wat doen jy?",
    options: opt(
      "Sê vir die familie, gaan sodra dit veilig is, en stuur steeds die foto’s",
      "Wag en hoop hulle verstaan",
      "Los dit tot hulle vra",
    ),
  },
];

export const memorialBloomBusinessAf: BusinessPageData = {
  kicker: "Baie areas regoor Suid-Afrika",
  title: "Memorial Bloom - Rus met Waardigheid",
  lede: "Memorial Bloom. Rus in waardigheid en liefde.",
  stepsLabel: "Drie stappe",
  testPath: "/business/memorial-bloom/test",
  interestPath: "/business/memorial-bloom/interest",
  mark: {
    src: "/shop/17-memorial-bloom-icon.webp",
    alt: "Memorial Bloom",
  },
  hero: {
    src: "/shop/17-memorial-bloom-poster.jpg",
    alt: "Memorial Bloom: rus in waardigheid en liefde",
    frame: "poster",
  },
  steps: [
    { label: "Kies sorg op jou foon", icon: "search" },
    { label: "Span maak skoon & plaas blomme", main: true, icon: "lead" },
    { label: "Foto's na familie gestuur", icon: "chat" },
  ],
  slides: [
    {
      title: "Wat dit is",
      cards: [
        {
          title: "Memorial Bloom.",
          text: "Rus in waardigheid en liefde.",
          strong: true,
        },
        {
          title: "Grafskoonmaak",
          text: "En gedenksorg, van ’n foon af bestel",
        },
        {
          title: "’n Plaaslike sorgspan",
          text: "Maak skoon, versorg die tuin, en plaas blomme",
        },
        {
          title: "Foto en Stuur",
          text: "Voor, na, en blomme geplaas, na die familie gestuur",
        },
      ],
      more: "Memorial Bloom. Rus in waardigheid en liefde. ’n Grafskoonmaak- en gedenksorgbesigheid. Families bestel eenmalige skoonmaak, herstelwerk, gereelde sorgplanne, of blommebesoeke vir spesiale dae van hul foon af. ’n Plaaslike sorgspan maak die graf en grafsteen skoon, versorg die tuin, plaas blomme, en neem Foto en Stuur-foto’s (voor, na, en blomme geplaas) wat nagegaan word en direk na die familie se foon gestuur word.",
    },
    {
      title: "Vir wie dit is",
      cards: [
        { title: "Plaaslike families", text: "Mense wat naby die rusplek woon" },
        { title: "Ander stede", text: "Families wat nie so gereeld kan besoek as wat hulle wil nie" },
        { title: "Oorsee", text: "Families wat foto’s op hul foon wil kry" },
        {
          title: "Spesiale dae",
          text: "Verjaarsdae, Moedersdag, Vadersdag, herdenkings en Kersfees",
        },
      ],
      more: "Plaaslike families, plus families wat in ander stede of oorsee woon en wil hê hul geliefdes se rusplekke moet skoon en waardig bly — veral op verjaarsdae, Moedersdag, Vadersdag, herdenkings en Kersfees.",
    },
    {
      title: "Hoe jy geld maak",
      intro: "Families betaal aanlyn. Jy verdien van die eerste betaalde skoonmaak of sorgplan.",
      cards: [
        { title: "Eenmalige skoonmaak", text: "En herstelwerk" },
        { title: "Gereelde sorgplanne", text: "Deurlopende besoeke, as ’n plan betaal" },
        { title: "Blommebesoeke", text: "Vir spesiale dae" },
        { title: "Foto en Stuur", text: "Foto-opdaterings vir die familie" },
        {
          title: "Aanlyn betaal",
          text: "Kaart, Pay by Bank, Capitec Pay, en herhalende planne",
        },
      ],
      more: "Eenmalige skoonmaak en herstelwerk, gereelde sorgplanne, blommebesoeke vir spesiale dae, en Foto en Stuur-foto-opdaterings, alles aanlyn betaal (kaart, Pay by Bank, Capitec Pay, en herhalende planne).",
    },
    {
      title: "Gratis om te begin",
      badge: "Gratis om te begin, gereed om te gaan",
      cards: [
        { title: "Selfoon-eerste webwerf", text: "Families bestel van hul foon af" },
        { title: "Aanlyn betaalportaal", text: "Kaart, Pay by Bank, en Capitec Pay" },
        { title: "Bespreking en sorg", text: "’n Stelsel om die werk te bestuur" },
        { title: "Sosiale bladsye", text: "Gereed vir plaaslike bemarking" },
        { title: "Opleiding", text: "Hoe om Memorial Bloom in jou area te bestuur" },
      ],
      more: "Gratis om te begin, gereed om te gaan. Dit sluit die selfoon-eerste webwerf, aanlyn betaalportaal, bespreking- en sorgbestuurstelsel, sosiale bladsye, en opleiding in.",
    },
    {
      title: "Maandelikse koste",
      cards: [
        { title: "Geen vaste maandelikse rekening nie", text: "Niks word vooruit vasgemaak nie" },
        { title: "Honey Badger se deel", text: "In ’n gesprek ooreengekom" },
        { title: "Eienaar se lopende koste", text: "Hang af van hoe jy jou area bestuur" },
      ],
      more: "Geen vaste maandelikse rekening nie — Honey Badger se deel en die eienaar se lopende koste word in ’n gesprek ooreengekom, afhangende van hoe jy jou area bestuur.",
    },
    {
      title: "Wanneer dit verdien",
      intro: "Jy verdien van die eerste betaalde skoonmaak of sorgplan.",
      cards: [
        {
          title: "Van die eerste betaalde werk",
          text: "’n Skoonmaak of ’n sorgplan wat ’n familie betaal",
        },
        {
          title: "Pryse en inkomste",
          text: "Pryse en inkomste hang af van die area wat jy bedien en die sorgplanne wat jy aanbied.",
        },
      ],
      more: "Jy verdien van die eerste betaalde skoonmaak of sorgplan. Pryse en inkomste hang af van die area wat jy bedien en die sorgplanne wat jy aanbied. Dit is nie ’n belofte van inkomste nie.",
    },
    {
      title: "Jou dag",
      badge: "Deeltyds of voltyds",
      cards: [
        { title: "Neem besprekings", text: "Op jou foon" },
        { title: "Beplan begraafplaasbesoeke", text: "Vir jou plaaslike span" },
        { title: "Kyk die foto’s na", text: "Voor, na, en blomme geplaas" },
        { title: "Sorgplanne", text: "En spesiale datums, op koers gehou" },
        { title: "Bemark plaaslik", text: "Op sosiale media" },
      ],
      more: "Neem besprekings op jou foon; beplan begraafplaasbesoeke vir jou plaaslike span; kyk voor-, na- en blomme-geplaas-foto’s na voor jy dit na families stuur; sorg vir gereelde sorgplanne en spesiale datums (verjaarsdae, Moedersdag, Vadersdag, herdenkings, Kersfees); bemark plaaslik op sosiale media. Deeltyds of voltyds, hang van die eienaar af.",
    },
    {
      title: "Wie dit goed doen",
      cards: [
        { title: "Sorgsaam en respekvol", text: "En betroubaar" },
        { title: "Netjiese, waardige werk", text: "Jy is trots daarop" },
        { title: "Georganiseerd", text: "Datums, roetes, en fotokontroles" },
        { title: "Lei ’n klein span", text: "’n Plaaslike sorgspan" },
        { title: "Warm en duidelik", text: "Wanneer jy met families praat" },
      ],
      more: "Sorgsaam, respekvol en betroubaar; trots op netjiese, waardige werk; georganiseerd met datums, roetes en fotokontroles; goed daarmee om ’n klein plaaslike span te lei; warm en duidelik wanneer jy met families praat.",
    },
    {
      title: "Wat jy van Honey Badger kry",
      cards: [
        { title: "Webwerf en betalings", text: "Selfoon-eerste, met ’n aanlyn betaalportaal" },
        {
          title: "Bestuurstelsel",
          text: "Besprekings, begraafplaas- en grafrekords, spanskedules, kwotasies en fakture",
        },
        { title: "Foto en Stuur", text: "Fotoverslae vir families" },
        { title: "Sosiale bladsye", text: "En bemarkingshulp met slim outomatisering" },
        { title: "Opleiding en hulp", text: "Deurlopende hulp en opdaterings" },
      ],
      more: "Selfoon-eerste webwerf en aanlyn betaalportaal; bestuurstelsel vir besprekings, begraafplaas- en grafrekords, spanskedules, kwotasies, fakture, en Foto en Stuur-fotoverslae; sosiale bladsye en bemarkingshulp met slim outomatisering; opleiding, deurlopende hulp, en opdaterings.",
    },
    {
      title: "Jou area",
      badge: "Baie areas regoor Suid-Afrika",
      country: true,
      more: "Baie areas regoor Suid-Afrika.",
    },
    {
      title: "Eerlike risiko’s",
      cards: [
        {
          title: "Besprekings en sorgplanne",
          text: "Inkomste hang af van besprekings en gereelde sorgplanne in jou area",
        },
        {
          title: "Elke besoek",
          text: "Moet netjies en respekvol wees",
        },
        {
          title: "Niks om te begin nie",
          text: "Niks om te begin nie, geen voorraad of vertoonlokaal nodig nie, en Honey Badger hanteer die webwerf, aanlyn betalings, die besprekingstelsel en opdaterings.",
          good: true,
        },
      ],
      more: "Inkomste hang af van besprekings en gereelde sorgplanne in jou area, en elke besoek moet netjies en respekvol wees. Die goeie deel: niks om te begin nie, geen voorraad of vertoonlokaal nodig nie, en Honey Badger hanteer die webwerf, aanlyn betalings, die besprekingstelsel en opdaterings.",
    },
    afNext,
  ],
};
