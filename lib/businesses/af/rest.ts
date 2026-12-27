import type { BizSlide, BusinessPageData } from "@/lib/business-model";
import { formatRand } from "@/lib/furniture-earnings";
import type { FitQuestion } from "@/lib/furniture-fit";
import { industrialExample } from "@/lib/businesses/industrial-catalogue";
import { storefrontExample } from "@/lib/businesses/branded-storefront-app";
import { townExample } from "@/lib/businesses/town-business-directory";
import { schoolExample } from "@/lib/businesses/school-community-app";
import { booksExample } from "@/lib/businesses/bookkeeping-system";
import { socialExample } from "@/lib/businesses/social-posting-and-lead-system";
import { sportExample } from "@/lib/businesses/sport-management-talent-agency";
import { afMonthlyBill, afNext } from "@/lib/businesses/af/shared";

const opt = (a: string, b: string, c: string) =>
  [
    { text: a, points: 2 as const },
    { text: b, points: 1 as const },
    { text: c, points: 0 as const },
  ] as const;

function qs(rows: [string, string, string, string][]): FitQuestion[] {
  return rows.map(([prompt, a, b, c]) => ({ prompt, options: opt(a, b, c) }));
}

const many: BizSlide = {
  title: "Baie eienaars",
  badge: "Baie eienaars. Geen eksklusiewe area nie",
  more: "Meer as een mens kan dit verkoop. Jy kry nie ’n dorp net vir jouself nie.",
};

function moneySlide(
  title: string,
  lowSeg: { amount: number; tone: "purple" | "orange" | "cyan" | "pink" }[],
  highSeg: { amount: number; tone: "purple" | "orange" | "cyan" | "pink" }[],
  lowTotal: number,
  highTotal: number,
  onceLow: number,
  onceHigh: number,
  more: string,
  onceLowSeg?: { amount: number; tone: "purple" | "orange" | "cyan" | "pink" }[],
  onceHighSeg?: { amount: number; tone: "purple" | "orange" | "cyan" | "pink" }[],
): BizSlide {
  return {
    title,
    money: {
      lowLabel: "Laag",
      highLabel: "Hoog",
      lowSegments: lowSeg,
      highSegments: highSeg,
      lowTotal,
      highTotal,
      totalSuffix: "per maand",
      onceOff: {
        heading: "Eenmalige opstel",
        lowLabel: "Laag",
        highLabel: "Hoog",
        low: onceLow,
        high: onceHigh,
        lowSegments: onceLowSeg,
        highSegments: onceHighSeg,
      },
      foot: "Voor koste.",
      more,
    },
  };
}

const note = "Slegs ’n voorbeeld, nie ’n belofte nie.";

const indL = {
  m: industrialExample.low.companies * industrialExample.low.monthlyEach,
  a: industrialExample.low.adBuyers * industrialExample.low.adEach,
  s: industrialExample.low.companies * industrialExample.low.setupEach,
  l: industrialExample.low.companies * industrialExample.low.loadingEach,
};
const indH = {
  m: industrialExample.high.companies * industrialExample.high.monthlyEach,
  a: industrialExample.high.adBuyers * industrialExample.high.adEach,
  s: industrialExample.high.companies * industrialExample.high.setupEach,
  l: industrialExample.high.companies * industrialExample.high.loadingEach,
};

export const industrialFitQuestionsAf = qs([
  ["Hoe voel jy daaroor om ’n fabriek of groothandelaar te bel wat jy nog nooit ontmoet het nie?", "Ek geniet dit. Ek hou daarvan om met nuwe mense te praat", "Ek kan dit doen as ek ’n teks het", "Ek sal liewer nie"],
  ["Hoeveel weet jy van onderdele, gereedskap of nywerheidsprodukte?", "Ek ken dit, of ek is gretig om te leer", "Ek weet ’n bietjie", "Ek stel nie belang nie"],
  ["’n Koper soek ’n onderdeel en die lys is op papier. Wat sê jy?", "Wys hoe hulle dit in sekondes op die foon kry", "Los ’n verkoopblad", "Sê papier is goed genoeg"],
  ["’n Fabriekseienaar sê nie nou nie. Wat doen jy?", "Volg oor ’n paar weke op", "Probeer nog een keer, dan los ek dit", "Ek kontak hulle nooit weer nie"],
  ["’n Maatskappy is stadig om hul produklys en foto’s te stuur. Wat doen jy?", "Volg beleefd op en help hulle dit bymekaar kry", "Wag sonder om te vra", "Los die maatskappy"],
  ["Hoe voel jy daaroor om ’n maatskappy vir ’n opstelfooi en ’n maandelikse fooi te vra?", "Gemaklik. Dit is regverdig", "’n Bietjie senuweeagtig, maar ek kan", "Ek sal liewer nie vir geld vra nie"],
  ["Hoe hou jy tred met opvolg en kontak met kliënte?", "’n Kalender of ’n lys, altyd betyds", "Ek onthou meestal", "Ek vergeet dikwels"],
  ["Hoeveel ure per week kan jy gee?", "Meer as 20", "10 tot 20", "Minder as 10"],
  ["Jou eerste maand bring geen nuwe maatskappye nie. Wat doen jy?", "Ek hou aan. Dit is normaal", "Ek worry, maar ek gaan aan", "Ek gee op"],
  ["Hoekom wil jy hierdie besigheid hê?", "Om my eie inkomste te bou en verskaffers te help", "Vir ekstra geld aan die kant", "Ek is nog nie seker nie"],
]);

