export type ShopAfCopy = {
  name: string;
  description: string;
  built_for: string;
  also_works_for: readonly string[];
  features?: readonly string[];
  detail?: string;
  note?: string;
  image_alt?: string;
};

export const shopCopyAf: Record<string, ShopAfCopy> = {
  "multi-supplier-search": {
    name: "Meubelverskaffer-soektog",
    description: "Kopers vergelyk meubelpryse van baie verskaffers op een plek.",
    image_alt:
      "’n Skootrekenaar op ’n tafel wat ’n meubelsoektog wys, met teëls om te soek, verskaffers te vergelyk, en inligting te vra.",
    built_for:
      "’n Soektog vir meubels en huishoudelike goed, waar ’n koper produkte van meer as een verskaffer op een plek kan filter en vergelyk.",
    also_works_for: ["Boumateriaal", "Motoronderdele", "Landbougereedskap"],
  },
  "company-management-system": {
    name: "Maatskappybestuurstelsel",
    description:
      "’n Toe-lus maatskappybestuurstelsel, met slim outomatisering van die eerste navraag tot die finale faktuur.",
    image_alt:
      "’n Donker skerm vir navrae, kwotasies, fakture, voorraad, besoeke, verkope en kontantvloei, langs ’n persoon in ’n pak.",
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
    description:
      "Verkoop ’n slim stelsel wat ’n maatskappy se bemarking, plasings, navrae en boeke doen.",
    image_alt:
      "’n Skootrekenaar met grafieke vir verkope, voorraad en ’n kaart, langs teëls vir bemarking, verkope, finansies en voorraad.",
    built_for:
      "’n Maatskappy wat sy bemarking, plasings, navrae en boeke in een stelsel wil hê, op ’n rekenaar of ’n foon.",
    also_works_for: [
      "’n Salon, restaurant of plaaslike winkel",
      "’n Eenpersoon- of familiebesigheid",
      "’n Groeiende maatskappy wat meer navrae wil hê",
    ],
  },
  "industrial-catalogue": {
    name: "Nywerheidskatalogus met kwotasie-mandjie",
    description:
      "Verkoop ’n foonkatalogus sodat ’n koper ’n onderdeel kan soek, voorraad kan sien en ’n kwotasie kan stuur.",
    image_alt:
      "Laers, ratte en ’n ketting op ’n bank, langs ’n foon wat ’n onderdelekatalogus en ’n kwotasie-mandjie wys.",
    built_for:
      "Groothandelaars, fabrieke en enige ander verskaffer wat wil hê kopers soek volgens onderdeelnommer, naam of grootte, sien of dit in voorraad is, en een kwotasie stuur.",
    also_works_for: [
      "’n Verskaffer van laers, ratte, bande of gereedskap",
      "’n Fabriek met ’n produkreeks",
      "Enige ander verskaffer met ’n lys produkte",
    ],
  },
  "branded-storefront-app": {
    name: "Handelsmerk-winkeltoep",
    description:
      "Verkoop ’n winkeltoep in die winkel se eie naam. Kopers blaai, sien spesiale aanbiedinge en stuur ’n bestelling.",
    image_alt:
      "’n Foon wat ’n meubelwinkel wys, met banke, beddens en eetkamermeubels, langs ’n leerbank in ’n kamer.",
    built_for:
      "Enige winkel wat aan die publiek verkoop en sy eie toep wil hê, in sy naam en kleure, met reekse, spesiale aanbiedinge en foonwaarskuwings.",
    also_works_for: [
      "’n Klerewinkel",
      "’n Huishoudelike winkel",
      "’n Meubelwinkel",
    ],
  },
  "town-business-directory": {
    name: "Dorpsbesigheidsgids",
    description:
      "Bestuur die gids vir jou eie dorp. Plaaslike besighede betaal om gelys te word. Inwoners gebruik dit verniet.",
    image_alt:
      "’n Skootrekenaar en ’n foon op ’n koffietafel, wat ’n dorpsgids wys met teëls vir winkels, kos, dienste en meer.",
    built_for:
      "Een eienaar bestuur die gids vir een dorp of gebied. Plaaslike besighede betaal om gelys, uitgelig of geadverteer te word. Inwoners soek verniet.",
    also_works_for: [
      "’n Klein dorp",
      "’n Voorstad",
      "’n Toerismegebied",
    ],
  },
  "school-community-app": {
    name: "Skoolgemeenskap-toep",
    description:
      "Verkoop ’n eie toep aan skole en klubs. Ouers sien nuus en wedstryde. Plaaslike besighede betaal om gesien te word.",
    image_alt:
      "’n Foon wat ’n skooltoep wys met teëls vir nuus, geleenthede, sport en die gemeenskap, langs ’n stapel boeke.",
    built_for:
      "Skole en klubs wat hul eie toep wil hê vir nuus, wedstryde en foonwaarskuwings, in Engels en Afrikaans. Plaaslike besighede betaal om gesien te word. Ouers en lede gebruik dit verniet.",
    also_works_for: [
      "’n Laer- of hoërskool",
      "’n Sportklub",
      "’n Kerk of gemeenskapsgroep",
    ],
  },
  "bookkeeping-system": {
    name: "Boekhoudstelsel",
    description:
      "Verkoop ’n eenvoudige stelsel net vir boeke. Besighede stuur fakture, bring bankstate in en sien verslae.",
    image_alt:
      "’n Skootrekenaar wat fakture, geld in en geld uit, en verslae wys, langs ’n notaboek en ’n sakrekenaar.",
    built_for:
      "Klein besighede wat hul eie boeke op ’n rekenaar of ’n foon doen. Jy verkoop die stelsel. Honey Badger stel elkeen op. Dit is net boeke.",
    also_works_for: [
      "’n Klein winkel of familiebesigheid",
      "’n Bouer, loodgieter of elektrisiën",
      "’n Nuwe besigheid wat nou begin",
    ],
  },
  "social-posting-and-lead-system": {
    name: "Sosiale plasings- en navraagstelsel",
    description:
      "’n Stelsel vir plasings en nuwe klante, plus ’n volledige sosiale opstelling.",
    image_alt:
      "’n Skootrekenaar wat ’n plasingskalender wys, langs ’n foon met ’n lys vir sosiale bladsye.",
    built_for:
      "’n Besigheid wat profiele, ’n voorkoms, ’n inhoudsplan, gereelde plasings en ’n pad van belangstelling na ’n navraag nodig het.",
    also_works_for: [
      "’n Plaaslike winkel",
      "’n Professionele praktyk",
      "Enige handelsmerk wat gereelde plasings en ’n duidelike pad van ’n boodskap na ’n navraag nodig het",
    ],
  },
  "sport-management-talent-agency": {
    name: "Sportbestuur- en talentagentskapstelsel",
    description: "Ontwikkel, verteenwoordig, bestuur en laat jou atlete groei in een stelsel.",
    image_alt:
      "Atlete op ’n sportveld, langs ’n lys van spelerontwikkeling, talent, kontrakte, spanne en soektogte.",
    built_for: "Sportakademies, talentagentskappe, klubs en skole.",
    features: [
      "Spelerprofiele met fiksheidstoetsuitslae (naellope, uithouvermoë, krag, spronge), omgesit in ’n eenvoudige punt uit 10",
      "Ranglyste volgens ouderdomsgroep en posisie, met privaatheidskontroles",
      "Video-hoogtepunte wat aan toetsuitslae gekoppel is",
      "Oefen-, kos- en herstelplanne vir elke posisie",
      "Gekeurde talentoekers en afrigters kan na talent soek; alle kontak gaan deur die agentskap",
      "Ouertoestemming en beheer vir spelers onder 18",
      "Bespreek toere en kampe aanlyn",
      "Spanklerewinkel met ’n mandjie en aflewering",
      "Nuus en opdaterings",
    ],
    also_works_for: ["’n Sportakademie", "’n Talentagentskap", "’n Klub", "’n Skool"],
  },
  "on-demand-local-services": {
    name: "Plaaslike dienste-op-aanvraag-toep",
    description:
      "Mense vind en bespreek betroubare plaaslike hulp vir herstelwerk, skoonmaak, die tuin, verf, loodgieterwerk en elektriese werk.",
    image_alt:
      "’n Hand wat ’n foon vashou met teëls vir herstelwerk, skoonmaak, tuinwerk, verf, loodgieterwerk en elektriese werk.",
    detail:
      "In gewone woorde: soek die werk, bespreek dit, stuur ’n boodskap aan die helper, en vra ’n kwotasie.",
    built_for:
      "’n Huishouding wat een plek wil hê om ’n betroubare plaaslike helper te kry, ’n tyd te bespreek, ’n boodskap te stuur, en ’n kwotasie te vra.",
    also_works_for: [
      "’n Skoonmaker of tuinier wat besprekings in een toep wil hê",
      "’n Verwer of ’n herstelman",
      "’n Klein loodgieter- of elektrisiënshandel",
    ],
  },
};
