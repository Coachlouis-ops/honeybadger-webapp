import type { BusinessPageData } from "@/lib/business-model";
import type { FitQuestion } from "@/lib/furniture-fit";
import { vectorExample } from "@/lib/businesses/vector-agents";
import { afNext } from "@/lib/businesses/af/shared";

const opt = (a: string, b: string, c: string) => [
  { text: a, points: 2 as const },
  { text: b, points: 1 as const },
  { text: c, points: 0 as const },
];

export const vectorFitQuestionsAf: readonly FitQuestion[] = [
  { prompt: "Hoe voel jy oor verkoop en met nuwe mense praat?", options: opt("Ek geniet dit", "Reg sodra ek aan die gang kom", "Ek sal liewer nie") },
  { prompt: "’n Koper vra of jy vir hulle afslag kan gee. Wat doen jy?", options: opt("Luister na wat hulle nodig het, verduidelik die waarde, en vra Vector voor jy iets belowe", "Below dadelik afslag", "Sê nee en eindig die gesprek") },
  { prompt: "Hoe gemaklik is jy met ’n foon en ’n verkoop-beheerpaneel?", options: opt("Baie, ek gebruik dit elke dag", "Reg, ek sal leer", "Glad nie") },
  { prompt: "’n Navraag antwoord nie jou eerste oproep nie. Wat doen jy?", options: opt("Volg ’n paar keer beleefd op en hou notas in die beheerpaneel", "Probeer nog een keer en los dit dan", "Vergeet daarvan") },
  { prompt: "Hoe voel jy daaroor om toetsritte en demo’s te reël?", options: opt("Ek is bly om dit op te stel en die kar of e-fiets te wys", "Ek sal dit doen as dit nodig is", "Ek sal liewer nie") },
  { prompt: "Jy het hierdie maand nie ’n verkoping gemaak nie. Wat doen jy?", options: opt("Kyk na my navrae, volg op, en kry nuwe kopers", "Wag en kyk", "Gee op") },
  { prompt: "’n Koper vra iets oor die kar wat jy nie weet nie. Wat doen jy?", options: opt("Sê ek sal uitvind, vra Vector, en kom terug na hulle", "Raai ’n antwoord", "Ignoreer die vraag") },
  { prompt: "Hoe hou jy tred met kwotasies, fakture en opvolg?", options: opt("In die beheerpaneel, elke dag opgedateer", "Ek onthou meestal", "Ek vergeet dikwels") },
  { prompt: "Hoeveel ure per week kan jy hiervoor gee?", options: opt("Meer as 20", "10 tot 20", "Minder as 10") },
  { prompt: "Hoekom wil jy ’n Vector-agent wees?", options: opt("Om ’n bestendige kommissie-inkomste te bou deur mense te help om die regte kar of e-fiets te kry", "Ek wil ekstra geld aan die kant hê", "Om baie te verdien sonder veel werk") },
];

