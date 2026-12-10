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
    description: "’n Nywerheidskatalogus met ’n kwotasie-mandjie.",
    image_alt:
      "Laers, ratte en ’n ketting op ’n bank, langs ’n foon wat ’n onderdelekatalogus en ’n kwotasie-mandjie wys.",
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
    image_alt:
      "’n Foon wat ’n meubelwinkel wys, met banke, beddens en eetkamermeubels, langs ’n leerbank in ’n kamer.",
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
    image_alt:
      "’n Skootrekenaar en ’n foon op ’n koffietafel, wat ’n dorpsgids wys met teëls vir winkels, kos, dienste en meer.",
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
    image_alt:
      "’n Foon wat ’n skooltoep wys met teëls vir nuus, geleenthede, sport en die gemeenskap, langs ’n stapel boeke.",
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
    image_alt:
      "’n Skootrekenaar wat fakture, geld in en geld uit, en verslae wys, langs ’n notaboek en ’n sakrekenaar.",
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
  "company-product-catalogue": {
    name: "Maatskappy-produkkatalogus",
    description: "’n Maatskappy-produkkatalogus met soek en ’n kwotasieversoek.",
    image_alt:
      "’n Foon wat produkte volgens kategorie wys, met soek en ’n kwotasieversoek, langs oorfone, skoene en ’n boor.",
    detail:
      "In gewone woorde: die produkte word volgens kategorie gewys, ’n koper kan soek, en hulle kan ’n kwotasie vra.",
    built_for:
      "Enige maatskappy wat sy produkte aanlyn volgens kategorie wil wys, sodat ’n koper kan soek en ’n kwotasie kan vra.",
    also_works_for: [
      "’n Groothandel",
      "’n Fabriek met ’n produkreeks",
      "’n Winkel wat meer as een soort produk verkoop",
    ],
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
