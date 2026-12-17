import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";
import { sluberExample } from "@/lib/businesses/sluber";
import { afNext } from "@/lib/businesses/af/shared";

const lowM = sluberExample.low.providers * sluberExample.providerFee;
const highM = sluberExample.high.providers * sluberExample.providerFee;
const lowO = sluberExample.low.downloads * sluberExample.downloadFee;
const highO = sluberExample.high.downloads * sluberExample.downloadFee;
const opt = (a: string, b: string, c: string) => [
  { text: a, points: 2 as const },
  { text: b, points: 1 as const },
  { text: c, points: 0 as const },
];

export const sluberFitQuestionsAf: readonly FitQuestion[] = [
  { prompt: "Hoe maklik is dit vir jou om met besigheidseienaars te praat wat jy nie ken nie?", options: opt("Maklik, ek geniet dit", "Reg sodra ek aan die gang kom", "Ek sal liewer nie") },
  { prompt: "’n Loodgieter vra hoekom hulle R99 per maand moet betaal. Wat sê jy?", options: opt("Wys hoe mense naby hulle die oomblik kry wanneer hulle hulp nodig het, sodat hulle werk kry sonder advertensies", "Sê almal sluit aan", "Gee dit gratis sodat hulle aansluit") },
  { prompt: "Hoe gemaklik is jy met fone, toeppe en ’n eenvoudige beheerpaneel?", options: opt("Baie, ek gebruik dit elke dag", "Reg, ek sal leer", "Glad nie") },
  { prompt: "Gebruikers kla oor ’n verskaffer wat aanhou laat opdaag. Wat doen jy?", options: opt("Kyk na die resensies, waarsku die verskaffer, en haal hulle af as dit aangaan", "Stuur ’n boodskap en hoop dit stop", "Los dit, hulle betaal hul intekening") },
  { prompt: "Hoe sal jy mense in jou area kry om Sluber af te laai?", options: opt("’n Plan: sosiale plasings, plaaslike groepe, pamflette en vra verskaffers om dit te deel", "Plaas nou en dan daaroor", "Wag dat mense dit kry") },
  { prompt: "Na die eerste maand het net 20 verskaffers aangesluit. Wat doen jy?", options: opt("Hou aan bemark, volg op en teken elke week meer aan", "Stadiger en wag ’n bietjie", "Gee op") },
  { prompt: "Hoe hou jy tred met intekeninge, betalings en vrae?", options: opt("Ek kyk elke dag na die getalle en ’n lys", "Ek onthou meestal", "Ek vergeet dikwels") },
  { prompt: "’n Nuwe verskaffer wil aansluit. Gaan jy hulle eers na?", options: opt("Ja, ek kyk hul besonderhede na voor hulle lewendig gaan", "Net as iets verkeerd lyk", "Nee, enigeen kan aansluit") },
  { prompt: "Hoeveel ure per week kan jy aan Sluber gee?", options: opt("Meer as 20", "10 tot 20", "Minder as 10") },
  { prompt: "Hoekom wil jy Sluber besit?", options: opt("Om ’n regte plaaslike besigheid te bou wat mense help om vinnig hulp te kry, en dit saam met Honey Badger te laat groei", "Ek wil ekstra geld aan die kant hê", "Om vinnig ryk te word sonder werk") },
];