export const industrialBusinessAf: BusinessPageData = {
  kicker: "Jy verkoop dit. Honey Badger stel elke katalogus op",
  title: "Nywerheidskatalogus met kwotasie-mandjie",
  lede: "Jy verkoop ’n foonkatalogus aan verskaffers. Kopers soek die onderdeel, kyk voorraad, en stuur een kwotasie.",
  stepsLabel: "Drie stappe",
  testPath: "/business/industrial-catalogue/test",
  interestPath: "/business/industrial-catalogue/interest",
  hero: {
    src: "/shop/04-industrial-catalogue-600.webp",
    alt: "Laers, ratte en ’n ketting op ’n bank, langs ’n foon wat ’n onderdelekatalogus en ’n kwotasie-mandjie wys.",
    frame: "shop",
  },
  steps: [
    { label: "Soek die onderdeel", icon: "search" },
    { label: "Kyk voorraad", main: true, icon: "box" },
    { label: "Stuur die kwotasie", icon: "chat" },
  ],
  slides: [
    { title: "Wat dit is", cards: [{ title: "Jy verkoop dit.", text: "Honey Badger stel elke katalogus op", strong: true }, { title: "Op die foon", text: "Soek volgens kode, naam of grootte" }, { title: "Een kwotasie", text: "Die mandjie gaan as een versoek" }], more: "Kopers bel rond en wag. Verskaffers verloor verkope omdat die lys in papier of ’n PDF sit. Hierdie katalogus laat kopers in sekondes soek en sien of dit in voorraad is." },
    { title: "Vir wie dit is", cards: [{ title: "Groothandelaars", text: "Met ’n produkreeks" }, { title: "Fabrieke", text: "Onderdele, gereedskap, plaastoerusting" }, { title: "Enige verskaffer", text: "Met ’n lys wat deursoek moet word" }], more: "Kopers kry enige produk in sekondes en sien of dit in voorraad is. Kwotasieversoeke kom volledig in. Die katalogus werk 24 uur per dag." },
    { title: "Hoe jy geld maak", intro: "Jy word per maatskappy betaal. Jy bepaal die pryse.", cards: [{ title: "Opstelfooi", text: "Om die katalogus te bou" }, { title: "Maandelikse fooi", text: "Om dit aan die gang en op datum te hou" }, { title: "Laai produkte", text: "’n Fooi vir produkte en foto’s" }, { title: "Betaalde advertensies", text: "Om dit op te stel en te laat loop" }], more: "Jy verdien wanneer die eerste maatskappy die opstelfooi betaal. Die stelsel laat die advertensies met slim outomatisering loop." },
    { title: "Gratis om te begin", badge: "Gratis om te begin", cards: [{ title: "Gereed om te verkoop", text: "Die katalogusstelsel" }, { title: "’n Demokatalogus", text: "Om aan maatskappye te wys" }, { title: "Opleiding", text: "Hoe om dit te verkoop" }, { title: "Verkoopblaaie", text: "En ’n kort demofilm" }], more: "Jy betaal niks om te begin nie." },
    afMonthlyBill,
    moneySlide(
      "Voorbeeldverdienste",
      [{ amount: indL.m, tone: "purple" }, { amount: indL.a, tone: "orange" }],
      [{ amount: indH.m, tone: "purple" }, { amount: indH.a, tone: "orange" }],
      indL.m + indL.a,
      indH.m + indH.a,
      indL.s + indL.l,
      indH.s + indH.l,
      `Laag: ${formatRand(indL.m + indL.a)} per maand en ${formatRand(indL.s + indL.l)} eenmalig. Hoog: ${formatRand(indH.m + indH.a)} per maand en ${formatRand(indH.s + indH.l)} eenmalig. ${note}`,
      [{ amount: indL.l, tone: "pink" }, { amount: indL.s, tone: "orange" }],
      [{ amount: indH.l, tone: "pink" }, { amount: indH.s, tone: "orange" }],
    ),
    { title: "Jou dag", badge: "Deeltyds of voltyds", cards: [{ title: "Kry maatskappye", text: "Wys die demo" }, { title: "Stem saam", text: "Behoeftes en prys" }, { title: "Kry lyste", text: "Produkte en foto’s" }, { title: "Verkoop advertensies", text: "En kyk of dit werk" }, { title: "Bly in kontak", text: "En kyk na jou verkope" }], more: "Hoe vol die dag is, hang van jou af. Honey Badger laai die produkte wat jy bymekaar kry." },
    { title: "Wie dit goed doen", cards: [{ title: "Hou van verkoop", text: "Aan besigheidseienaars" }, { title: "Ken die bedryf", text: "Of is gretig om te leer" }, { title: "Versigtig met kodes", text: "Besonderhede maak saak" }, { title: "Hou aan", text: "Ná ’n nee" }, { title: "Georganiseerd", text: "Opvolg" }, { title: "Vra ’n regverdige fooi", text: "Gemaklik oor prys" }], more: "Jy doen goed as jy daarvan hou om te verkoop en jy versigtig is met produkkodes." },
    { title: "Wat jy van Honey Badger kry", cards: [{ title: "Elke katalogus", text: "Honey Badger stel dit op" }, { title: "Produkte en foto’s", text: "Honey Badger laai wat jy bymekaar kry" }, { title: "Advertensies", text: "Die stelsel laat dit loop met slim outomatisering" }, { title: "Hulp", text: "Vir jou maatskappye se vrae" }, { title: "Opleiding", text: "En die stelsel bly op datum" }], more: "Geen tegniese werk vir jou nie: Honey Badger stel elke katalogus op, laai die produkte en foto’s, en die stelsel laat die advertensies loop." },
    many,
    { title: "Eerlike risiko’s", cards: [{ title: "Eers maatskappye", text: "Inkomste hang af van wie jy inteken" }, { title: "Hulle kan stop", text: "As hulle nie tevrede is nie" }, { title: "Besluite neem tyd", text: "Party maatskappye dink lank" }, { title: "Lyste kan stadig wees", text: "Produkte en foto’s neem tyd om in te samel" }, { title: "Geen tegniese werk vir jou nie", text: "Honey Badger stel elke katalogus op", good: true }], more: "As maatskappye nie inteken nie, is daar minder om te verdien." },
    afNext,
  ],
};

const stL = {
  shops: storefrontExample.low.shops * storefrontExample.low.monthlyEach,
  alerts: storefrontExample.low.shops * storefrontExample.low.alertEach,
  ads: storefrontExample.low.adBuyers * storefrontExample.low.adEach,
  setup: storefrontExample.low.shops * storefrontExample.low.setupEach,
  load: storefrontExample.low.shops * storefrontExample.low.loadingEach,
};
const stH = {
  shops: storefrontExample.high.shops * storefrontExample.high.monthlyEach,
  alerts: storefrontExample.high.shops * storefrontExample.high.alertEach,
  ads: storefrontExample.high.adBuyers * storefrontExample.high.adEach,
  setup: storefrontExample.high.shops * storefrontExample.high.setupEach,
  load: storefrontExample.high.shops * storefrontExample.high.loadingEach,
};

export const storefrontFitQuestionsAf = qs([
  ["Hoe voel jy daaroor om ’n winkel in te stap of ’n eienaar te bel wat jy nog nooit ontmoet het nie?", "Ek geniet dit", "Ek kan dit doen as ek ’n teks het", "Ek sal liewer nie"],
  ["Hoe lief is jy vir kleinhandel, inkopies en mooi handelsmerke?", "Baie", "’n Bietjie", "Nie rêrig nie"],
  ["’n Winkel stuur donker, dowwe produkfoto’s. Wat doen jy?", "Vra vir beter foto’s en wys hoekom dit saak maak", "Gebruik dit soos dit is", "Los die winkel"],
  ["’n Winkeleienaar sê nie nou nie. Wat doen jy?", "Volg oor ’n paar weke op", "Probeer nog een keer", "Ek kontak hulle nooit weer nie"],
  ["’n Winkel het ’n groot uitverkoping wat kom. Wat stel jy voor?", "’n Waarskuwing op die foon en ’n spesiale plasing", "Net ’n plasing wanneer hulle vra", "Niks"],
  ["Hoe voel jy daaroor om ’n winkel vir ’n opstelfooi en ’n maandelikse fooi te vra?", "Gemaklik. Dit is regverdig", "’n Bietjie senuweeagtig, maar ek kan", "Ek sal liewer nie"],
  ["Hoe hou jy tred met opvolg?", "’n Kalender of ’n lys, altyd betyds", "Ek onthou meestal", "Ek vergeet dikwels"],
  ["Hoeveel ure per week kan jy gee?", "Meer as 20", "10 tot 20", "Minder as 10"],
  ["Jou eerste maand bring geen nuwe winkels nie. Wat doen jy?", "Ek hou aan. Dit is normaal", "Ek worry, maar ek gaan aan", "Ek gee op"],
  ["Hoekom wil jy hierdie besigheid hê?", "Om my eie inkomste te bou en winkels te help", "Vir ekstra geld aan die kant", "Ek is nog nie seker nie"],
]);

