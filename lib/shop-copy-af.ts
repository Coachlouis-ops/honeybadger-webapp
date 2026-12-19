export type ShopAfCopy = {
  name: string;
  description: string;
  built_for: string;
  also_works_for: readonly string[];
  features?: readonly string[];
  detail?: string;
  note?: string;
  tile_badge?: string;
  image_alt?: string;
};

export const shopCopyAf: Record<string, ShopAfCopy> = {
  "vector-agents": {
    name: "Vector-agente",
    description: "Verkoop gholfkarre en e-fietse op kommissie, oral in Suid-Afrika.",
    tile_badge: "Landwyd",
    image_alt:
      "’n Swart gholfkar en ’n e-fiets, met die woorde word ’n Vector-agent, verkoopstelsel en kontrolepaneel ingesluit.",
    detail:
      "Jy teken aan, kry ’n wagkode, stuur kwotasies en volg op van jou kontrolepaneel, en verdien kommissie wanneer jy verkoop.",
    built_for:
      "Mense wat Vector-gholfkarre en e-fietse op kommissie wil verkoop, oral in Suid-Afrika.",
    also_works_for: [
      "Gholflandgoedere en gholfklubs",
      "Wildplase, lodges en gastehuise",
      "Plase, landgoedere en groot werksterreine",
    ],
  },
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
      "Verkoop ’n stelsel wat plaas en elke navraag opvolg. Net plasings en navrae.",
    image_alt:
      "’n Skootrekenaar wat ’n plasingskalender wys, langs ’n foon met ’n lys vir sosiale bladsye.",
    built_for:
      "Klein besighede wat wil hê plasings gaan uit en elke navraag word opgevolg. Jy verkoop dit. Honey Badger stel elkeen op. Geen boekhouding nie.",
    also_works_for: [
      "’n Plaaslike winkel, restaurant of salon",
      "’n Bouer, loodgieter of elektrisiën",
      "’n Gastehuis of geleentheidslokaal",
    ],
  },
  "sport-management-talent-agency": {
    name: "Sportbestuur- en talentagentskapstelsel",
    description:
      "Bestuur jou eie sportakademie of talentagentskap. Profiele, punte, talentoekers, kampe en ’n winkel vir spanuitrusting.",
    image_alt:
      "Atlete op ’n sportveld, langs ’n lys van spelerontwikkeling, talent, spanne en soektogte.",
    built_for:
      "Jy bestuur jou eie sportakademie of talentagentskap. Honey Badger stel die stelsel op. Dit is net sport, nie skoolnuus vir ouers nie.",
    features: [
      "Atleetprofiele met fiksheidsuitslae as ’n eenvoudige punt uit 10",
      "Ranglyste volgens ouderdomsgroep en posisie",
      "Video-hoogtepunte gekoppel aan die punte",
      "Oefen-, kos- en herstelplanne",
      "Gekeurde talentoekers en afrigters soek. Alle kontak gaan deur jou",
      "Ouers keur alles goed vir atlete onder 18",
      "Kamp- en toerbesprekings",
      "’n Winkel vir spanuitrusting",
    ],
    also_works_for: ["’n Sportakademie", "’n Talentagentskap", "’n Klub wat jong spelers ontwikkel"],
  },
  "salon-booking": {
    name: "Haarkapper- en skoonheidssalon-bespreking en administrasie",
    description:
      "Kliënte bespreek op hul fone. WhatsApp-herinnerings gaan na die kliënt en die salon.",
    image_alt:
      "’n Pers plakkaat vir haarkapper- en skoonheidsbesprekings, met ’n skêr, ’n kalender, en die woorde bespreek, herinner, groei.",
    detail:
      "Kliënte bespreek op hul fone, WhatsApp-herinnerings gaan na die kliënt en die salon, en die salon kry ook boeke en sosiale media.",
    built_for:
      "Haarsalonne, nael- en skoonheidssalonne, en haarkappers. Jy teken hulle aan. Honey Badger stel elkeen op.",
    also_works_for: [
      "’n Haarsalon",
      "’n Haarkapper",
      "’n Naelsalon, spa, of tuisstilis",
    ],
  },
  birdiebook: {
    name: "Birdiebook",
    description: "Besit die gholftoep. Gholfspelers betaal R50 ’n jaar.",
    tile_badge: "1 eienaar",
    image_alt: "Birdiebook: sien waar jy slae verloor",
    detail:
      "’n Gholfspeler teken ’n ronde aan, sien waar die slae verlore gaan, en oefen dan en klim die matchplay-leer.",
    built_for:
      "Een eienaar bestuur Birdiebook. Gholfspelers betaal R50 ’n jaar om te sien waar hulle slae verloor.",
    also_works_for: [
      "Klubgholfspelers wat elke week speel",
      "Gholfspelers wat wil verbeter",
      "Gholfspelers wat dikwels alleen speel",
    ],
  },
  sluber: {
    name: "Sluber",
    description: "Werk soos Uber, maar vir dienste.",
    tile_badge: "1 eienaar",
    image_alt: "Sluber: plaaslike hulp naby",
    detail:
      "Die persoon kies ’n diens. Verskaffers naby kry die versoek, die naaste eerste. Hulle kies die eerste een wat antwoord.",
    built_for:
      "Een eienaar bestuur Sluber. Mense laai die toep af. Diensverskaffers registreer. Enige diens, van hospitale en noodpadhulp tot hondeuitlaters.",
    also_works_for: [
      "’n Loodgieter of ’n elektrisiën",
      "Noodpadhulp",
      "’n Hondeuitlater",
    ],
  },
  "memorial-bloom": {
    name: "Memorial Bloom - Rus met Waardigheid",
    description: "Memorial Bloom. Rus in waardigheid en liefde.",
    tile_badge: "Baie areas",
    image_alt:
      "Die Memorial Bloom-logo, ’n lotusblom in ’n sonnige landskap, met die woorde Memorial Bloom en Rest in dignity and love.",
    detail:
      "Families kies sorg op hul foon. ’n Plaaslike span maak die graf skoon en plaas blomme. Foto’s word na die familie gestuur.",
    built_for:
      "Families wat wil hê ’n geliefde se rusplek moet skoon en waardig bly, ook families wat in ander stede of oorsee woon.",
    also_works_for: [
      "Plaaslike families",
      "Families wat in ander stede woon",
      "Families wat oorsee woon",
    ],
  },
};
