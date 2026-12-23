import type { FitQuestion } from "@/lib/furniture-fit";

const opt = (a: string, b: string, c: string) => [
  { text: a, points: 2 as const },
  { text: b, points: 1 as const },
  { text: c, points: 0 as const },
];

export const furnitureFitQuestionsAf: readonly FitQuestion[] = [
  { prompt: "Hoe voel jy daaroor om ’n besigheidseienaar te bel, te e-pos of te WhatsApp wat jy nog nooit ontmoet het nie?", options: opt("Ek geniet dit. Ek hou daarvan om met nuwe mense te praat", "Ek kan dit doen as ek ’n teks het", "Ek sal liewer nie") },
  { prompt: "’n Verskaffer sê nee dankie. Wat doen jy?", options: opt("Vra hoekom, en probeer later weer met ’n beter aanbod", "Gaan aan na die volgende een", "Dit sit my vir die dag af") },
  { prompt: "Hoe hou jy tred met mense vir wie jy moet terugbel?", options: opt("Ek skryf dit neer en bel terug wanneer ek gesê het ek sal", "Ek onthou die meeste", "Ek vergeet gewoonlik") },
  { prompt: "Sal jy gelukkig wees om maandelikse ooreenkomste en advertensies aan eienaars te verkoop?", options: opt("Ja, verkoop is reg vir my", "Miskien, as ek opleiding kry", "Nee, ek hou nie van verkoop nie") },
  { prompt: "Hoeveel ure per week kan jy aan hierdie besigheid gee?", options: opt("20 ure of meer", "5 tot 20 ure", "Minder as 5 ure") },
  { prompt: "Die eerste paar maande kan stadig wees terwyl verskaffers aansluit. Hoe voel jy daaroor?", options: opt("Reg. Ek bou iets vir die lang termyn", "Ek kan ’n stadige begin vir ’n rukkie hanteer", "Ek het dadelik geld nodig") },
  { prompt: "Hoe voel jy daaroor om ’n vaste stelsel te volg en jou getalle elke week na te gaan?", options: opt("Ek hou daarvan om ’n stelsel te hê en my getalle te sien", "Ek sal dit doen as dit maklik is", "Ek verkies om dit te vlerk") },
  { prompt: "Is jy gemaklik om ’n selfoontoep en ’n rekenaar vir werk te gebruik?", options: opt("Ja, maklik", "Ek sal leer", "Nie rêrig nie") },
  { prompt: "’n Verskaffer bel met ’n klagte. Wat doen jy?", options: opt("Luister, maak dit vinnig reg en hou hulle tevrede", "Gee dit aan iemand anders", "Vermy die oproep") },
  { prompt: "Hoekom wil jy hierdie besigheid hê?", options: opt("Ek wil my eie inkomste bou en ek is gereed om daarvoor te werk", "Ek is nuuskierig en wil iets nuuts probeer", "Ek wil maklike geld sonder veel moeite hê") },
];

export const sharedFitQuestionsAf: readonly FitQuestion[] = [
  { prompt: "Wil jy finansiële vryheid hê om die lekker dinge in die lewe te doen?", options: opt("Ja", "Soms", "Nee") },
  { prompt: "Sien jy jouself as ’n gemotiveerde mens?", options: opt("Ja", "Soms", "Nee") },
  { prompt: "Het jy al ooit ’n uitdaging in die lewe oorkom?", options: opt("Ja", "Soms", "Nee") },
  { prompt: "Kan jy jou voorstel dat jy jou besigheid bou en meer uit die lewe kry?", options: opt("Ja", "Soms", "Nee") },
  { prompt: "Wil jy jou eie besigheid hê?", options: opt("Ja", "Soms", "Nee") },
];