export const storefrontBusinessAf: BusinessPageData = {
  kicker: "Jy verkoop dit. Honey Badger stel elke winkel se toep op",
  title: "Handelsmerk-winkeltoep",
  lede: "Jy verkoop ’n winkeltoep in die winkel se eie naam en kleure. Kopers blaai, sien spesiale aanbiedinge, en stuur ’n bestelling.",
  stepsLabel: "Drie stappe",
  testPath: "/business/branded-storefront-app/test",
  interestPath: "/business/branded-storefront-app/interest",
  hero: {
    src: "/shop/05-branded-storefront-600.webp",
    alt: "’n Foon wat ’n meubelwinkel wys, met banke, beddens en eetkamermeubels, langs ’n leerbank in ’n kamer.",
    frame: "shop",
  },
  steps: [
    { label: "Blaai deur die reeks", icon: "search" },
    { label: "Sien die spesiale aanbiedinge", main: true, icon: "tag" },
    { label: "Stuur die bestelling", icon: "paid" },
  ],
  slides: [
    { title: "Wat dit is", cards: [{ title: "Jy verkoop dit.", text: "Honey Badger stel elke winkel se toep op", strong: true }, { title: "In hul naam", text: "Hul logo en kleure" }, { title: "Op die foon", text: "Waarskuwings vir nuwe voorraad en spesiale aanbiedinge" }], more: "Winkels verloor kopers aan groot aanlynwinkels. Produkte sit op ’n Facebook-bladsy of ’n pamflet. Hierdie toep hou die winkel bo-aan die gedagte." },
    { title: "Vir wie dit is", cards: [{ title: "Enige winkel", text: "Wat aan die publiek verkoop" }, { title: "Kopers", text: "Blaai en bestel enige tyd" }], more: "Spesiale aanbiedinge gaan reguit na kopers se fone. Geen pamflette nie. Die winkel lyk professioneel, in sy eie naam." },
    { title: "Hoe jy geld maak", intro: "Jy bepaal die pryse.", cards: [{ title: "Opstelfooi", text: "Per winkeltoep" }, { title: "Maandelikse fooi", text: "Terwyl hulle dit gebruik" }, { title: "Laai produkte", text: "Produkte en foto’s" }, { title: "Waarskuwings", text: "’n Fooi om spesiale aanbiedinge te stuur" }, { title: "Betaalde advertensies", text: "Om dit op te stel en te laat loop" }], more: "Jy verdien wanneer die eerste winkel die opstelfooi betaal. Die stelsel stuur die waarskuwings en laat die advertensies met slim outomatisering loop." },
    { title: "Gratis om te begin", badge: "Gratis om te begin", cards: [{ title: "Gereed om te verkoop", text: "Die winkeltoep-stelsel" }, { title: "’n Demowinkel", text: "Om aan winkels te wys" }, { title: "Verkoopopleiding", text: "Hoe om dit te verkoop" }, { title: "Verkoopblaaie", text: "En ’n kort demofilm" }], more: "Jy betaal niks om te begin nie." },
    afMonthlyBill,
    moneySlide("Voorbeeldverdienste", [{ amount: stL.shops, tone: "purple" }, { amount: stL.alerts, tone: "cyan" }, { amount: stL.ads, tone: "orange" }], [{ amount: stH.shops, tone: "purple" }, { amount: stH.alerts, tone: "cyan" }, { amount: stH.ads, tone: "orange" }], stL.shops + stL.alerts + stL.ads, stH.shops + stH.alerts + stH.ads, stL.setup + stL.load, stH.setup + stH.load, `Laag: ${formatRand(stL.shops + stL.alerts + stL.ads)} per maand en ${formatRand(stL.setup + stL.load)} eenmalig. Hoog: ${formatRand(stH.shops + stH.alerts + stH.ads)} per maand en ${formatRand(stH.setup + stH.load)} eenmalig. ${note}`, [{ amount: stL.load, tone: "pink" }, { amount: stL.setup, tone: "orange" }], [{ amount: stH.load, tone: "pink" }, { amount: stH.setup, tone: "orange" }]),
    { title: "Jou dag", badge: "Deeltyds of voltyds", cards: [{ title: "Kry winkels", text: "Wys die demo" }, { title: "Stem saam", text: "Behoeftes en prys" }, { title: "Kry lyste", text: "Produkte, foto’s en spesiale aanbiedinge" }, { title: "Verkoop advertensies", text: "En kyk of dit werk" }, { title: "Bly in kontak", text: "En kyk na jou verkope" }], more: "Hoe vol die dag is, hang van jou af." },
    { title: "Wie dit goed doen", cards: [{ title: "Hou van verkoop", text: "Aan winkeleienaars" }, { title: "Hou van kleinhandel", text: "En mooi handelsmerke" }, { title: "’n Oog vir foto’s", text: "En spesiale aanbiedinge" }, { title: "Hou aan", text: "Ná ’n nee" }, { title: "Georganiseerd", text: "Opvolg" }, { title: "Vra ’n regverdige fooi", text: "Gemaklik oor prys" }], more: "Jy doen goed as jy daarvan hou om aan winkels te verkoop en jy ’n oog het vir foto’s." },
    { title: "Wat jy van Honey Badger kry", cards: [{ title: "Elke winkel se toep", text: "In hul naam en kleure" }, { title: "Produkte en spesiale aanbiedinge", text: "Honey Badger laai wat jy bymekaar kry" }, { title: "Waarskuwings en advertensies", text: "Met slim outomatisering" }, { title: "Hulp en opleiding", text: "En die stelsel bly op datum" }], more: "Geen tegniese werk vir jou nie: Honey Badger stel elke winkel se toep op, laai die produkte en spesiale aanbiedinge, en die stelsel stuur die waarskuwings en laat die advertensies loop." },
    many,
    { title: "Eerlike risiko’s", cards: [{ title: "Eers winkels", text: "Inkomste hang af van hoeveel winkels jy inteken" }, { title: "Geen tegniese werk vir jou nie", text: "Honey Badger stel elke toep op", good: true }], more: "As winkels nie inteken nie, is daar minder om te verdien." },
    afNext,
  ],
};

function townSide(input: typeof townExample.low) {
  const listings = input.listings * input.listingEach;
  const featured = input.featured * input.featuredEach;
  const banners = input.banners * input.bannerEach;
  const posts = input.posts * input.postEach;
  return { listings, featured, banners, posts, monthly: listings + featured + banners + posts, setup: input.listings * input.setupEach };
}
const townL = townSide(townExample.low);
const townH = townSide(townExample.high);

export const townFitQuestionsAf = qs([
  ["Hoe goed ken jy jou dorp en sy besighede?", "Baie goed", "Redelik", "Nie rêrig nie"],
  ["Hoe voel jy daaroor om met ’n plaaslike eienaar te praat wat jy nie ken nie?", "Ek geniet dit", "Ek kan dit doen as ek ’n teks het", "Ek sal liewer nie"],
  ["’n Besigheid met slegte resensies wil vir ’n uitgeligte plek betaal. Wat doen jy?", "Sê nee totdat die diens reg is", "Neem die geld", "Ignoreer die resensies"],
  ["’n Eienaar sê nie nou nie. Wat doen jy?", "Volg oor ’n paar weke op", "Probeer nog een keer", "Ek kontak hulle nooit weer nie"],
  ["Hoe sal jy inwoners kry om die gids te gebruik?", "’n Plan: plasings, pamflette en plaaslike groepe", "Plaas nou en dan", "Wag dat hulle dit kry"],
  ["Hoe voel jy daaroor om vir ’n opstelfooi en ’n maandelikse fooi te vra?", "Gemaklik. Dit is regverdig", "’n Bietjie senuweeagtig, maar ek kan", "Ek sal liewer nie"],
  ["Hoe hou jy tred met opvolg en hernuwings?", "’n Kalender of ’n lys, altyd betyds", "Ek onthou meestal", "Ek vergeet dikwels"],
  ["Hoeveel ure per week kan jy gee?", "Meer as 20", "10 tot 20", "Minder as 10"],
  ["Jou eerste maand bring net ’n paar besighede. Wat doen jy?", "Ek hou aan. Dit is normaal", "Ek stadiger", "Ek gee op"],
  ["Hoekom wil jy hierdie besigheid hê?", "Om my dorp se gids te bestuur en plaaslike besighede te help", "Vir ekstra geld aan die kant", "Ek is nog nie seker nie"],
]);

