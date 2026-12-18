import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";
import { salonExample } from "@/lib/businesses/salon-booking";
import { afMonthlyBill, afNext } from "@/lib/businesses/af/shared";

function side(row: typeof salonExample.low) {
  const system = row.salons * row.systemEach;
  const books = row.books * row.booksEach;
  const social = row.social * row.socialEach;
  const ads = row.ads * row.adsEach;
  const setup = row.salons * row.setupEach;
  const training = row.training * row.trainingEach;
  return { system, books, social, ads, setup, training, monthly: system + books + social + ads, once: setup + training };
}
const low = side(salonExample.low);
const high = side(salonExample.high);
const opt = (a: string, b: string, c: string) => [
  { text: a, points: 2 as const },
  { text: b, points: 1 as const },
  { text: c, points: 0 as const },
];

export const salonFitQuestionsAf: readonly FitQuestion[] = [
  { prompt: "Hoe voel jy daaroor om ’n besige salon of haarkapper in te stap en met die eienaar te praat?", options: opt("Ek geniet dit. Ek hou daarvan om nuwe mense te ontmoet", "Ek kan dit doen as ek ’n teks het", "Ek sal liewer nie") },
  { prompt: "Hoe gemaklik is jy om vir iemand te wys hoe ’n toep op ’n foon werk?", options: opt("Baie, ek doen dit heeltyd", "Reg, met ’n bietjie oefening", "Nie gemaklik nie") },
  { prompt: "’n Saloneienaar sê hulle gebruik al ’n papierdagboek en dit werk goed. Wat doen jy?", options: opt("Wys hoe WhatsApp-herinnerings wegbly-afsprake sny en tyd spaar", "Los ’n verkoopblad en gaan", "Stem saam en gaan") },
  { prompt: "’n Stilist sukkel om die besprekingstelsel te gebruik. Wat doen jy?", options: opt("Wys vir hulle stap vir stap met die gids", "Stuur vir hulle die gids", "Sê hulle moet dit self uitwerk") },
  { prompt: "’n Salon sê nie nou nie. Wat doen jy?", options: opt("Volg oor ’n paar weke op", "Probeer nog een keer, dan los ek dit", "Ek gaan aan en kontak hulle nooit weer nie") },
  { prompt: "Hoe voel jy daaroor om vir ’n opstelfooi en ’n maandelikse fooi te vra?", options: opt("Gemaklik, dit is regverdig vir wat hulle kry", "’n Bietjie senuweeagtig, maar ek kan dit doen", "Ek sal liewer nie vir geld vra nie") },
  { prompt: "’n Salon is tevrede met besprekings. Sal jy ook boekhouding of sosiale media aanbied?", options: opt("Ja, ek sal wys hoe dit hulle help groei", "Miskien, as hulle vra", "Nee, ek los dit") },
  { prompt: "Hoe hou jy tred met opvolg en maandelikse betalings?", options: opt("’n Kalender of ’n lys, altyd betyds", "Ek onthou meestal", "Ek vergeet dikwels") },
  { prompt: "Hoeveel ure per week kan jy aan hierdie besigheid gee?", options: opt("Meer as 20", "10 tot 20", "Minder as 10") },
  { prompt: "Hoekom wil jy hierdie besigheid hê?", options: opt("Om my eie inkomste te bou en salonne te help om glad te loop en kliënte te wen", "Vir ekstra geld aan die kant", "Ek is nog nie seker nie") },
];

