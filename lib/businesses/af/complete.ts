import type { BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";
import { completeExample } from "@/lib/businesses/complete-business-system";
import { afMonthlyBill, afNext } from "@/lib/businesses/af/shared";

const lowC = completeExample.low.companies * completeExample.low.monthlyEach;
const lowA = completeExample.low.adBuyers * completeExample.low.adEach;
const highC = completeExample.high.companies * completeExample.high.monthlyEach;
const highA = completeExample.high.adBuyers * completeExample.high.adEach;
const lowO = completeExample.low.companies * completeExample.low.setupEach;
const highO = completeExample.high.companies * completeExample.high.setupEach;

const opt = (a: string, b: string, c: string) => [
  { text: a, points: 2 as const },
  { text: b, points: 1 as const },
  { text: c, points: 0 as const },
];

export const completeFitQuestionsAf: readonly FitQuestion[] = [
  { prompt: "Hoe voel jy daaroor om ’n klein besigheidseienaar te bel, te e-pos of te WhatsApp wat jy nog nooit ontmoet het nie?", options: opt("Ek geniet dit. Ek hou daarvan om met nuwe mense te praat", "Ek kan dit doen as ek ’n teks het", "Ek sal liewer nie") },
  { prompt: "’n Winkeleienaar sê nie nou nie. Wat doen jy?", options: opt("Volg oor ’n paar weke op", "Probeer nog een keer, dan los ek dit", "Ek gaan aan en kontak hulle nooit weer nie") },
  { prompt: "Hoeveel weet jy van bemarking en sosiale media vir ’n besigheid?", options: opt("Ek verstaan dit, of ek is gewillig om te leer", "Ek weet ’n bietjie", "Ek stel nie belang nie") },
  { prompt: "’n Maatskappy vra of betaalde advertensies vir hulle verkope sal bring. Wat sê jy?", options: opt("Ek verduidelik dat dit nie ’n belofte is nie, en ek kyk of dit werk", "Ek sê dit sal beslis werk", "Ek weet nie en ek los dit") },
  { prompt: "Hoe voel jy daaroor om ’n maatskappy vir ’n opstelfooi en ’n maandelikse fooi te vra?", options: opt("Gemaklik. Dit is regverdig vir wat hulle kry", "’n Bietjie senuweeagtig, maar ek kan dit doen", "Ek sal liewer nie vir geld vra nie") },
  { prompt: "Hoe hou jy tred met opvolg en kontak met kliënte?", options: opt("’n Kalender of ’n lys, altyd betyds", "Ek onthou meestal", "Ek vergeet dikwels") },
  { prompt: "Hoeveel ure per week kan jy aan hierdie besigheid gee?", options: opt("Meer as 20", "10 tot 20", "Minder as 10") },
  { prompt: "’n Maatskappy wat jy ingeteken het, wil hul maandelikse fooi stop. Wat doen jy?", options: opt("Luister, probeer dit regmaak, en laat hulle besluit", "Ek vra hulle om te bly en los dit dan", "Ek raak kwaad") },
  { prompt: "Jou eerste maand bring geen nuwe maatskappye nie. Wat doen jy?", options: opt("Ek hou aan. Dit is normaal", "Ek worry, maar ek gaan aan", "Ek gee op") },
  { prompt: "Hoekom wil jy hierdie besigheid hê?", options: opt("Om my eie inkomste te bou en maatskappye te help", "Vir ekstra geld aan die kant", "Ek is nog nie seker nie") },
];

export const completeBusinessAf: BusinessPageData = {
  kicker: "Jy verkoop dit. Honey Badger stel elke maatskappy op",
  title: "Volledige besigheidstelsel",
  lede: "Jy verkoop die stelsel. Dit doen die bemarking, plasings, navrae, boeke en betaalde advertensies. Honey Badger stel elke maatskappy op.",
  stepsLabel: "Drie stappe",
  testPath: "/business/complete-business-system/test",
  interestPath: "/business/complete-business-system/interest",
  hero: {
    src: "/shop/03-complete-business-system-600.webp",
    alt: "’n Skootrekenaar met grafieke vir verkope, voorraad en ’n kaart, langs teëls vir bemarking, verkope, finansies en voorraad.",
    frame: "shop",
  },
  steps: [
    { label: "Bemarking en plasings", icon: "chat" },
    { label: "Navrae word opgevolg", main: true, icon: "lead" },
    { label: "Boeke op datum", icon: "paid" },
  ],
  slides: [
    {
      title: "Wat dit is",
      cards: [
        { title: "Jy verkoop. Honey Badger stel op.", text: "Jy doen nie die tegniese werk nie", strong: true },
        { title: "Een stelsel", text: "Plasings, navrae, boeke en advertensies" },
        { title: "Op ’n rekenaar of ’n foon", text: "Die eienaar kan dit sien" },
        { title: "Slim outomatisering", text: "Die herhalende werk word gedoen" },
      ],
      more: "Klein maatskappye het nie tyd vir bemarking, plasings, opvolg en boeke nie. Plasings gaan nie uit nie, navrae word koud, en die boeke raak agter. Hierdie stelsel doen daardie werk op een plek. Jy verkoop dit. Honey Badger stel dit op.",
    },
    {
      title: "Vir wie dit is",
      cards: [
        { title: "Klein maatskappye", text: "Hulle wil tyd spaar" },
        { title: "Besige eienaars", text: "Hulle kan nie ’n bemarker en ’n boekhouer bekostig nie" },
        { title: "Maatskappye met navrae", text: "Hulle wil nie leiings verloor nie" },
      ],
      more: "Plasings gaan gereeld uit sonder dat hulle dit self doen. Elke navraag kry ’n vinnige antwoord. Die boeke bly op datum. Dit kos baie minder as om mense aan te stel.",
    },
    {
      title: "Hoe jy geld maak",
      intro: "Die maatskappye wat jy inteken, betaal jou. Jy bepaal die pryse.",
      cards: [
        { title: "Opstelfooi", text: "Wanneer ’n maatskappy begin" },
        { title: "Maandelikse fooi", text: "Per maatskappy, terwyl hulle dit gebruik" },
        { title: "Betaalde advertensies", text: "’n Fooi om dit op te stel en te laat loop" },
      ],
      more: "Jy verdien wanneer die eerste maatskappy die opstelfooi betaal. Die stelsel laat die plasings, navrae, boeke en advertensies met slim outomatisering loop. Jy verkoop die advertensies en kyk of dit werk.",
    },
    {
      title: "Gratis om te begin",
      badge: "Gratis om te begin",
      cards: [
        { title: "Gereed om te verkoop", text: "Die stelsel is ingesluit" },
        { title: "’n Demo", text: "Wys dit aan maatskappye" },
        { title: "Jou eie besigheid", text: "Die stelsel doen ook jou plasings, navrae en boeke" },
        { title: "Opleiding", text: "Hoe om dit te verkoop" },
      ],
      more: "Jy betaal niks om te begin nie. Geen begin koste, geen kapitaal benodig, geen vaste kontrak fooie.",
    },
    afMonthlyBill,
    {
      title: "Voorbeeldverdienste",
      money: {
        lowLabel: "Laag",
        highLabel: "Hoog",
        lowSegments: [
          { amount: lowC, tone: "purple" },
          { amount: lowA, tone: "orange" },
        ],
        highSegments: [
          { amount: highC, tone: "purple" },
          { amount: highA, tone: "orange" },
        ],
        lowTotal: lowC + lowA,
        highTotal: highC + highA,
        totalSuffix: "per maand",
        onceOff: {
          heading: "Eenmalige opstel",
          lowLabel: "Laag",
          highLabel: "Hoog",
          low: lowO,
          high: highO,
        },
        foot: "Voor koste.",
        more: `Die lae voorbeeld is ${completeExample.low.companies} maatskappye teen ${formatRand(completeExample.low.monthlyEach)} per maand plus ${completeExample.low.adBuyers} advertensies teen ${formatRand(completeExample.low.adEach)}, ${formatRand(lowC + lowA)} per maand. Opstel is ${completeExample.low.companies} keer ${formatRand(completeExample.low.setupEach)}, ${formatRand(lowO)} eenmalig. Die hoë voorbeeld is ${completeExample.high.companies} maatskappye teen ${formatRand(completeExample.high.monthlyEach)} plus ${completeExample.high.adBuyers} advertensies teen ${formatRand(completeExample.high.adEach)}, ${formatRand(highC + highA)} per maand. Opstel is ${formatRand(highO)} eenmalig. Slegs ’n voorbeeld, nie ’n belofte nie.`,
      },
    },
    {
      title: "Jou dag",
      badge: "Deeltyds of voltyds",
      cards: [
        { title: "Kry maatskappye", text: "Wys die demo" },
        { title: "Stem saam", text: "Wat hulle nodig het en die prys" },
        { title: "Verkoop advertensies", text: "En kyk of dit werk" },
        { title: "Bly in kontak", text: "Sodat hulle tevrede bly" },
        { title: "Kyk na jou verkope", text: "Jou eie getalle" },
      ],
      more: "Hoe vol die dag is, hang van jou af. Honey Badger stel elke maatskappy op.",
    },
    {
      title: "Wie dit goed doen",
      cards: [
        { title: "Hou van verkoop", text: "Aan klein besigheidseienaars" },
        { title: "Verstaan bemarking", text: "Of is gewillig om te leer" },
        { title: "Hou aan ná ’n nee", text: "’n Nee is nie die einde nie" },
        { title: "Georganiseerd", text: "Opvolg en kontak" },
        { title: "Vra ’n regverdige fooi", text: "Gemaklik oor prys" },
      ],
      more: "Jy doen goed as jy daarvan hou om te verkoop, jy volg op, en jy is gemaklik om ’n regverdige fooi te vra.",
    },
    {
      title: "Wat jy van Honey Badger kry",
      cards: [
        { title: "Elke maatskappy se opstel", text: "Honey Badger doen dit" },
        { title: "Hulp vir jou kliënte", text: "As hulle vrae het" },
        { title: "Opleiding vir jou", text: "En iemand om te vra" },
        { title: "Die stelsel bly op datum", text: "Onderhoud is ingesluit" },
        { title: "Advertensies", text: "Die stelsel laat dit loop met slim outomatisering" },
      ],
      more: "Jy verkoop die advertensies en kyk of dit werk. Honey Badger stel op en ondersteun.",
    },
    {
      title: "Baie eienaars",
      badge: "Baie eienaars. Geen eksklusiewe area nie",
      more: "Meer as een mens kan dit verkoop. Jy kry nie ’n dorp net vir jouself nie.",
    },
    {
      title: "Eerlike risiko’s",
      cards: [
        { title: "Eers maatskappye", text: "Inkomste hang af van wie jy inteken" },
        { title: "Hulle kan stop", text: "As hulle nie tevrede is nie, kan hulle die maandelikse fooi stop" },
        { title: "Geen opstel of tegniese werk vir jou nie", text: "Honey Badger stel elke maatskappy op en die stelsel laat die plasings, navrae, boeke en advertensies loop", good: true },
      ],
      more: "As maatskappye nie inteken nie, is daar min om te verdien. Die goeie deel: jy doen nie die opstel of die tegniese werk nie.",
    },
    afNext,
  ],
};