export const townBusinessAf: BusinessPageData = {
  kicker: "Jy bestuur dit. Honey Badger stel die gids op",
  title: "Dorpbesigheidsgids",
  lede: "Jy bestuur die gids vir jou eie dorp. Plaaslike besighede betaal om gelys te word. Inwoners soek gratis.",
  stepsLabel: "Drie stappe",
  testPath: "/business/town-business-directory/test",
  interestPath: "/business/town-business-directory/interest",
  hero: {
    src: "/shop/06-town-business-directory-600.webp",
    alt: "’n Skootrekenaar en ’n foon op ’n koffietafel, wat ’n dorpsgids wys met teëls vir winkels, kos, dienste en meer.",
    frame: "shop",
  },
  steps: [
    { label: "Soek wat jy nodig het", icon: "search" },
    { label: "Kies ’n betroubare besigheid", main: true, icon: "lead" },
    { label: "Kontak hulle met een tik", icon: "chat" },
  ],
  slides: [
    { title: "Wat dit is", cards: [{ title: "Jou dorp is joune alleen.", text: "Een eienaar per dorp of area", strong: true }, { title: "Gratis vir inwoners", text: "Hulle soek en kontak" }, { title: "Besighede betaal", text: "Om gelys, uitgelig of te adverteer" }], more: "Mense sukkel om ’n goeie plaaslike besigheid te kry. Hierdie toep en webwerf lys die betroubare besighede in een dorp. Een eienaar per dorp." },
    { title: "Vir wie dit is", cards: [{ title: "Enige plaaslike besigheid", text: "Wat gekry wil word" }, { title: "Inwoners en besoekers", text: "Soek gratis" }], more: "Plaaslike mense wat presies dit soek wat hulle verkoop, kry hulle eerste. Een lys wys ure, foto’s, resensies, ’n kaart en ’n een-tik kontak." },
    { title: "Hoe jy geld maak", intro: "Jy bepaal die pryse. Inwoners soek gratis.", cards: [{ title: "Maandelikse lysfooi", text: "Per besigheid" }, { title: "Uitgeligte plek", text: "Bo-aan ’n kategorie" }, { title: "Banieradvertensies", text: "In die toep" }, { title: "Spesiale plasings", text: "En geleenthede" }, { title: "Opstelfooi", text: "Een keer per lys" }], more: "Jy verdien wanneer die eerste besigheid die opstelfooi betaal." },
    { title: "Gratis om te begin", badge: "Gratis om te begin", cards: [{ title: "Jou dorp se gids", text: "Toep en webwerf" }, { title: "Jou dorp se naam", text: "En die voorkoms" }, { title: "Verkoopopleiding", text: "En verkoopblaaie" }, { title: "Bekendstellingspakket", text: "Om inwoners aan die gang te kry" }], more: "Jy betaal niks om te begin nie." },
    afMonthlyBill,
    moneySlide("Voorbeeldverdienste", [{ amount: townL.listings, tone: "purple" }, { amount: townL.featured, tone: "cyan" }, { amount: townL.banners, tone: "orange" }, { amount: townL.posts, tone: "pink" }], [{ amount: townH.listings, tone: "purple" }, { amount: townH.featured, tone: "cyan" }, { amount: townH.banners, tone: "orange" }, { amount: townH.posts, tone: "pink" }], townL.monthly, townH.monthly, townL.setup, townH.setup, `Laag: ${formatRand(townL.monthly)} per maand en ${formatRand(townL.setup)} eenmalig. Hoog: ${formatRand(townH.monthly)} per maand en ${formatRand(townH.setup)} eenmalig. ${note}`),
    { title: "Jou dag", badge: "Deeltyds of voltyds", cards: [{ title: "Teken besighede aan", text: "Besoek en bel" }, { title: "Verkoop uitgeligte plekke", text: "Baniere en spesiale plasings" }, { title: "Keur lyste goed", text: "Hou dit eerlik en op datum" }, { title: "Kry inwoners", text: "Plasings, pamflette, groepe" }, { title: "Kyk na hernuwings", text: "En jou verkope" }], more: "Hoe vol die dag is, hang van jou af." },
    { title: "Wie dit goed doen", cards: [{ title: "Ken jou dorp", text: "En sy mense" }, { title: "Hou van verkoop", text: "Aan plaaslike eienaars" }, { title: "Regverdig", text: "Oor wie gelys word" }, { title: "Hou aan", text: "Ná ’n nee" }, { title: "Georganiseerd", text: "Opvolg en hernuwings" }, { title: "Vra ’n regverdige fooi", text: "Gemaklik oor prys" }], more: "Jy doen goed as jy jou dorp ken en regverdig is oor wie gelys word." },
    { title: "Wat jy van Honey Badger kry", cards: [{ title: "Die gids", text: "Toep en webwerf" }, { title: "Elke lys", text: "Honey Badger laai dit" }, { title: "Betalings en hernuwings", text: "Die stelsel hanteer dit met slim outomatisering" }, { title: "Opleiding", text: "En die stelsel bly op datum" }], more: "Jou dorp is joune alleen, en daar is geen tegniese werk vir jou nie." },
    { title: "Jou dorp is joune alleen", badge: "Jou dorp is joune alleen", country: true, more: "Een eienaar vir elke dorp of area. Niemand anders bestuur hierdie gids in jou dorp nie." },
    { title: "Eerlike risiko’s", cards: [{ title: "Eers besighede", text: "Inkomste hang af van hoeveel besighede jy inteken" }, { title: "Jou dorp is joune alleen", text: "Honey Badger stel die gids op en laai elke lys", good: true }], more: "As besighede nie inteken nie, is daar minder om te verdien." },
    afNext,
  ],
};

const schL = {
  apps: schoolExample.low.schools * schoolExample.low.appEach,
  listings: schoolExample.low.listings * schoolExample.low.listingEach,
  banners: schoolExample.low.banners * schoolExample.low.bannerEach,
  posts: schoolExample.low.posts * schoolExample.low.postEach,
  setup: schoolExample.low.schools * schoolExample.low.setupEach,
};
const schH = {
  apps: schoolExample.high.schools * schoolExample.high.appEach,
  listings: schoolExample.high.listings * schoolExample.high.listingEach,
  banners: schoolExample.high.banners * schoolExample.high.bannerEach,
  posts: schoolExample.high.posts * schoolExample.high.postEach,
  setup: schoolExample.high.schools * schoolExample.high.setupEach,
};

export const schoolFitQuestionsAf = qs([
  ["Hoe goed ken jy die skole, klubs of kerke in jou area?", "Baie goed", "Redelik", "Nie rêrig nie"],
  ["Hoe voel jy daaroor om met ’n plaaslike eienaar te praat wat jy nie ken nie?", "Ek geniet dit", "Ek kan dit doen as ek ’n teks het", "Ek sal liewer nie"],
  ["’n Besigheid wil ’n advertensie plaas wat nie by kinders pas nie. Wat doen jy?", "Sê nee", "Vra hulle om dit te versag", "Neem die geld"],
  ["’n Nuwe skool het pas geteken. Hoe kry jy ouers om die toep af te laai?", "’n Plan: die bekendstellingspakket, groepe en herinnerings", "Plaas een keer", "Wag dat hulle dit kry"],
  ["’n Skool of besigheid sê nie nou nie. Wat doen jy?", "Volg oor ’n paar weke op", "Probeer nog een keer", "Ek kontak hulle nooit weer nie"],
  ["Hoe voel jy daaroor om vir ’n opstelfooi en ’n maandelikse fooi te vra?", "Gemaklik. Dit is regverdig", "’n Bietjie senuweeagtig, maar ek kan", "Ek sal liewer nie"],
  ["Hoe hou jy tred met opvolg en hernuwings?", "’n Kalender of ’n lys, altyd betyds", "Ek onthou meestal", "Ek vergeet dikwels"],
  ["Hoeveel ure per week kan jy gee?", "Meer as 20", "10 tot 20", "Minder as 10"],
  ["’n Ander eienaar verkoop ook aan skole naby jou. Hoe voel jy?", "Reg. Ek hou aan met my eie werk", "’n Bietjie ongemaklik, maar ek gaan aan", "Ek los dit"],
  ["Hoekom wil jy hierdie besigheid hê?", "Om skole en klubs te help en my eie inkomste te bou", "Vir ekstra geld aan die kant", "Ek is nog nie seker nie"],
]);

