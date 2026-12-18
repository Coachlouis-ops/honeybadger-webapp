import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";
import { birdiebookExample } from "@/lib/businesses/birdiebook";
import { afNext } from "@/lib/businesses/af/shared";

const lowY = birdiebookExample.lowGolfers * birdiebookExample.fee;
const highY = birdiebookExample.highGolfers * birdiebookExample.fee;
const opt = (a: string, b: string, c: string) => [
  { text: a, points: 2 as const },
  { text: b, points: 1 as const },
  { text: c, points: 0 as const },
];

export const birdiebookFitQuestionsAf: readonly FitQuestion[] = [
  { prompt: "Hoe lief is jy vir gholf en hoeveel tyd bring jy by gholfspelers deur?", options: opt("Baie, ek speel en ek ken baie gholfspelers", "Ek speel nou en dan", "Nie rêrig nie") },
  { prompt: "’n Gholfspeler vra hoekom hulle R50 per jaar moet betaal. Wat sê jy?", options: opt("Wys hoe dit wys waar hulle slae verloor, sodat hulle weet wat om te oefen, vir minder as ’n pakkie balle", "Sê almal gebruik dit", "Sê dit is gratis sodat hulle dit aflaai") },
  { prompt: "Hoe gemaklik is jy met fone, toeppe en sosiale media?", options: opt("Baie, ek gebruik dit elke dag", "Reg, ek sal leer", "Glad nie") },
  { prompt: "Hoe sal jy gholfspelers kry om Birdiebook af te laai?", options: opt("’n Plan: gholfdae, klubkennisgewingborde, gholfgroepe en gereelde sosiale plasings", "Plaas nou en dan daaroor", "Wag dat gholfspelers dit kry") },
  { prompt: "Na die eerste maand het net 50 gholfspelers betaal. Wat doen jy?", options: opt("Hou aan bemark, besoek elke week meer klubs en groepe", "Stadiger en wag ’n bietjie", "Gee op") },
  { prompt: "’n Gholfspeler los ’n slegte resensie oor ’n funksie wat kort. Wat doen jy?", options: opt("Bedank hulle, antwoord vriendelik en gee die idee aan Honey Badger", "Ignoreer dit en hoop dit raak begrawe", "Stru met hulle") },
  { prompt: "Hoe hou jy tred met aflaaie, hernuwings en vrae?", options: opt("Ek kyk elke week na die winkelgetalle en ’n lys", "Ek onthou meestal", "Ek vergeet dikwels") },
  { prompt: "Hernuwingstyd kom en party gholfspelers hernu dalk nie. Wat doen jy?", options: opt("Herinner hulle aan wat hulle gekry het en deel nuwe funksies voor hernuwing", "Hoop hulle hernu self", "Niks, dit is uit my hande") },
  { prompt: "Hoeveel ure per week kan jy aan Birdiebook gee?", options: opt("Meer as 20", "10 tot 20", "Minder as 10") },
  { prompt: "Hoekom wil jy Birdiebook besit?", options: opt("Om ’n regte gholfbesigheid te bou wat gholfspelers help verbeter, en dit saam met Honey Badger te laat groei", "Ek wil ekstra geld aan die kant hê", "Om vinnig ryk te word sonder werk") },
];