export const vectorBusinessAf: BusinessPageData = {
  kicker: "Oral in Suid-Afrika",
  title: "Vector-agente",
  lede: "Word ’n Vector-agent. Verkoop gholfkarre en e-fietse op kommissie.",
  stepsLabel: "Drie stappe",
  testPath: "/business/vector-agents/test",
  interestPath: "/business/vector-agents/interest",
  hero: {
    src: "/shop/vector-agents-poster.jpg",
    alt: "’n Swart gholfkar en ’n e-fiets, met agente wat landwyd gesoek word.",
    frame: "poster",
  },
  steps: [
    { label: "Teken aan en kry jou wagkode", icon: "lead" },
    { label: "Stuur kwotasies en volg op van jou beheerpaneel", main: true, icon: "chart" },
    { label: "Verkoop en verdien kommissie", icon: "paid" },
  ],
  slides: [
    {
      title: "Visie en missie",
      cards: [
        { title: "Jy verkoop.", text: "Honey Badger gee jou die verkoopstelsel", strong: true },
        { title: "Oral", text: "Agente word regoor Suid-Afrika gesoek" },
        { title: "Gholfkarre en e-fietse", text: "’n Stil, maklike manier oor ’n groot area" },
        { title: "Kommissie", text: "Jy verdien wanneer jy verkoop" },
      ],
      more: "Vector het verkoopsagente regoor die land nodig. Mense wat wil verkoop, het dikwels nie ’n verkoopstelsel, kwotasies of fakture, of hulp met bemarking nie. Jy word ’n Vector-agent en verkoop op kommissie.",
    },
    {
      title: "Vir wie dit is",
      cards: [
        { title: "Gholfplekke", text: "Gholflandgoedere en gholfklubs" },
        { title: "Verblyf", text: "Wildplase, lodges en gastehuise" },
        { title: "Grond", text: "Plase en leefstyl-landgoedere" },
        { title: "Aftrede", text: "Aftree-oorde en landgoedere" },
        { title: "Groot terreine", text: "Fabrieke, myne en kampusse" },
        { title: "Gesinne", text: "’n Huis wat ’n e-fiets of ’n kar wil hê" },
      ],
      more: "Hierdie kopers wil ’n stil, maklike manier hê om oor ’n groot area te beweeg, met ’n litiumbattery, ’n slim skerm en ’n 3-jaar batterywaarborg.",
    },
    {
      title: "Hoe jy geld maak",
      intro: "Jy verdien kommissie. Dit is die enigste manier.",
      cards: [
        { title: "Verdien kommissie", text: "Op elke gholfkar en e-fiets wat jy verkoop" },
        { title: "Van die eerste verkoping", text: "Jy verdien wanneer ’n koper betaal" },
      ],
      more: "Jy verdien kommissie net op gholfkar- en e-fietsverkope. Die kommissiebedrag word nie hier gewys nie.",
    },
    {
      title: "Niks om te begin nie",
      badge: "Verkoopstelsel en beheerpaneel ingesluit",
      cards: [
        { title: "Verkoopstelsel", text: "En jou beheerpaneel" },
        { title: "Kwotasies en fakture", text: "Stuur dit van die beheerpaneel" },
        { title: "Navrae en opvolg", text: "Hou elke koper op een lys" },
        { title: "Bemarkingshulp", text: "Inhoud en advertensies wanneer jy dit nodig het" },
        { title: "Jou wagkode", text: "Jy kry dit nadat jy aangeteken het" },
        { title: "Opleiding", text: "Hoe om die karre en e-fietse te verkoop" },
      ],
      more: "Daar is niks om te betaal om te begin nie. Die verkoopstelsel en beheerpaneel is ingesluit.",
    },
    {
      title: "Maandelikse koste",
      cards: [
        { title: "Geen vaste rekening nie", text: "Jy betaal Honey Badger R500 per maand" },
        { title: "Vir die stelsel", text: "Die beheerpaneel, kwotasies, fakture en opvolg" },
      ],
      more: "Die maandelikse koste is R500, deur jou aan Honey Badger betaal. Dit is die houbedrag vir die agent-verkoopstelsel.",
    },
    {
      title: "Voorbeeldverdienste",
      money: {
        kind: "sales",
        lowLabel: "Laag",
        highLabel: "Hoog",
        lowSegments: [{ amount: vectorExample.lowSales, tone: "purple" }],
        highSegments: [{ amount: vectorExample.highSales, tone: "purple" }],
        lowTotal: vectorExample.lowSales,
        highTotal: vectorExample.highSales,
        totalSuffix: "per maand",
        foot: "Kommissie op elke verkoping.",
        more: "Die lae voorbeeld is 1 verkoping per maand. Die hoë voorbeeld is 5 verkope per maand. Dit is verkope, nie randbedrae nie. Die kommissiebedrag word nie gewys nie. Slegs ’n voorbeeld, nie ’n belofte nie.",
      },
    },
    {
      title: "Jou dag",
      badge: "Deeltyds of voltyds",
      cards: [
        { title: "Kry kopers", text: "Landgoedere, plase, lodges en besighede" },
        { title: "Volg navrae op", text: "In die beheerpaneel" },
        { title: "Toetsritte", text: "Stel demo’s van die kar of e-fiets op" },
        { title: "Kwotasies en fakture", text: "Stuur dit aan die koper" },
        { title: "Deel plasings", text: "Vector-plasings en advertensies" },
        { title: "Bly in kontak", text: "Ook ná die verkoping" },
      ],
      more: "Jy kry kopers, volg navrae op, reël toetsritte, stuur kwotasies en fakture, deel plasings, en bly ná die verkoping in kontak.",
    },
    {
      title: "Pas ek?",
      cards: [
        { title: "Jy hou van verkoop", text: "Praat met mense is maklik" },
        { title: "Reg met ’n foon", text: "En met die beheerpaneel" },
        { title: "Eerlik en betroubaar", text: "Kopers kan op jou staatmaak" },
      ],
      more: "Jy doen goed as jy daarvan hou om te verkoop, jy gemaklik is met ’n foon en ’n beheerpaneel, en jy eerlik en betroubaar is.",
    },
    {
      title: "Wat jy van Honey Badger kry",
      cards: [
        { title: "Verkoopstelsel", text: "En jou beheerpaneel" },
        { title: "Kwotasies en fakture", text: "Gereed om te stuur" },
        { title: "Navrae en opvolg", text: "Sodat niks vergeet word nie" },
        { title: "Bemarkingshulp", text: "Inhoud en advertensies" },
        { title: "Jou wagkode", text: "Nadat jy aangeteken het" },
        { title: "Opleiding en hulp", text: "Honey Badger bly by jou" },
      ],
      more: "Honey Badger gee jou die stelsel, kwotasies, navrae, bemarkingshulp, ’n wagkode en opleiding.",
    },
    {
      title: "Baie agente",
      badge: "Oral in Suid-Afrika",
      country: true,
      more: "Baie mense kan Vector-agente wees, oral in Suid-Afrika. Dit is nie tot een eienaar of een dorp beperk nie.",
    },
    {
      title: "Eerlike risiko’s",
      cards: [
        { title: "Eers verkope", text: "Inkomste hang af van hoeveel verkope jy maak" },
        { title: "Niks om te begin nie", text: "Honey Badger gee jou die stelsel, opleiding en hulp", good: true },
      ],
      more: "As jy nie verkope maak nie, is daar nie kommissie nie. Die goeie deel: daar is niks om te begin nie, en Honey Badger gee jou die stelsel, opleiding en hulp.",
    },
    afNext,
  ],
};