export const schoolBusinessAf: BusinessPageData = {
  kicker: "Jy verkoop dit. Honey Badger stel elke skool se toep op",
  title: "Skoolgemeenskaptoep",
  lede: "Jy verkoop ’n toep aan skole en klubs. Plaaslike besighede betaal om gesien te word. Ouers gebruik dit gratis.",
  stepsLabel: "Drie stappe",
  testPath: "/business/school-community-app/test",
  interestPath: "/business/school-community-app/interest",
  hero: {
    src: "/shop/07-school-community-app-600.webp",
    alt: "’n Foon wat ’n skooltoep wys met teëls vir nuus, geleenthede, sport en die gemeenskap, langs ’n stapel boeke.",
    frame: "shop",
  },
  steps: [
    { label: "Maak jou skool se toep oop", icon: "search" },
    { label: "Sien nuus en wedstryde", main: true, icon: "lead" },
    { label: "Kry waarskuwings op jou foon", icon: "chat" },
  ],
  slides: [
    { title: "Wat dit is", cards: [{ title: "Jy verkoop dit.", text: "Honey Badger stel elke skool of klub se toep op", strong: true }, { title: "In hul naam", text: "Kenteken en kleure" }, { title: "Engels en Afrikaans", text: "Nuus, wedstryde, kalender en ’n gids" }], more: "Ouers mis kennisgewings in WhatsApp-groepe en papierbriewe. Hierdie toep is een plek vir die skool of klub." },
    { title: "Vir wie dit is", cards: [{ title: "Skole en klubs", text: "Hulle betaal vir die toep" }, { title: "Ouers en lede", text: "Hulle gebruik dit gratis" }, { title: "Plaaslike besighede", text: "Hulle betaal om in die toep gesien te word" }], more: "Dit pas ook by sportklubs, kerke en gemeenskapsgroepe. Baie eienaars kan aan enige skool of klub verkoop." },
    { title: "Hoe jy geld maak", intro: "Jy bepaal die pryse. Ouers gebruik dit gratis.", cards: [{ title: "Opstelfooi", text: "Per skool of klub" }, { title: "Maandelikse toepfooi", text: "Per skool of klub" }, { title: "Lysfooi", text: "Vir plaaslike besighede" }, { title: "Baniere", text: "In die toep" }, { title: "Borgplasings", text: "Soos wedstrydborg van die week" }], more: "Jy verdien wanneer die eerste skool of klub die opstelfooi betaal." },
    { title: "Gratis om te begin", badge: "Gratis om te begin", cards: [{ title: "’n Demoskool", text: "Om aan skole en klubs te wys" }, { title: "Verkoopblaaie", text: "En ’n kort demofilm" }, { title: "’n Besigheidspakket", text: "Om advertensies te verkoop" }, { title: "’n Bekendstellingspakket", text: "Om ouers aan die gang te kry" }], more: "Jy betaal niks om te begin nie." },
    afMonthlyBill,
    moneySlide("Voorbeeldverdienste", [{ amount: schL.apps, tone: "purple" }, { amount: schL.listings, tone: "cyan" }, { amount: schL.banners, tone: "orange" }, { amount: schL.posts, tone: "pink" }], [{ amount: schH.apps, tone: "purple" }, { amount: schH.listings, tone: "cyan" }, { amount: schH.banners, tone: "orange" }, { amount: schH.posts, tone: "pink" }], schL.apps + schL.listings + schL.banners + schL.posts, schH.apps + schH.listings + schH.banners + schH.posts, schL.setup, schH.setup, `Laag: ${formatRand(schL.apps + schL.listings + schL.banners + schL.posts)} per maand en ${formatRand(schL.setup)} eenmalig. Hoog: ${formatRand(schH.apps + schH.listings + schH.banners + schH.posts)} per maand en ${formatRand(schH.setup)} eenmalig. ${note}`),
    { title: "Jou dag", badge: "Deeltyds of voltyds", cards: [{ title: "Help bekendstel", text: "Sodat ouers en lede die toep gebruik" }, { title: "Teken besighede aan", text: "Lyste, baniere en borgplasings" }, { title: "Bly in kontak", text: "Sodat hulle hernu" }, { title: "Kyk na advertensies", text: "Dit moet by ’n skool pas" }, { title: "Kyk na jou verkope", text: "Jou getalle" }], more: "Jy besoek nie skoolhoofde as ’n daaglikse werk nie. Jy help bekendstel en teken besighede aan." },
    { title: "Wie dit goed doen", cards: [{ title: "Ken skole en klubs", text: "En die mense wat dit bestuur" }, { title: "Praat met eienaars", text: "Plaaslike besighede" }, { title: "Betroubaar by skole", text: "En gesinne" }, { title: "Hou aan", text: "Ná ’n nee" }, { title: "Georganiseerd", text: "Opvolg en hernuwings" }, { title: "Vra ’n regverdige fooi", text: "Gemaklik oor prys" }], more: "Jy doen goed as jy betroubaar is rondom skole en jy aanhou ná ’n nee." },
    { title: "Wat jy van Honey Badger kry", cards: [{ title: "Elke skool se toep", text: "Opgestel en gehuisves" }, { title: "Naam en kleure", text: "Honey Badger sit dit op die toep" }, { title: "Opleiding", text: "En die toep bly op datum" }], more: "Jy laai self die besigheidslyste en advertensies. Honey Badger stel die toep op en hou dit op datum." },
    many,
    { title: "Eerlike risiko’s", cards: [{ title: "Eers skole en klubs", text: "Inkomste hang af van hoeveel jy inteken" }, { title: "Ouers moet dit gebruik", text: "Anders sien besighede nie die waarde nie" }, { title: "Geen tegniese werk vir jou nie", text: "Honey Badger stel elke skool se toep op in sy eie naam", good: true }], more: "As skole nie inteken nie, of ouers nie die toep gebruik nie, is daar minder om te verdien." },
    afNext,
  ],
};

const bkL = {
  fees: booksExample.low.businesses * booksExample.low.monthlyEach,
  add: booksExample.low.addOns * booksExample.low.addOnEach,
  setup: booksExample.low.businesses * booksExample.low.setupEach,
  old: booksExample.low.oldBooks * booksExample.low.oldBooksEach,
  train: booksExample.low.training * booksExample.low.trainingEach,
};
const bkH = {
  fees: booksExample.high.businesses * booksExample.high.monthlyEach,
  add: booksExample.high.addOns * booksExample.high.addOnEach,
  setup: booksExample.high.businesses * booksExample.high.setupEach,
  old: booksExample.high.oldBooks * booksExample.high.oldBooksEach,
  train: booksExample.high.training * booksExample.high.trainingEach,
};

export const booksFitQuestionsAf = qs([
  ["Hoe voel jy oor werk met syfers?", "Ek is netjies en versigtig", "Ek kan dit doen", "Ek vermy syfers"],
  ["’n Eienaar verstaan nie hoe om ’n faktuur in die stelsel te stuur nie. Wat doen jy?", "Verduidelik geduldig in gewone woorde", "Stuur die gids", "Sê hulle moet dit self uitwerk"],
  ["’n Vriend vra hoeveel ’n besigheid wat jy ingeteken het verlede maand gemaak het. Wat doen jy?", "Sê niks. Hul geld bly privaat", "Gee ’n rowwe idee", "Vertel die syfer"],
  ["’n Besigheid se boeke is ses maande agter. Hoe sal jy help?", "Help om die ou boeke te laai, stap vir stap", "Sê hulle moet eers self inhaal", "Los dit"],
  ["’n Besigheid sê nie nou nie. Wat doen jy?", "Volg oor ’n paar weke op", "Probeer nog een keer", "Ek kontak hulle nooit weer nie"],
  ["Hoe voel jy daaroor om vir ’n opstelfooi en ’n maandelikse fooi te vra?", "Gemaklik. Dit is regverdig", "’n Bietjie senuweeagtig, maar ek kan", "Ek sal liewer nie"],
  ["Hoe hou jy tred met opvolg en maandelikse betalings?", "’n Kalender of ’n lys, altyd betyds", "Ek onthou meestal", "Ek vergeet dikwels"],
  ["Hoeveel ure per week kan jy gee?", "Meer as 20", "10 tot 20", "Minder as 10"],
  ["’n Ander eienaar verkoop ook aan besighede naby jou. Hoe voel jy?", "Reg. Ek hou aan", "’n Bietjie ongemaklik", "Ek los dit"],
  ["Hoekom wil jy hierdie besigheid hê?", "Om klein besighede te help om hul boeke op datum te hou", "Vir ekstra geld aan die kant", "Ek is nog nie seker nie"],
]);

