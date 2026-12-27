import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";
import { companyExample } from "@/lib/businesses/company-management";
import { afMonthlyBill, afNext } from "@/lib/businesses/af/shared";

const lowM = companyExample.low.companies * companyExample.low.monthlyEach;
const highM = companyExample.high.companies * companyExample.high.monthlyEach;
const lowO = companyExample.low.companies * companyExample.low.setupEach;
const highO = companyExample.high.companies * companyExample.high.setupEach;

export const companyFitQuestionsAf: readonly FitQuestion[] = [
  {
    prompt: "Hoe voel jy daaroor om ’n besigheidseienaar te bel, te e-pos of te WhatsApp wat jy nog nooit ontmoet het nie?",
    options: [
      { text: "Ek geniet dit. Ek hou daarvan om met nuwe mense te praat", points: 2 },
      { text: "Ek kan dit doen as ek ’n teks het", points: 1 },
      { text: "Ek sal liewer nie", points: 0 },
    ],
  },
  {
    prompt: "’n Maatskappy-eienaar sê nie nou nie. Wat doen jy?",
    options: [
      { text: "Volg oor ’n paar weke op", points: 2 },
      { text: "Probeer nog een keer, dan los ek dit", points: 1 },
      { text: "Ek gaan aan en kontak hulle nooit weer nie", points: 0 },
    ],
  },
  {
    prompt: "Hoe goed weet jy hoe ’n besigheid loop, van ’n navraag tot ’n faktuur?",
    options: [
      { text: "Baie goed. Ek het in een gewerk of een bestuur", points: 2 },
      { text: "Ek het ’n idee", points: 1 },
      { text: "Nie rêrig nie", points: 0 },
    ],
  },
  {
    prompt: "’n Eienaar vertel jou van hul probleme. Wat doen jy?",
    options: [
      { text: "Luister en vra eers vrae", points: 2 },
      { text: "Luister ’n bietjie, dan wys ek die stelsel", points: 1 },
      { text: "Ek spring dadelik na my verkoopspraatjie", points: 0 },
    ],
  },
  {
    prompt: "Hoe voel jy daaroor om ’n maatskappy vir ’n opstelfooi en ’n maandelikse fooi te vra?",
    options: [
      { text: "Gemaklik. Dit is regverdig vir wat hulle kry", points: 2 },
      { text: "’n Bietjie senuweeagtig, maar ek kan dit doen", points: 1 },
      { text: "Ek sal liewer nie vir geld vra nie", points: 0 },
    ],
  },
  {
    prompt: "Hoe hou jy tred met opvolg?",
    options: [
      { text: "’n Kalender of ’n lys, altyd betyds", points: 2 },
      { text: "Ek onthou meestal", points: 1 },
      { text: "Ek vergeet dikwels", points: 0 },
    ],
  },
  {
    prompt: "Hoeveel ure per week kan jy aan hierdie besigheid gee?",
    options: [
      { text: "Meer as 20", points: 2 },
      { text: "10 tot 20", points: 1 },
      { text: "Minder as 10", points: 0 },
    ],
  },
  {
    prompt: "Maatskappye kan lank neem om te besluit. Jou eerste maand bring geen nuwe kliënte nie. Wat doen jy?",
    options: [
      { text: "Ek hou aan. Dit is normaal", points: 2 },
      { text: "Ek worry, maar ek gaan aan", points: 1 },
      { text: "Ek gee op", points: 0 },
    ],
  },
  {
    prompt: "Hoe gemaklik is jy om ’n demo op ’n foon of skootrekenaar aan ’n eienaar te wys?",
    options: [
      { text: "Baie gemaklik", points: 2 },
      { text: "Reg met ’n bietjie oefening", points: 1 },
      { text: "Nie gemaklik nie", points: 0 },
    ],
  },
  {
    prompt: "Hoekom wil jy hierdie besigheid hê?",
    options: [
      { text: "Om my eie inkomste te bou deur aan besighede te verkoop", points: 2 },
      { text: "Vir ekstra geld aan die kant", points: 1 },
      { text: "Ek is nog nie seker nie", points: 0 },
    ],
  },
];