export const sluberBusinessAf: BusinessPageData = {
  kicker: "1 eienaar net",
  title: "Sluber",
  lede: "Dit werk soos Uber, maar vir dienste. Jy besit dit en jy bestuur dit.",
  stepsLabel: "Drie stappe",
  testPath: "/business/sluber/test",
  interestPath: "/business/sluber/interest",
  hero: {
    src: "/shop/11-sluber-poster.webp",
    alt: "Sluber: plaaslike hulp naby",
    frame: "poster",
  },
  steps: [
    { label: "Kies die diens wat jy nodig het", icon: "search" },
    { label: "Verskaffers naby, die naaste eerste", main: true, icon: "lead" },
    { label: "Kies die eerste een wat antwoord", icon: "paid" },
  ],
  slides: [
    {
      title: "Visie en missie",
      cards: [
        { title: "Jy besit Sluber.", text: "Honey Badger stel dit op en ondersteun jou", strong: true },
        { title: "Visie", text: "Mense kry hulp naby die oomblik wat hulle dit nodig het" },
        { title: "Missie", text: "Jy bestuur die toep. Verskaffers kry werk sonder advertensies" },
        { title: "1 eienaar net", text: "Sodra dit verkoop is, is dit weg" },
      ],
      more: "Mense bel rond, wag vir terugbel, en weet nie wie naby en beskikbaar is nie. Sluber werk soos Uber, maar vir dienste. Iemand kies die diens. Die versoek gaan na verskaffers wat aangesluit het, eers die naastes. Hulle kies die eerste een wat antwoord. Jy is die enigste eienaar.",
    },
    {
      title: "Vir wie dit is",
      cards: [
        { title: "Enige diens", text: "Van hospitale en noodpadhulp tot hondeuitlaters" },
        { title: "Mense wat aflaai", text: "Hulle kies ’n diens wanneer hulle hulp nodig het" },
        { title: "Verskaffers wat registreer", text: "Hulle kry die versoek, die naaste eerste" },
        { title: "Die eerste antwoord", text: "Die persoon kies die eerste verskaffer wat antwoord" },
      ],
      more: "Twee kante sluit aan. Mense laai die toep af. Diensverskaffers registreer. Dit kan enige denkbare diens wees. Mense naby kry ’n verskaffer die oomblik wat hulle hulp nodig het.",
    },
    {
      title: "Hoe jy geld maak",
      intro: "Daar is twee maniere om te verdien. Jy verdien van die eerste aflaai of die eerste verskaffer wat inteken.",
      cards: [
        { title: "R29 eenmalig", text: "’n Aflaaifooi van elke mens wat die toep kry" },
        { title: "R99 per maand", text: "’n Intekening van elke geregistreerde verskaffer" },
      ],
      more: "Gebruikers betaal R29 een keer wanneer hulle Sluber aflaai. Geregistreerde verskaffers betaal R99 per maand. Daar is geen ander manier om te verdien nie.",
    },
    {
      title: "Niks om te begin nie",
      badge: "Geen groot eenmalige prys nie",
      cards: [
        { title: "Die toep is lewendig", text: "Op Android en iPhone" },
        { title: "Jou beheerpaneel", text: "Waar jy die getalle sien" },
        { title: "Verskaffer-intekening", text: "En die kontrole voor hulle lewendig gaan" },
        { title: "Betalings", text: "Opgestel vir aflaaie en intekeninge" },
        { title: "Opleiding", text: "Hoe om Sluber te bestuur" },
        { title: "Deurlopende hulp", text: "Honey Badger bly by jou" },
      ],
      more: "Daar is nie ’n groot eenmalige prys nie. Jy betaal Honey Badger ’n houbedrag wat groei soos die besigheid groei. Ingesluit: die Sluber-toep op Android en iPhone, jou beheerpaneel, verskaffer-intekening en kontrole, betalings, opleiding, en deurlopende hulp.",
    },
    {
      title: "Maandelikse koste",
      cards: [
        { title: "Gasheer", text: "Die koste om die toep aanlyn te hou" },
        { title: "Toepwinkelkoste", text: "Die winkels se deel van wat mense betaal" },
        { title: "’n Groeiende houbedrag", text: "Wat jy aan Honey Badger betaal soos Sluber groei" },
      ],
      more: "Jou maandelikse koste is gasheer en die toepwinkelkoste, plus die Honey Badger-houbedrag. Die houbedrag groei soos die besigheid groei.",
    },
    {
      title: "Voorbeeldverdienste",
      money: {
        lowLabel: "Laag",
        highLabel: "Hoog",
        lowSegments: [{ amount: lowM, tone: "purple" }],
        highSegments: [{ amount: highM, tone: "purple" }],
        lowTotal: lowM,
        highTotal: highM,
        totalSuffix: "per maand",
        onceOff: {
          heading: "Eenmalige aflaaie",
          lowLabel: "Laag",
          highLabel: "Hoog",
          low: lowO,
          high: highO,
        },
        foot: "Voor die toepwinkel se deel, gasheer en die houbedrag.",
        more: `Die lae voorbeeld is ${sluberExample.low.providers} verskaffers teen ${formatRand(sluberExample.providerFee)} per maand, ${formatRand(lowM)} per maand, plus ${sluberExample.low.downloads} aflaaie teen ${formatRand(sluberExample.downloadFee)}, ${formatRand(lowO)} eenmalig. Die hoë voorbeeld is ${sluberExample.high.providers.toLocaleString("en-ZA")} verskaffers, ${formatRand(highM)} per maand, plus ${sluberExample.high.downloads.toLocaleString("en-ZA")} aflaaie, ${formatRand(highO)} eenmalig. Slegs ’n voorbeeld, nie ’n belofte nie.`,
      },
    },
    {
      title: "Jou dag",
      badge: "Deeltyds of voltyds",
      cards: [
        { title: "Teken verskaffers aan", text: "En kyk hulle na voor hulle lewendig gaan" },
        { title: "Bemark die toep", text: "Sodat mense dit aflaai" },
        { title: "Antwoord vrae", text: "Van gebruikers en verskaffers" },
        { title: "Kyk na resensies", text: "Haal ’n verskaffer af wat aanhou teleurstel" },
        { title: "Kyk na die getalle", text: "In jou beheerpaneel" },
        { title: "Voeg dienste by", text: "Nuwe soorte werk, en nuwe areas" },
      ],
      more: "Jy teken verskaffers aan en kyk hulle na, bemark Sluber, antwoord vrae, kyk na resensies, kyk na die getalle, en voeg nuwe dienste en areas by.",
    },
    {
      title: "Pas ek?",
      cards: [
        { title: "Maklik met eienaars", text: "Jy hou daarvan om met besigheidseienaars te praat" },
        { title: "Reg met fone", text: "Toeppe en ’n eenvoudige beheerpaneel" },
        { title: "Hou tred", text: "Intekeninge, betalings en vrae" },
        { title: "Regverdig maar ferm", text: "Slegte diens bly nie" },
        { title: "Hou aan bemark", text: "Jy gee nie op nie" },
        { title: "Dink groot", text: "Jy wil hê Sluber moet groei" },
      ],
      more: "Jy doen goed as dit maklik is om met eienaars te praat, jy gemaklik is met fone, jy georganiseerd bly, en jy aanhou bemark.",
    },
    {
      title: "Wat jy van Honey Badger kry",
      cards: [
        { title: "Die toep", text: "Gebou en op datum gehou" },
        { title: "Toepwinkel-inskrywings", text: "Honey Badger hanteer dit" },
        { title: "Jou beheerpaneel", text: "Waar jy die getalle bestuur" },
        { title: "Betalings", text: "Opgestel vir aflaaie en intekeninge" },
        { title: "Opleiding", text: "Hoe om Sluber te bestuur" },
        { title: "Hulp en regstellings", text: "Wanneer iets aandag nodig het" },
      ],
      more: "Honey Badger bou die toep, hanteer die winkelinskrywings, gee jou die beheerpaneel, stel betalings op, lei jou op, en help as iets reggemaak moet word.",
    },
    {
      title: "1 eienaar net",
      badge: "1 eienaar net",
      country: true,
      more: "Een mens besit en bestuur Sluber. Sodra dit verkoop is, is dit weg. Niemand anders kry hierdie besigheid nie.",
    },
    {
      title: "Eerlike risiko’s",
      cards: [
        { title: "Eers verskaffers", text: "Inkomste hang af van hoeveel verskaffers aansluit" },
        { title: "Mense moet daarvan hoor", text: "Hulle moet weet Sluber bestaan voor hulle dit aflaai" },
        { title: "Jy is die enigste Sluber-eienaar", text: "Honey Badger staan agter jou", good: true },
      ],
      more: "As verskaffers nie aansluit nie, is daar minder om te verdien. Mense moet ook van die toep hoor. Die goeie deel: jy is die enigste Sluber-eienaar, met Honey Badger agter jou.",
    },
    afNext,
  ],
};