export const booksBusinessAf: BusinessPageData = {
  kicker: "Jy verkoop dit. Honey Badger stel elke besigheid se stelsel op",
  title: "Boekhoudingstelsel",
  lede: "Jy verkoop ’n eenvoudige stelsel vir boeke. Besighede stuur fakture, bring bankstate in, en sien verslae. Dit is net boeke.",
  stepsLabel: "Drie stappe",
  testPath: "/business/bookkeeping-system/test",
  interestPath: "/business/bookkeeping-system/interest",
  hero: {
    src: "/shop/08-bookkeeping-system-600.webp",
    alt: "’n Skootrekenaar wat fakture, geld in en geld uit, en verslae wys, langs ’n notaboek en ’n sakrekenaar.",
    frame: "shop",
  },
  steps: [
    { label: "Stuur jou fakture", icon: "paid" },
    { label: "Bring jou bankstaat in", main: true, icon: "chart" },
    { label: "Sien jou verslae", icon: "search" },
  ],
  slides: [
    { title: "Wat dit is", cards: [{ title: "Jy verkoop dit.", text: "Honey Badger stel elke stelsel op", strong: true }, { title: "Net boeke", text: "Fakture, bankstate en verslae" }, { title: "In hul naam", text: "Naam en logo op fakture" }], more: "Dit is boeke alleen. Geen bemarking, plasings of navrae nie." },
    { title: "Vir wie dit is", cards: [{ title: "Klein besighede", text: "Wat hul eie boeke doen" }, { title: "Agter met die boeke", text: "Ou boeke kan gelaai word" }], more: "Hulle wil weet wat ingekom en uitgegaan het, sonder ’n duur boekhouer." },
    { title: "Hoe jy geld maak", intro: "Jy bepaal die pryse.", cards: [{ title: "Opstelfooi", text: "Per besigheid" }, { title: "Maandelikse fooi", text: "Per besigheid" }, { title: "Ou boeke", text: "’n Fooi om agterstallige boeke te laai" }, { title: "Opleiding", text: "Om personeel op te lei" }, { title: "Ekstras", text: "Soos betaalstaat of meer gebruikers" }], more: "Jy verdien wanneer die eerste besigheid die opstelfooi betaal." },
    { title: "Gratis om te begin", badge: "Gratis om te begin", cards: [{ title: "’n Demostelsel", text: "Om aan besighede te wys" }, { title: "Verkoopblaaie", text: "En ’n kort demofilm" }, { title: "Verkoopopleiding", text: "Hoe om dit te verkoop" }, { title: "’n Gids", text: "Om elke besigheid se mense op te lei" }, { title: "’n Prysgids", text: "Opstel, maandeliks en ekstras" }], more: "Jy betaal niks om te begin nie. Jy lei elke besigheid se mense op met die gids." },
    afMonthlyBill,
    moneySlide("Voorbeeldverdienste", [{ amount: bkL.fees, tone: "purple" }, { amount: bkL.add, tone: "cyan" }], [{ amount: bkH.fees, tone: "purple" }, { amount: bkH.add, tone: "cyan" }], bkL.fees + bkL.add, bkH.fees + bkH.add, bkL.setup + bkL.old + bkL.train, bkH.setup + bkH.old + bkH.train, `Laag: ${formatRand(bkL.fees + bkL.add)} per maand en ${formatRand(bkL.setup + bkL.old + bkL.train)} eenmalig. Hoog: ${formatRand(bkH.fees + bkH.add)} per maand en ${formatRand(bkH.setup + bkH.old + bkH.train)} eenmalig. ${note}`),
    { title: "Jou dag", badge: "Deeltyds of voltyds", cards: [{ title: "Wys die demo", text: "Aan klein besighede" }, { title: "Lei hul mense op", text: "Met die gids" }, { title: "Help met ou boeke", text: "As hulle agter is" }, { title: "Antwoord vrae", text: "Eenvoudige hoe-om" }, { title: "Bly in kontak", text: "Sodat hulle aanhou betaal" }, { title: "Kyk na jou verkope", text: "Jou getalle" }], more: "Hoe vol die dag is, hang van jou af." },
    { title: "Wie dit goed doen", cards: [{ title: "Netjies met syfers", text: "Versigtig" }, { title: "Geduldig", text: "Verduidelik in gewone woorde" }, { title: "Hou geld privaat", text: "Besigheidsyfers bly hul s’n" }, { title: "Hou aan", text: "Ná ’n nee" }, { title: "Georganiseerd", text: "Opvolg en maandelikse betalings" }], more: "Jy doen goed as jy versigtig is met syfers en jy mense se geld privaat hou." },
    { title: "Wat jy van Honey Badger kry", cards: [{ title: "Elke stelsel", text: "Opgestel en gehuisves" }, { title: "Naam en logo", text: "Op fakture en verslae" }, { title: "Opleiding vir jou", text: "En die stelsel bly veilig" }, { title: "Rugsteun", text: "Elke besigheid se boeke" }, { title: "Betalings", text: "En maandelikse hernuwings" }], more: "Geen tegniese werk vir jou nie: Honey Badger stel elke stelsel op, hou dit veilig en gerugsteun, en hanteer die betalings." },
    many,
    { title: "Eerlike risiko’s", cards: [{ title: "Eers besighede", text: "Inkomste hang af van hoeveel jy inteken" }, { title: "Geen tegniese werk vir jou nie", text: "Honey Badger stel elke stelsel op", good: true }], more: "As besighede nie inteken nie, is daar minder om te verdien." },
    afNext,
  ],
};

const soL = {
  fees: socialExample.low.businesses * socialExample.low.monthlyEach,
  ads: socialExample.low.adBuyers * socialExample.low.adEach,
  pages: socialExample.low.extraPages * socialExample.low.extraEach,
  setup: socialExample.low.businesses * socialExample.low.setupEach,
  train: socialExample.low.training * socialExample.low.trainingEach,
};
const soH = {
  fees: socialExample.high.businesses * socialExample.high.monthlyEach,
  ads: socialExample.high.adBuyers * socialExample.high.adEach,
  pages: socialExample.high.extraPages * socialExample.high.extraEach,
  setup: socialExample.high.businesses * socialExample.high.setupEach,
  train: socialExample.high.training * socialExample.high.trainingEach,
};

export const socialFitQuestionsAf = qs([
  ["Hoe voel jy oor sosiale media?", "Ek geniet dit en ek weet hoe ’n goeie plasing lyk", "Ek gebruik dit nou en dan", "Ek vermy dit"],
  ["Hoe voel jy daaroor om met ’n plaaslike eienaar te praat wat jy nie ken nie?", "Ek geniet dit", "Ek kan dit doen as ek ’n teks het", "Ek sal liewer nie"],
  ["’n Plasing is gereed, maar daar is ’n spelfout. Wat doen jy?", "Maak dit reg voor dit uitgaan", "Los dit as dit klein is", "Ignoreer dit"],
  ["’n Eienaar vra hoe om ’n navraag in die stelsel te antwoord. Wat doen jy?", "Wys vir hulle stap vir stap", "Stuur die gids", "Sê hulle moet dit self uitwerk"],
  ["’n Besigheid sê nie nou nie. Wat doen jy?", "Volg oor ’n paar weke op", "Probeer nog een keer", "Ek kontak hulle nooit weer nie"],
  ["Hoe voel jy daaroor om vir ’n opstelfooi en ’n maandelikse fooi te vra?", "Gemaklik. Dit is regverdig", "’n Bietjie senuweeagtig, maar ek kan", "Ek sal liewer nie"],
  ["Hoe hou jy tred met opvolg en maandelikse betalings?", "’n Kalender of ’n lys, altyd betyds", "Ek onthou meestal", "Ek vergeet dikwels"],
  ["Hoeveel ure per week kan jy gee?", "Meer as 20", "10 tot 20", "Minder as 10"],
  ["’n Ander eienaar verkoop ook naby jou. Hoe voel jy?", "Reg. Ek hou aan", "’n Bietjie ongemaklik", "Ek los dit"],
  ["Hoekom wil jy hierdie besigheid hê?", "Om besighede te help om aanlyn gesien te word", "Vir ekstra geld aan die kant", "Ek is nog nie seker nie"],
]);