export const birdiebookBusinessAf: BusinessPageData = {
  kicker: "1 eienaar net",
  title: "Birdiebook",
  lede: "Jy besit die gholftoep. Gholfspelers betaal R50 per jaar. Honey Badger stel dit op.",
  stepsLabel: "Drie stappe",
  testPath: "/business/birdiebook/test",
  interestPath: "/business/birdiebook/interest",
  mark: { src: "/shop/15-birdiebook-icon.webp", alt: "Birdiebook" },
  hero: {
    src: "/shop/15-birdiebook-poster.webp",
    alt: "Birdiebook: sien waar jy slae verloor",
    frame: "poster",
  },
  steps: [
    { label: "Teken jou ronde aan", icon: "lead" },
    { label: "Sien waar jy slae verloor", main: true, icon: "chart" },
    { label: "Oefen en klim die matchplay-leer", icon: "paid" },
  ],
  slides: [
    {
      title: "Visie en missie",
      cards: [
        { title: "Jy besit Birdiebook.", text: "Honey Badger stel dit op en ondersteun jou", strong: true },
        { title: "Waar slae gaan", text: "’n Voordeel vir elke deel van die spel" },
        { title: "Speel alleen", text: "’n Matchplay-leer om te klim" },
        { title: "1 eienaar net", text: "Sodra dit verkoop is, is dit weg" },
      ],
      more: "Die meeste gholfspelers kry net een voordeelgetal, so hulle weet nie wat om te oefen nie. Birdiebook wys presies waar die slae verlore gaan, met ’n aparte voordeel vir dryf, aanpak, kortspel, sand en put, plus ’n solo matchplay-leer. Jy is die enigste eienaar. Gholfspelers betaal R50 per jaar.",
    },
    {
      title: "Vir wie dit is",
      cards: [
        { title: "Elke week", text: "Klubgholfspelers wat gereeld speel" },
        { title: "Wil verbeter", text: "Middel- en hoë voordele, sonder ’n afrigter" },
        { title: "Speel alleen", text: "’n Matchplay-spel as daar nie ’n maat is nie" },
        { title: "Leer", text: "Juniors en studente" },
        { title: "Naweke", text: "Sosiale gholfspelers" },
        { title: "Beveel dit aan", text: "Gholfklubs en afrigters" },
      ],
      more: "Gholfspelers sien waar hul slae gaan en wat om te oefen, sonder om vir ’n afrigter te betaal. Dit kos minder as ’n pakkie gholfballe per jaar.",
    },
    {
      title: "Hoe jy geld maak",
      intro: "Daar is een manier om te verdien. Die bedrae is voor die toepwinkel se deel.",
      cards: [
        { title: "R50 per jaar", text: "Elke gholfspeler betaal in die toep" },
        { title: "Dit hernu", text: "Die jaarlikse fooi gaan vanself aan" },
        { title: "Dit kom na jou", text: "Dit is die enigste manier waarop jy verdien" },
      ],
      more: "Gholfspelers betaal R50 per jaar in die toep, en dit hernu outomaties. Daardie geld kom na jou. Die bedrae is voor die toepwinkel se deel.",
    },
    {
      title: "Die toep is gratis",
      badge: "Jy betaal die winkelkoste",
      cards: [
        { title: "Lewendig op albei fone", text: "Android en iPhone, deur Honey Badger" },
        { title: "Winkelinskrywings", text: "Die ikoon, prente en woorde" },
        { title: "Die R50-fooi", text: "Opgestel as ’n jaarlikse intekening" },
        { title: "Opleiding", text: "Hoe om Birdiebook te bestuur" },
        { title: "Toep-opgraderings", text: "Nuwe weergawes wanneer dit gereed is" },
        { title: "Tegniese hulp", text: "Honey Badger bly by jou" },
      ],
      more: "Die toep is gratis vir jou. Jy betaal net die winkelkoste: Google $25 een keer, en Apple $99 per jaar.",
    },
    {
      title: "Lopende koste",
      cards: [
        { title: "’n Houbedrag", text: "Jy betaal Honey Badger, soos julle ooreenkom" },
        { title: "Apple $99 per jaar", text: "Die jaarlikse winkelkoste" },
      ],
      more: "Jou lopende koste is ’n houbedrag aan Honey Badger, plus Apple se $99 per jaar.",
    },
    {
      title: "Voorbeeldverdienste",
      money: {
        periodHeading: "Elke jaar",
        lowLabel: "Laag",
        highLabel: "Hoog",
        lowSegments: [{ amount: lowY, tone: "purple" }],
        highSegments: [{ amount: highY, tone: "purple" }],
        lowTotal: lowY,
        highTotal: highY,
        totalSuffix: "per jaar",
        foot: "Voor die toepwinkel se deel en die houbedrag.",
        more: `Die lae voorbeeld is ${birdiebookExample.lowGolfers.toLocaleString("en-ZA")} gholfspelers teen ${formatRand(birdiebookExample.fee)} per jaar, ${formatRand(lowY)} per jaar. Die hoë voorbeeld is ${birdiebookExample.highGolfers.toLocaleString("en-ZA")} gholfspelers, ${formatRand(highY)} per jaar. Slegs ’n voorbeeld, nie ’n belofte nie.`,
      },
    },
    {
      title: "Jou dag",
      badge: "Deeltyds of voltyds",
      cards: [
        { title: "Bemark dit", text: "By gholfklubs en in gholfgroepe" },
        { title: "Plaas opdaterings", text: "Gholfwenke en nuus oor die toep" },
        { title: "Antwoord vrae", text: "Van gholfspelers wat dit gebruik" },
        { title: "Kyk na resensies", text: "Gee idees aan Honey Badger" },
        { title: "Kyk na die winkels", text: "Aflaaie en hernuwings" },
      ],
      more: "Jy bemark Birdiebook, plaas wenke, antwoord vrae, kyk na resensies, en kyk na aflaaie en hernuwings.",
    },
    {
      title: "Pas ek?",
      cards: [
        { title: "Jy is lief vir gholf", text: "Jy ken gholfspelers" },
        { title: "Reg met ’n foon", text: "Toeppe en sosiale media" },
        { title: "Hou aan bemark", text: "Jy gee nie op nie" },
        { title: "Hou tred", text: "Aflaaie, hernuwings en vrae" },
        { title: "Dink groot", text: "Jy wil hê Birdiebook moet groei" },
      ],
      more: "Jy doen goed as jy lief is vir gholf, gemaklik is met fone en sosiale media, en aanhou bemark.",
    },
    {
      title: "Wat jy van Honey Badger kry",
      cards: [
        { title: "Die toep", text: "Gebou en op datum gehou" },
        { title: "Winkelinskrywings", text: "Honey Badger hanteer dit" },
        { title: "Die R50-fooi", text: "Opgestel in die winkels" },
        { title: "Opleiding", text: "Hoe om Birdiebook te bestuur" },
        { title: "Hulp en regstellings", text: "Wanneer iets aandag nodig het" },
        { title: "Opgraderings", text: "Nuwe funksies wanneer dit gereed is" },
      ],
      more: "Honey Badger bou die toep, hanteer die winkelinskrywings, stel die R50-intekening op, lei jou op, en stuur opgraderings.",
    },
    {
      title: "1 eienaar net",
      badge: "1 eienaar net",
      country: true,
      more: "Een mens besit en bestuur Birdiebook. Sodra dit verkoop is, is dit weg.",
    },
    {
      title: "Eerlike risiko’s",
      cards: [
        { title: "Eers gholfspelers", text: "Inkomste hang af van hoeveel gholfspelers betaal" },
        { title: "Jy is die enigste Birdiebook-eienaar", text: "Honey Badger staan agter jou", good: true },
      ],
      more: "As gholfspelers nie betaal nie, is daar minder om te verdien. Die goeie deel: jy is die enigste Birdiebook-eienaar, met Honey Badger agter jou.",
    },
    afNext,
  ],
};