export const salonBusinessAf: BusinessPageData = {
  kicker: "Jy verkoop dit. Honey Badger stel elke salon op",
  title: "Haarkapper- en skoonheidssalon-bespreking en administrasie",
  lede: "Jy teken salonne en haarkappers aan. Hulle betaal jou. Hul kliënte bespreek gratis.",
  stepsLabel: "Drie stappe",
  testPath: "/business/salon-booking/test",
  interestPath: "/business/salon-booking/interest",
  hero: {
    src: "/shop/16-salon-booking-poster.webp",
    alt: "’n Pers plakkaat vir haarkapper- en skoonheidsbesprekings, met ’n skêr, ’n kalender, en die woorde bespreek, herinner, groei.",
    frame: "poster",
  },
  steps: [
    { label: "Kliënt bespreek op hul foon", icon: "search" },
    { label: "WhatsApp-herinnering aan kliënt en salon", main: true, icon: "chat" },
    { label: "Boeke en sosiale media word hanteer", icon: "chart" },
  ],
  slides: [
    {
      title: "Wat dit is",
      cards: [
        { title: "Jy verkoop dit.", text: "Honey Badger stel elke salon op en ondersteun hulle", strong: true },
        { title: "Een stelsel", text: "Besprekings, herinnerings, boeke en sosiale media" },
        { title: "Op die foon", text: "Kliënte sien oop tye en kansellasies" },
        { title: "Jy verdien", text: "Van elke salon wat jy inteken" },
      ],
      more: "Salonne verloor tyd en geld aan telefoonbesprekings, mense wat nie opdaag nie, laaste-minuut kansellasies en deurmekaar admin. Dit is een stelsel vir haarsalonne, nael- en skoonheidssalonne en haarkappers. Kliënte bespreek op hul fone. WhatsApp-herinnerings gaan na die kliënt en die salon. Die salon kry ook boekhouding, ’n sosiale media-teenwoordigheid en bemarking.",
    },
    {
      title: "Vir wie dit is",
      cards: [
        { title: "Haarsalonne", text: "Stoele, kleur en sny" },
        { title: "Haarkappers", text: "Instappers en vaste kliënte" },
        { title: "Naelsalonne", text: "Afsprake wat die dag vol maak" },
        { title: "Skoonheid en spa’s", text: "Behandelings wat vooruit bespreek word" },
        { title: "Wimpers, wenkbroue, grimering", text: "Kunstenaars wat op afspraak werk" },
        { title: "By die huis", text: "Mobiele en tuis-stiliste" },
      ],
      more: "Hulle kry minder mense wat nie opdaag nie en minder admin, so meer tyd vir kliënte. Dit is alles in een stelsel, in plaas van om vir baie toeppe te betaal. Hul kliënte bespreek gratis.",
    },
    {
      title: "Hoe jy geld maak",
      intro: "Die salonne wat jy inteken, betaal jou. Jy bepaal die pryse.",
      cards: [
        { title: "Opstelfooi", text: "Een keer, vir elke salon" },
        { title: "Maandelikse stelselfooi", text: "Per salon, terwyl hulle dit gebruik" },
        { title: "Boekhouding", text: "’n Maandelikse fooi vir die boeke" },
        { title: "Sosiale media", text: "’n Maandelikse fooi vir plasings en bemarking" },
        { title: "Betaalde advertensies", text: "’n Fooi om dit op te stel en te laat loop" },
        { title: "Opleiding vir personeel", text: "’n Fooi om hul mense op te lei" },
      ],
      more: "Jy verdien wanneer die eerste salon die opstelfooi betaal. Die WhatsApp-herinnerings, boeke en plasings loop met slim outomatisering. Hul kliënte bespreek gratis.",
    },
    {
      title: "Gratis om te begin",
      badge: "Gratis om te begin",
      cards: [
        { title: "’n Demostelsel", text: "Wys die besprekingskerm op ’n foon" },
        { title: "Verkoopblaaie", text: "En ’n kort demofilm" },
        { title: "Verkoopopleiding", text: "Hoe om dit te verkoop" },
        { title: "’n Gids", text: "Jy gebruik dit om elke salon se mense op te lei" },
        { title: "’n Prysgids", text: "Opstel, maandeliks en ekstra fooie" },
        { title: "WhatsApp-herinnerings", text: "Opgestel vir elke salon" },
      ],
      more: "Jy betaal niks om te begin nie.",
    },
    afMonthlyBill,
    {
      title: "Voorbeeldverdienste",
      money: {
        lowLabel: "Laag",
        highLabel: "Hoog",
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
        totalSuffix: "per maand",
        onceOff: {
          heading: "Eenmalige opstel",
          lowLabel: "Laag",
          highLabel: "Hoog",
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
        foot: "Voor koste.",
        more: `Die lae voorbeeld is ${formatRand(low.monthly)} per maand en ${formatRand(low.once)} eenmalig. Die hoë voorbeeld is ${formatRand(high.monthly)} per maand en ${formatRand(high.once)} eenmalig. Slegs ’n voorbeeld, nie ’n belofte nie.`,
      },
    },
    {
      title: "Jou dag",
      badge: "Deeltyds of voltyds",
      cards: [
        { title: "Teken hulle aan", text: "Nuwe salonne, en kry hulle aan die gang" },
        { title: "Lei die mense op", text: "Op die besprekingstelsel" },
        { title: "Kyk in", text: "Hou salonne tevrede, een keer ’n maand" },
        { title: "Verkoop die ekstras", text: "Boekhouding, sosiale media en advertensies" },
        { title: "Kry die fooie in", text: "En volg op wanneer dit verskuldig is" },
      ],
      more: "Hoe vol die dag is, hang van jou af.",
    },
    {
      title: "Wie dit goed doen",
      cards: [
        { title: "Maklik met eienaars", text: "Besige salon- en haarkappereienaars" },
        { title: "Reg met ’n foon", text: "Jy kan wys hoe die toep werk" },
        { title: "Hou aan", text: "’n Nee is nie die einde nie" },
        { title: "Hou tred", text: "Opvolg en maandelikse betalings" },
        { title: "Geduldig", text: "Jy verduidelik in gewone woorde" },
      ],
      more: "Jy doen goed as dit maklik is om met besige eienaars te praat, jy gemaklik is om dinge op ’n foon te wys, en jy geduldig is.",
    },
    {
      title: "Wat jy van Honey Badger kry",
      cards: [
        { title: "Die besprekingstelsel", text: "Gebou en op datum gehou" },
        { title: "WhatsApp-herinnerings", text: "Vir kliënte en vir die salon" },
        { title: "Die boeke", text: "’n Boekhoudingstelsel vir elke salon" },
        { title: "Sosiale media", text: "En die bemarkingsgereedskap" },
        { title: "Verkoopopleiding", text: "En ’n demo om te wys" },
        { title: "Hulp en regstellings", text: "Wanneer iets aandag nodig het" },
      ],
      more: "Honey Badger bou die besprekingstelsel, stel die WhatsApp-herinnerings op, gee elke salon ’n boekhoudingstelsel en die sosiale media-gereedskap. Die herinnerings, boeke en plasings loop met slim outomatisering.",
    },
    {
      title: "Baie eienaars",
      more: "Baie mense kan dit verkoop. Enigeen kan aan enige salon verkoop. Daar is nie ’n dorp wat aan een mens behoort nie.",
    },
    {
      title: "Eerlike risiko’s",
      cards: [
        { title: "Eers salonne", text: "Inkomste hang af van hoeveel salonne jy inteken" },
        {
          title: "Geen tegniese werk vir jou nie",
          text: "Honey Badger stel elke besprekingstelsel en die WhatsApp-herinnerings op, laat die boeke en sosiale media-gereedskap loop, en hou alles op datum en veilig",
          good: true,
        },
      ],
      more: "As jy nie salonne inteken nie, is daar minder om te verdien. Die goeie deel: daar is geen tegniese werk vir jou nie.",
    },
    afNext,
  ],
};