export const socialBusinessAf: BusinessPageData = {
  kicker: "Jy verkoop dit. Honey Badger stel elke stelsel op",
  title: "Sosiale plasings en navraagstelsel",
  lede: "Jy verkoop ’n stelsel wat op ’n besigheid se sosiale bladsye plaas en elke navraag opvolg. Dit is net plasings en navrae.",
  stepsLabel: "Drie stappe",
  testPath: "/business/social-posting-and-lead-system/test",
  interestPath: "/business/social-posting-and-lead-system/interest",
  hero: {
    src: "/shop/09-social-posting-600.webp",
    alt: "’n Skootrekenaar wat ’n plasingskalender wys, langs ’n foon met ’n lys vir sosiale bladsye.",
    frame: "shop",
  },
  steps: [
    { label: "Plasings gaan vir jou uit", icon: "chat" },
    { label: "Elke navraag kry ’n antwoord", main: true, icon: "lead" },
    { label: "Navrae word opgevolg tot hulle koop", icon: "paid" },
  ],
  slides: [
    { title: "Wat dit is", cards: [{ title: "Jy verkoop dit.", text: "Honey Badger stel elke stelsel op", strong: true }, { title: "Net plasings en navrae", text: "Geen boekhouding nie" }, { title: "In hul styl", text: "Die stelsel beplan die plasings" }], more: "Besighede se bladsye raak stil en navrae word koud. Hierdie stelsel plaas en volg op." },
    { title: "Vir wie dit is", cards: [{ title: "Plaaslike besighede", text: "Wat aanlyn gesien wil word" }, { title: "Besige eienaars", text: "Wat nie self wil plaas nie" }], more: "Elke opmerking en boodskap kry ’n vinnige antwoord, selfs ná ure." },
    { title: "Hoe jy geld maak", intro: "Jy bepaal die pryse.", cards: [{ title: "Opstelfooi", text: "Per besigheid" }, { title: "Maandelikse fooi", text: "Per besigheid" }, { title: "Betaalde advertensies", text: "Om dit op te stel en te laat loop" }, { title: "Meer bladsye", text: "’n Ekstra maandelikse fooi" }, { title: "Opleiding", text: "Om personeel op te lei" }], more: "Jy verdien wanneer die eerste besigheid die opstelfooi betaal. Die stelsel skryf en beplan plasings met slim outomatisering." },
    { title: "Gratis om te begin", badge: "Gratis om te begin", cards: [{ title: "’n Demostelsel", text: "Wys die plasings en antwoorde" }, { title: "Verkoopblaaie", text: "En ’n kort demofilm" }, { title: "Verkoopopleiding", text: "Hoe om dit te verkoop" }, { title: "’n Gids", text: "Om hul mense op te lei" }, { title: "’n Prysgids", text: "Opstel, maandeliks, advertensies en ekstras" }], more: "Jy betaal niks om te begin nie." },
    afMonthlyBill,
    moneySlide("Voorbeeldverdienste", [{ amount: soL.fees, tone: "purple" }, { amount: soL.ads, tone: "orange" }, { amount: soL.pages, tone: "cyan" }], [{ amount: soH.fees, tone: "purple" }, { amount: soH.ads, tone: "orange" }, { amount: soH.pages, tone: "cyan" }], soL.fees + soL.ads + soL.pages, soH.fees + soH.ads + soH.pages, soL.setup + soL.train, soH.setup + soH.train, `Laag: ${formatRand(soL.fees + soL.ads + soL.pages)} per maand en ${formatRand(soL.setup + soL.train)} eenmalig. Hoog: ${formatRand(soH.fees + soH.ads + soH.pages)} per maand en ${formatRand(soH.setup + soH.train)} eenmalig. ${note}`, [{ amount: soL.train, tone: "pink" }, { amount: soL.setup, tone: "orange" }], [{ amount: soH.train, tone: "pink" }, { amount: soH.setup, tone: "orange" }]),
    { title: "Jou dag", badge: "Deeltyds of voltyds", cards: [{ title: "Wys die demo", text: "Aan plaaslike besighede" }, { title: "Lei hul mense op", text: "Met die gids" }, { title: "Kyk na plasings", text: "Voor dit uitgaan" }, { title: "Stel advertensies op", text: "En kyk of dit werk" }, { title: "Bly in kontak", text: "Sodat hulle aanhou betaal" }, { title: "Kyk na jou verkope", text: "Jou getalle" }], more: "Hoe vol die dag is, hang van jou af." },
    { title: "Wie dit goed doen", cards: [{ title: "Hou van sosiale media", text: "En weet hoe ’n goeie plasing lyk" }, { title: "Praat met eienaars", text: "Maklik" }, { title: "’n Oog vir spelling", text: "En hoe dinge lyk" }, { title: "Hou aan", text: "Ná ’n nee" }, { title: "Georganiseerd", text: "Opvolg en betalings" }, { title: "Vra ’n regverdige fooi", text: "Gemaklik oor prys" }], more: "Jy doen goed as jy ’n oog het vir plasings en jy aanhou ná ’n nee." },
    { title: "Wat jy van Honey Badger kry", cards: [{ title: "Elke stelsel", text: "Opgestel en aan sosiale bladsye gekoppel" }, { title: "Plasings", text: "Die stelsel skryf en beplan dit in die besigheid se styl" }, { title: "Opleiding", text: "En die stelsel bly veilig" }, { title: "Betalings", text: "En maandelikse hernuwings" }], more: "Geen tegniese werk vir jou nie: Honey Badger stel elke stelsel op, die stelsel skryf die plasings, en Honey Badger hou dit op datum." },
    many,
    { title: "Eerlike risiko’s", cards: [{ title: "Eers besighede", text: "Inkomste hang af van hoeveel jy inteken" }, { title: "Geen tegniese werk vir jou nie", text: "Honey Badger stel elke stelsel op", good: true }], more: "As besighede nie inteken nie, is daar minder om te verdien." },
    afNext,
  ],
};

const lowMonthly = sportExample.low.athletes * sportExample.low.programmeEach + sportExample.low.scouts * sportExample.low.scoutEach + sportExample.low.kit;
const lowCamp = sportExample.low.campPlaces * sportExample.low.campEach;
const highMonthly =
  sportExample.high.athletes * sportExample.high.programmeEach +
  sportExample.high.scouts * sportExample.high.scoutEach +
  sportExample.high.kit +
  sportExample.high.sponsors * sportExample.high.sponsorEach;
const highOnce = sportExample.high.campPlaces * sportExample.high.campEach + sportExample.high.signing;

