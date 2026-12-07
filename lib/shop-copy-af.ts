export type ShopAfCopy = {
  name: string;
  description: string;
  built_for: string;
  also_works_for: readonly string[];
  detail?: string;
  note?: string;
};

export const shopCopyAf: Record<string, ShopAfCopy> = {
  "multi-supplier-search": {
    name: "Soek oor baie verskaffers",
    description: "Soek en vergelyk oor baie verskaffers heen.",
    built_for:
      "’n Soektog vir meubels en huishoudelike goed, waar ’n koper produkte van meer as een verskaffer op een plek kan filter en vergelyk.",
    also_works_for: ["Boumateriaal", "Motoronderdele", "Landbougereedskap"],
  },
  "company-management-system": {
    name: "Maatskappybestuurstelsel",
    description:
      "’n Toe-lus maatskappybestuurstelsel, met slim outomatisering van die eerste navraag tot die finale faktuur.",
    detail:
      "In gewone woorde: die werk loop van die eerste navraag tot by die finale faktuur, in een stelsel.",
    built_for:
      "Om ’n groep maatskappye van een selfoon-eerste stelsel te bestuur, van ’n nuwe navraag tot by die verkoop en die faktuur.",
    also_works_for: [
      "’n Winkel met meer as een tak",
      "’n Verspreidingsgroep",
      "’n Diensbesigheid wat navrae van sosiale media kry",
    ],
  },
  "complete-business-system": {
    name: "Volledige besigheidstelsel",
    description: "’n Volledige besigheidstelsel in een rekenaarprogram.",
    built_for:
      "Verkope, voorraad, aflewerings en die boeke, saam in een rekenaarstelsel.",
    also_works_for: [
      "’n Fabriek wat voorraad hou",
      "’n Groothandel",
      "’n Handel wat aflewerings doen",
    ],
  },
  "industrial-catalogue": {
    name: "Nywerheidskatalogus met kwotasie-mandjie",
    description: "’n Nywerheidskatalogus met ’n kwotasie-mandjie.",
    built_for:
      "’n Handel in laers en kragoordrag, sodat ’n koper ’n onderdeel kan kry en ’n kwotasie kan vra.",
    also_works_for: [
      "Enige verskaffer van onderdele",
      "Gereedskap en hardeware",
      "Landboutoerusting",
    ],
  },
  "branded-storefront-app": {
    name: "Handelsmerk-winkeltoep",
    description: "’n Handelsmerk-winkeltoep.",
    built_for:
      "’n Meubelkoper wat ’n handelsmerk-katalogus op ’n foon wil blaai en ’n navraag wil stuur.",
    also_works_for: [
      "’n Klerewinkel",
      "’n Huishoudelike winkel",
      "Enige spesialiswinkel wat sy eie foonwinkel wil hê",
    ],
  },
  "town-business-directory": {
    name: "Dorpsbesigheidsgids",
    description: "’n Dorpsgids van goedgekeurde plaaslike besighede.",
    built_for:
      "Inwoners en besoekers wat goedgekeurde plaaslike besighede in een dorp wil kry, en besighede wat wil aansoek doen om gelys te word.",
    also_works_for: [
      "Enige ander dorp of voorstad",
      "’n Toerismegebied",
      "’n Sakekamer-gids",
    ],
  },
  "school-community-app": {
    name: "Skoolgemeenskap-toep",
    description: "’n Skoolgemeenskap-toep: nuus, sport, klub en gids.",
    built_for:
      "’n Skoolgemeenskap wat nuus, sportnuus, ’n ledeklub en ’n plaaslike gids nodig het, met Afrikaans in gedagte.",
    also_works_for: [
      "’n Ander skool",
      "’n Sportklub",
      "’n Kerk of gemeenskapsorganisasie",
    ],
  },
  "bookkeeping-system": {
    name: "Boekhoudstelsel",
    description: "Boekhouding: fakture, invoer van bankstate, en verslae.",
    built_for:
      "’n Besigheid wat fakture, ’n manier om bankstate in te bring, en duidelike verslae nodig het, sonder ’n swaar geldstelsel.",
    also_works_for: [
      "’n Klein professionele praktyk",
      "’n Ambagsbesigheid",
      "’n Sybesigheid wat skoon boeke nodig het",
    ],
  },
  "social-posting-and-lead-system": {
    name: "Sosiale plasings- en navraagstelsel",
    description:
      "’n Stelsel vir plasings en nuwe klante, plus ’n volledige sosiale opstelling.",
    built_for:
      "’n Besigheid wat profiele, ’n voorkoms, ’n inhoudsplan, gereelde plasings en ’n pad van belangstelling na ’n navraag nodig het.",
    also_works_for: [
      "’n Plaaslike winkel",
      "’n Professionele praktyk",
      "Enige handelsmerk wat gereelde plasings en ’n duidelike pad van ’n boodskap na ’n navraag nodig het",
    ],
  },
  "supplier-marketplace": {
    name: "Verskaffersmark",
    description: "’n Verskaffersmark vir diensversoeke, in die styl van Uber.",
    built_for:
      "’n Mens kies ’n diens, kies uit gelyste verskaffers, en word gekoppel, op Android en iOS.",
    note: "Hierdie een word nog gebou. Dit is nie gereed om te bestuur nie, en aansoeke is nie oop nie.",
    also_works_for: [
      "Huisdienste soos loodgieterwerk of elektriese werk",
      "Vervoer of aflewerings",
      "Verskaffers vir geleenthede",
    ],
  },
  "player-development-app": {
    name: "Spelerontwikkeling-toep",
    description: "Spelerontwikkeling, plus profiele wat talentoekers kan sien.",
    built_for:
      "Spelers wat wil ontwikkel, ’n profiel wil hou, en deur talentoekers gesien wil word. Dit is eers vir rugbyspelers gevorm. Die toep is nog ’n private voorskou, nie ’n openbare bekendstelling nie.",
    note: "Hierdie een is nog ’n private voorskou. Dit is nie ’n openbare bekendstelling nie, en aansoeke is nie oop nie.",
    also_works_for: [
      "Krieket of hokkie",
      "’n Skool- of klubpad in ’n ander sport",
      "Enige sport waar jong spelers deur talentoekers gesien moet word",
    ],
  },
};