export const companyBusinessAf: BusinessPageData = {
  kicker: "Jy verkoop dit. Ons kyk na die kliënte",
  title: "Maatskappybestuurstelsel",
  lede: "Jy verkoop een selfoon-eerste stelsel aan maatskappye. Honey Badger stel dit op, laai hul besonderhede, lei hul mense op, en help as hulle vasval.",
  stepsLabel: "Drie stappe",
  testPath: "/business/company-management-system/test",
  interestPath: "/business/company-management-system/interest",
  hero: {
    src: "/shop/02-company-management-600.webp",
    alt: "’n Donker skerm vir navrae, kwotasies, fakture, voorraad, besoeke, verkope en kontantvloei, langs ’n persoon in ’n pak.",
    frame: "shop",
  },
  steps: [
    { label: "Navraag", icon: "lead" },
    { label: "Verkoop en voorraad", hint: "Die werk in die middel", main: true, icon: "box" },
    { label: "Faktuur en betaal", icon: "paid" },
  ],
  slides: [
    {
      title: "Wat dit is",
      cards: [
        { title: "Jy verkoop. Ons stel op en kyk na jou kliënte.", text: "Jy doen nie die tegniese werk nie", strong: true },
        { title: "Een stelsel", text: "Navraag, kwotasie, verkoop, voorraad, faktuur, betaal" },
        { title: "Op die foon", text: "Die eienaar sien die hele besigheid" },
        { title: "Slim outomatisering", text: "Die herhalende stappe word hanteer" },
      ],
      more: "Maatskappye loop dikwels op sigblaaie, boodskappe en papier. Navrae raak weg, en die eienaar kan nie sien hoe dit gaan nie. Hierdie stelsel hou daardie werk op een plek, van die eerste navraag tot die faktuur betaal is. Jy verkoop dit. Honey Badger stel dit op en kyk na jou kliënte.",
    },
    {
      title: "Vir wie dit is",
      cards: [
        { title: "Klein en medium maatskappye", text: "Hulle wil minder gemors en meer tyd hê" },
        { title: "Groepe en takke", text: "Meer as een tak of handelsmerk, een kyk" },
        { title: "Besige spanne met voorraad", text: "Winkels, groothandelaars, fabrieke, diensmaatskappye" },
      ],
      more: "Hierdie maatskappye wil tyd spaar, ophou om navrae en geld te verloor, en die hele besigheid op die foon sien. Jy kry hulle en wys vir hulle die stelsel.",
    },
    {
      title: "Hoe jy geld maak",
      intro: "Die maatskappye wat jy inteken, betaal jou. Jy kies wat jy aanbied, en jy bepaal die pryse.",
      cards: [
        { title: "Eenmalige opstelfooi", text: "Wanneer ’n maatskappy begin" },
        { title: "Maandelikse fooi", text: "Per maatskappy, tak of gebruiker" },
        { title: "Opleiding vir personeel", text: "Per sessie" },
        { title: "Laai hul data", text: "Kliënte, voorraad en pryse" },
        { title: "Ekstra verslae en veranderinge", text: "Wanneer hulle meer vra" },
        { title: "Hulpooreenkoms", text: "Hulp as hulle vasval" },
      ],
      more: "Jy kan enige mengsel hiervan aanbied. Jy bepaal die pryse. Jy verdien wanneer die eerste maatskappy die stelsel begin gebruik.",
    },
    {
      title: "Gratis om te begin",
      badge: "Gratis om te begin",
      cards: [
        { title: "Gereed om te verkoop", text: "Die maatskappystelsel is ingesluit" },
        { title: "’n Demo", text: "Wys dit op ’n foon of skootrekenaar" },
        { title: "Jou eie stelsel", text: "Bestuur jou verkope en jou kliënte" },
      ],
      more: "Jy betaal niks om te begin nie. Jy kry die stelsel gereed om te verkoop, ’n demo om aan maatskappye te wys, en jou eie bestuurstelsel. Daar is geen webwerf en geen sosiale bladsye in hierdie een nie. Geen begin koste, geen kapitaal benodig, geen vaste kontrak fooie.",
    },
    afMonthlyBill,
    {
      title: "Voorbeeldverdienste",
      money: {
        lowLabel: "Lae voorbeeld",
        highLabel: "Hoë voorbeeld",
        lowSegments: [{ amount: lowM, tone: "purple" }],
        highSegments: [{ amount: highM, tone: "purple" }],
        lowTotal: lowM,
        highTotal: highM,
        totalSuffix: "per maand",
        onceOff: {
          heading: "Eenmalige opstel, apart van die maandelikse bedrag",
          lowLabel: "Lae opstel",
          highLabel: "Hoë opstel",
          low: lowO,
          high: highO,
        },
        foot: "Voor koste. Opleiding, data laai, ekstras en hulp kom bo-op.",
        more: `Die lae voorbeeld is ${companyExample.low.companies} maatskappye teen ${formatRand(companyExample.low.monthlyEach)} per maand (${formatRand(lowM)} per maand), plus opstel van ${companyExample.low.companies} keer ${formatRand(companyExample.low.setupEach)} (${formatRand(lowO)} eenmalig). Die hoë voorbeeld is ${companyExample.high.companies} maatskappye teen ${formatRand(companyExample.high.monthlyEach)} per maand (${formatRand(highM)} per maand), plus opstel van ${companyExample.high.companies} keer ${formatRand(companyExample.high.setupEach)} (${formatRand(highO)} eenmalig). Hierdie bedrae is voor koste. Slegs ’n voorbeeld, nie ’n belofte nie.`,
      },
    },
    {
      title: "Jou dag",
      badge: "Deeltyds of voltyds",
      cards: [
        { title: "Kry maatskappye", text: "Wys vir hulle die demo" },
        { title: "Sit by hulle", text: "Stem saam oor wat hulle nodig het" },
        { title: "Kyk na jou eie stelsel", text: "Jou verkope en jou kliënte" },
      ],
      more: "Hoe vol die dag is, hang van jou af. Jy stel nie die stelsel op nie en jy lei nie hul mense op nie. Honey Badger doen dit.",
    },
    {
      title: "Wie dit goed doen",
      cards: [
        { title: "Hou van verkoop", text: "Praat graag met eienaars" },
        { title: "Ken ’n besigheid", text: "Van ’n navraag tot ’n faktuur" },
        { title: "Luister", text: "Hoor hoe ’n eienaar se dag regtig lyk" },
        { title: "Hou aan", text: "’n Nee is nie die einde nie" },
        { title: "Volg op", text: "Georganiseerd, en betyds" },
        { title: "Vra ’n regverdige fooi", text: "Gemaklik om oor prys te praat" },
      ],
      more: "Jy doen goed as jy daarvan hou om aan eienaars te verkoop, jy verstaan hoe ’n maatskappy loop, en jy volg op wanneer jy gesê het jy sal.",
    },
    {
      title: "Wat jy van Honey Badger kry",
      cards: [
        { title: "Opstel en laai", text: "Elke maatskappy se besonderhede gaan in" },
        { title: "Opleiding vir personeel", text: "Honey Badger lei hul mense op" },
        { title: "Hulp vir jou kliënte", text: "As hulle vasval" },
        { title: "Hulp vir jou", text: "Opleiding en iemand om te vra" },
        { title: "Opdaterings", text: "Onderhoud is ingesluit" },
        { title: "Verkooppakket", text: "Notas en bemarkingshulp met slim outomatisering" },
      ],
      more: "Jy verkoop. Honey Badger lewer. Hulle stel die stelsel op, laai die besonderhede, lei die mense op, en help jou kliënte. Jy kry ook opleiding, hulp, opdaterings en bemarkingshulp met slim outomatisering.",
    },
    {
      title: "Baie eienaars",
      badge: "Baie eienaars. Geen eksklusiewe area nie",
      more: "Meer as een mens kan hierdie besigheid bestuur. Jy kry nie ’n dorp of ’n streek net vir jouself nie.",
    },
    {
      title: "Eerlike risiko’s",
      cards: [
        { title: "Eers maatskappye", text: "Inkomste hang af van wie jy inteken" },
        { title: "Jy doen die verkoop", text: "Die stelsel verkoop nie vir jou nie" },
        { title: "Geen opstel of tegniese werk vir jou nie", text: "Honey Badger doen dit", good: true },
      ],
      more: "As maatskappye nie inteken nie, is daar min om te verdien. Die goeie deel: jy doen nie die opstel of die tegniese werk nie.",
    },
    afNext,
  ],
};