export const sportFitQuestionsAf = qs([
  ["Hoe goed ken jy die sport waarin jy sal werk?", "Ek ken dit goed en ek gee om vir jong mense", "Ek ken dit redelik", "Ek ken dit nie"],
  ["’n Ouer vra of hul kind ’n kontrak sal kry. Wat sê jy?", "Ek is eerlik. Ek belowe nooit ’n kontrak nie", "Ek sê daar is ’n goeie kans", "Ek belowe ’n kontrak"],
  ["’n Talentoeker wil ’n 16-jarige speler direk kontak. Wat doen jy?", "Alle kontak gaan deur jou, met ouers se goedkeuring", "Ek gee die nommer", "Ek los dit"],
  ["Hoe voel jy daaroor om jong atlete se besonderhede en foto’s privaat te hou?", "Baie streng. Dit bly privaat", "Ek probeer", "Ek deel dit as iemand vra"],
  ["Hoe goed is jy om kampe, toere en besprekings te beplan?", "Ek is georganiseerd en geniet dit", "Ek kan dit doen met hulp", "Ek vermy beplanning"],
  ["’n Atleet verbeter nie. Wat doen jy?", "Kyk na die plan en praat met die atleet en die ouers", "Wag en kyk", "Los hulle"],
  ["Hoe voel jy daaroor om ouers vir program- en kampfooie te vra?", "Gemaklik. Dit is regverdig", "’n Bietjie senuweeagtig, maar ek kan", "Ek sal liewer nie"],
  ["Hoe hou jy tred met uitslae, betalings en boodskappe?", "’n Lys, altyd op datum", "Ek onthou meestal", "Ek vergeet dikwels"],
  ["Hoeveel ure per week kan jy gee?", "Meer as 20", "10 tot 20", "Minder as 10"],
  ["Hoekom wil jy hierdie besigheid hê?", "Om jong atlete te help ontwikkel, sonder om ’n kontrak te belowe", "Vir ekstra geld aan die kant", "Ek is nog nie seker nie"],
]);

export const sportBusinessAf: BusinessPageData = {
  kicker: "Jy bestuur dit. Honey Badger stel die stelsel op",
  title: "Sportbestuur- en talentagentskapstelsel",
  lede: "Jy bestuur jou eie sportakademie of talentagentskap. Dit is net sport.",
  stepsLabel: "Drie stappe",
  testPath: "/business/sport-management-talent-agency/test",
  interestPath: "/business/sport-management-talent-agency/interest",
  hero: {
    src: "/shop/14-sport-management-600.webp",
    alt: "Atlete op ’n sportveld, langs ’n lys van spelerontwikkeling, talent, spanne en soektogte.",
    frame: "shop",
  },
  steps: [
    { label: "Bou elke atleet se profiel en punte", icon: "lead" },
    { label: "Talentoekers en afrigters kry hulle deur jou", main: true, icon: "search" },
    { label: "Bestuur kampe, toere en die winkel", icon: "box" },
  ],
  slides: [
    { title: "Visie en missie", cards: [{ title: "Jy bestuur dit.", text: "Honey Badger stel die stelsel in jou naam op", strong: true }, { title: "Net sport", text: "Nie skoolnuus vir ouers nie" }, { title: "Geen kontrakbelofte nie", text: "Jy is eerlik oor kanse" }], more: "Jy bestuur jou eie akademie of agentskap. Profiele, punte uit 10, ranglyste, hoogtepunte, talentoekers en kampe. Die bladsy belowe nooit ’n kontrak nie." },
    { title: "Vir wie dit is", cards: [{ title: "Jong atlete", text: "En hul ouers" }, { title: "Talentoekers en afrigters", text: "Alle kontak gaan deur jou" }, { title: "Onder 18", text: "Ouers keur alles goed" }], more: "Ouers keur alles goed vir atlete onder 18. Jy hou besonderhede privaat." },
    { title: "Hoe jy geld maak", intro: "Jy bepaal die pryse. Jy verdien van die eerste atleet se programfooi.", cards: [{ title: "Programfooie", text: "En oefenplanne" }, { title: "Kampe en toere", text: "Besprekingsfooie" }, { title: "Spanklere", text: "Wins uit die winkel" }, { title: "Talentoekertoegang", text: "’n Fooi om te soek" }, { title: "’n Ooreengekome fooi", text: "Wanneer ’n atleet teken, skriftelik en volgens die sport se reëls" }, { title: "Plaaslike borgskappe", text: "Wat jy reël" }], more: "Daar is ses maniere. Jy belowe nooit ’n kontrak nie." },
    { title: "Gratis om te begin", badge: "Gratis om te begin", cards: [{ title: "In jou naam", text: "Die stelsel se voorkoms" }, { title: "Bekendstellingspakket", text: "Vir die eerste atlete en ouers" }, { title: "Ouertoestemming", text: "Vorms is ingesluit" }, { title: "’n Gids", text: "Profiele, punte en ranglyste" }, { title: "Kampe en winkel", text: "Gereed om te verkoop" }], more: "Jy betaal niks om te begin nie." },
    afMonthlyBill,
    {
      title: "Voorbeeldverdienste",
      money: {
        lowLabel: "Laag",
        highLabel: "Hoog",
        lowSegments: [
          { amount: sportExample.low.athletes * sportExample.low.programmeEach, tone: "purple" },
          { amount: sportExample.low.scouts * sportExample.low.scoutEach, tone: "cyan" },
          { amount: sportExample.low.kit, tone: "orange" },
        ],
        highSegments: [
          { amount: sportExample.high.athletes * sportExample.high.programmeEach, tone: "purple" },
          { amount: sportExample.high.scouts * sportExample.high.scoutEach, tone: "cyan" },
          { amount: sportExample.high.kit, tone: "orange" },
          { amount: sportExample.high.sponsors * sportExample.high.sponsorEach, tone: "pink" },
        ],
        lowTotal: lowMonthly,
        highTotal: highMonthly,
        totalSuffix: "per maand",
        onceOff: { heading: "Eenmalig", lowLabel: "Laag", highLabel: "Hoog", low: lowCamp, high: highOnce },
        foot: "Voor koste.",
        more: `Laag: ${formatRand(lowMonthly)} per maand en ${formatRand(lowCamp)} eenmalig. Hoog: ${formatRand(highMonthly)} per maand en ${formatRand(highOnce)} eenmalig. ${note}`,
      },
    },
    { title: "Jou dag", badge: "Deeltyds of voltyds", cards: [{ title: "Oefen en toets", text: "Of laat afrigters dit doen" }, { title: "Laai uitslae", text: "Punte en hoogtepunte" }, { title: "Praat met ouers", text: "En kry goedkeuring" }, { title: "Kyk na talentoekers", text: "Alle kontak gaan deur jou" }, { title: "Beplan kampe", text: "Toere en die winkel" }, { title: "Kry borge", text: "En bly in kontak met klubs en skole" }], more: "Hoe vol die dag is, hang van jou af." },
    { title: "Wie dit goed doen", cards: [{ title: "Ken ’n sport", text: "En gee om vir jong mense" }, { title: "Die atleet eerste", text: "Hul welstand kom eerste" }, { title: "Ouers vertrou jou", text: "Jy praat oop" }, { title: "Volg die reëls", text: "Vir kinders en agente" }, { title: "Eerlik", text: "Jy belowe nooit ’n kontrak nie" }, { title: "Georganiseerd", text: "Kontakte by skole en klubs" }], more: "Jy doen goed as jy eerlik is oor kanse en jy ouers se goedkeuring eerste sit." },
    { title: "Wat jy van Honey Badger kry", cards: [{ title: "In jou naam", text: "En op datum gehou" }, { title: "Besonderhede veilig", text: "Ouertoestemming is ingebou" }, { title: "Punte en ranglyste", text: "Uitgewerk vir jou" }, { title: "Aanlyn betalings", text: "Programme, kampe en klere" }, { title: "Opleiding", text: "Vir jou en jou afrigters" }, { title: "Hulp per e-pos", text: "As jy vasval" }], more: "Geen tegniese werk vir jou nie: Honey Badger stel jou akademiestelsel op, werk die punte uit, hou besonderhede veilig, en hanteer die aanlyn betalings." },
    many,
    { title: "Eerlike risiko’s", cards: [{ title: "Eers atlete", text: "Inkomste hang af van hoeveel atlete aansluit" }, { title: "Geen tegniese werk vir jou nie", text: "Honey Badger stel die stelsel op en hou besonderhede veilig", good: true }], more: "As atlete nie aansluit nie, is daar minder om te verdien. Jy belowe nooit ’n kontrak nie." },
    afNext,
  ],
};
