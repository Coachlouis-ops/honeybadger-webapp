import { shopCopyAf, type ShopAfCopy } from "@/lib/shop-copy-af";

/**
 * The shop. Edit this file to change a public name, a description, or a photo.
 * Keep named_with_permission false until naming is confirmed in writing.
 * Keep apply_enabled false until that item is truly available to run.
 * Photos: add a 1200×900 JPG or PNG at `image`, then set image_ready to true.
 * Status may be in_development or coming_soon. Do not use a sold status.
 */

export type ShopCategory =
  | "business_systems"
  | "shops"
  | "local"
  | "sport"
  | "coming_soon";

export type ShopStatus = "in_development" | "coming_soon";

export type ShopItem = {
  slug: string;
  sort_order: number;
  name: string;
  description: string;
  image: string;
  image_ready: boolean;
  image_alt?: string;
  named_with_permission: boolean;
  apply_enabled: boolean;
  category: ShopCategory;
  status?: ShopStatus;
  built_for: string;
  also_works_for: readonly string[];
  features?: readonly string[];
  detail?: string;
  note?: string;
  /** Short label on the shop tile, such as “1 owner only”. */
  tile_badge?: string;
  business_page?: string;
};

export const shopItems: readonly ShopItem[] = [
  {
    slug: "vector-agents",
    sort_order: 0,
    name: "Vector agents",
    description: "Sell golf carts and e-bikes on commission, anywhere in South Africa.",
    business_page: "/business/vector-agents",
    tile_badge: "Countrywide",
    image: "/shop/00-vector-agents.jpg",
    image_ready: true,
    image_alt:
      "A black golf cart and an e-bike, with the words become a Vector agent, sales system and dashboard included.",
    named_with_permission: true,
    apply_enabled: false,
    category: "shops",
    built_for:
      "People who want to sell Vector golf carts and e-bikes on commission, anywhere in South Africa.",
    detail:
      "You sign up, get a passcode, quote and follow up from your dashboard, and earn commission when you sell.",
    also_works_for: [
      "Golf estates and golf clubs",
      "Game farms, lodges and guest houses",
      "Farms, estates and big work sites",
    ],
  },
  {
    slug: "multi-supplier-search",
    sort_order: 1,
    name: "Furniture supplier search",
    description: "Shoppers compare furniture prices from many suppliers in one place.",
    business_page: "/business/furniture-supplier-search",
    image: "/shop/01-multi-supplier.webp",
    image_ready: true,
    image_alt:
      "A laptop on a desk showing a furniture search, with tiles for searching, comparing suppliers, and asking for information.",
    named_with_permission: false,
    apply_enabled: false,
    category: "shops",
    built_for:
      "A furniture and home-goods search, where a shopper can filter and compare products from more than one supplier in one place.",
    also_works_for: [
      "Building materials",
      "Auto parts",
      "Agricultural supplies",
    ],
  },
  {
    slug: "company-management-system",
    sort_order: 2,
    name: "Company management system",
    description:
      "A closed-loop company management system, with smart automation from the first lead to the final invoice.",
    business_page: "/business/company-management-system",
    image: "/shop/02-company-management.webp",
    image_ready: true,
    image_alt:
      "A dark screen for leads, quotes, invoices, stock, visits, sales and cashflow, next to a person in a suit.",
    named_with_permission: false,
    apply_enabled: false,
    category: "business_systems",
    built_for:
      "Running a group of companies from one phone-first system, from a new lead through to the sale and the invoice.",
    detail:
      "In plain terms: the work goes from the first enquiry all the way to the final invoice, in one system.",
    also_works_for: [
      "A multi-branch retailer",
      "A distribution group",
      "A service business that takes leads from social media",
    ],
  },
  {
    slug: "complete-business-system",
    sort_order: 3,
    name: "Complete business system",
    description:
      "Sell a smart system that runs a company’s marketing, posts, leads and books.",
    business_page: "/business/complete-business-system",
    image: "/shop/03-complete-business-system.webp",
    image_ready: true,
    image_alt:
      "A laptop showing charts for sales, stock and a map, next to tiles for marketing, sales, finance and stock.",
    named_with_permission: false,
    apply_enabled: false,
    category: "business_systems",
    built_for:
      "A company that wants its marketing, posts, lead follow-ups and books handled in one system, on a computer or a phone.",
    also_works_for: [
      "A salon, restaurant or local shop",
      "A one-person or family business",
      "A growing company that wants more leads",
    ],
  },
  {
    slug: "industrial-catalogue",
    sort_order: 4,
    name: "Industrial catalogue with quote cart",
    description:
      "Sell a phone catalogue so a buyer can search a part, check stock and send a quote.",
    business_page: "/business/industrial-catalogue",
    image: "/shop/04-industrial-catalogue.webp",
    image_ready: true,
    image_alt:
      "Bearings, gears and a chain on a bench, next to a phone showing a parts catalogue and a quote cart.",
    named_with_permission: false,
    apply_enabled: false,
    category: "shops",
    built_for:
      "Wholesalers, factories and any other supplier who want buyers to search by part number, name or size, see if it is in stock, and send one quote.",
    also_works_for: [
      "A supplier of bearings, gears, belts or tools",
      "A factory with a product range",
      "Any other supplier with a list of products",
    ],
  },
  {
    slug: "branded-storefront-app",
    sort_order: 5,
    name: "Branded storefront app",
    description:
      "Sell a shop app in the shop’s own name. Shoppers browse, see specials and send an order.",
    business_page: "/business/branded-storefront-app",
    image: "/shop/05-branded-storefront.webp",
    image_ready: true,
    image_alt:
      "A phone showing a furniture shop with sofas, beds and dining, next to a leather sofa in a room.",
    named_with_permission: false,
    apply_enabled: false,
    category: "shops",
    built_for:
      "Any shop that sells to the public and wants its own app, in its name and colours, with ranges, specials and phone alerts.",
    also_works_for: [
      "A clothing boutique",
      "A homeware shop",
      "A furniture shop",
    ],
  },
  {
    slug: "town-business-directory",
    sort_order: 6,
    name: "Town business directory",
    description:
      "Run the directory for your own town. Local businesses pay to be listed. Residents use it free.",
    business_page: "/business/town-business-directory",
    image: "/shop/06-town-business-directory.webp",
    image_ready: true,
    image_alt:
      "A laptop and a phone on a cafe table, showing a town directory with tiles for shops, food, services and more.",
    named_with_permission: false,
    apply_enabled: false,
    category: "local",
    built_for:
      "One owner runs the directory for one town or area. Local businesses pay to be listed, featured or to advertise. Residents search free.",
    also_works_for: [
      "A small town",
      "A suburb",
      "A tourism area",
    ],
  },
  {
    slug: "school-community-app",
    sort_order: 7,
    name: "School community app",
    description:
      "Sell a branded app to schools and clubs. Parents see news and fixtures. Local businesses pay to be seen.",
    business_page: "/business/school-community-app",
    image: "/shop/07-school-community-app.webp",
    image_ready: true,
    image_alt:
      "A phone showing a school app with tiles for news, events, sport and the community, next to a stack of books.",
    named_with_permission: false,
    apply_enabled: false,
    category: "local",
    built_for:
      "Schools and clubs that want their own app for news, fixtures and phone alerts, in English and Afrikaans. Local businesses pay to be seen. Parents and members use it free.",
    also_works_for: [
      "A primary or high school",
      "A sports club",
      "A church or community group",
    ],
  },
  {
    slug: "bookkeeping-system",
    sort_order: 8,
    name: "Bookkeeping system",
    description:
      "Sell a simple system for books only. Businesses send invoices, bring in bank statements and see reports.",
    business_page: "/business/bookkeeping-system",
    image: "/shop/08-bookkeeping-system.webp",
    image_ready: true,
    image_alt:
      "A laptop showing invoices, money in and money out, and reports, beside a notebook and a calculator.",
    named_with_permission: false,
    apply_enabled: false,
    category: "business_systems",
    built_for:
      "Small businesses that do their own books on a computer or a phone. You sell the system. Honey Badger sets each one up. It is books only.",
    also_works_for: [
      "A small shop or family business",
      "A builder, plumber or electrician",
      "A new business just starting out",
    ],
  },
  {
    slug: "social-posting-and-lead-system",
    sort_order: 9,
    name: "Social posting and lead system",
    description:
      "Sell a system that posts and follows up every enquiry. Posts and leads only.",
    business_page: "/business/social-posting-and-lead-system",
    image: "/shop/09-social-posting.webp",
    image_ready: true,
    image_alt:
      "A laptop showing a posting calendar, next to a phone with a checklist for social pages.",
    named_with_permission: false,
    apply_enabled: false,
    category: "business_systems",
    built_for:
      "Small businesses that want posts to go out and every enquiry followed up. You sell it. Honey Badger sets each one up. No bookkeeping.",
    also_works_for: [
      "A local shop, restaurant or salon",
      "A builder, plumber or electrician",
      "A guest house or event venue",
    ],
  },
  {
    slug: "sport-management-talent-agency",
    sort_order: 10,
    name: "Sport management and talent agency system",
    description:
      "Run your own sports academy or talent agency. Profiles, scores, scouts, camps and a kit shop.",
    business_page: "/business/sport-management-talent-agency",
    image: "/shop/14-sport-management.webp",
    image_ready: true,
    image_alt:
      "Athletes on a sports field, next to a list of player development, talent, teams and scouting.",
    named_with_permission: false,
    apply_enabled: false,
    category: "sport",
    built_for:
      "You run your own sports academy or talent agency. Honey Badger sets up the system. It is sport only, not school news for parents.",
    features: [
      "Athlete profiles with fitness results turned into a simple score out of 10",
      "Rankings by age group and position",
      "Video highlights linked to the scores",
      "Training, food and recovery plans",
      "Checked scouts and coaches search. All contact goes through you",
      "Parents approve everything for under-18 athletes",
      "Camp and tour bookings",
      "A team kit shop",
    ],
    also_works_for: ["A sports academy", "A talent agency", "A club that develops young players"],
  },
  {
    slug: "salon-booking",
    sort_order: 11,
    name: "Hair and Beauty Salon Booking & Admin Systems",
    description:
      "Clients book on their phones. WhatsApp reminders go to the client and the salon.",
    business_page: "/business/salon-booking",
    image: "/shop/16-salon-booking.webp",
    image_ready: true,
    image_alt:
      "A purple poster for hair and beauty booking, with scissors, a calendar, and the words book, remind, grow.",
    named_with_permission: false,
    apply_enabled: false,
    category: "business_systems",
    built_for:
      "Hair salons, nail and beauty salons, and barbers. You sign them up. Honey Badger sets each one up.",
    detail:
      "Clients book on their phones, WhatsApp reminders go to the client and the salon, and the salon also gets books and social media.",
    also_works_for: [
      "A hair salon",
      "A barber",
      "A nail salon, spa, or home stylist",
    ],
  },
  {
    slug: "birdiebook",
    sort_order: 12,
    name: "Birdiebook",
    description: "Own the golf app. Golfers pay R50 a year.",
    business_page: "/business/birdiebook",
    tile_badge: "1 owner only",
    image: "/shop/15-birdiebook.webp",
    image_ready: true,
    image_alt: "Birdiebook: see where you lose shots",
    named_with_permission: true,
    apply_enabled: false,
    category: "sport",
    built_for:
      "One owner runs Birdiebook. Golfers pay R50 a year to see where they lose shots.",
    detail:
      "A golfer logs a round, sees where the shots are lost, then practises and climbs the matchplay ladder.",
    also_works_for: [
      "Club golfers who play every week",
      "Golfers who want to improve",
      "Golfers who often play alone",
    ],
  },
  {
    slug: "sluber",
    sort_order: 13,
    name: "Sluber",
    description: "Works like Uber, but for services.",
    business_page: "/business/sluber",
    tile_badge: "1 owner only",
    image: "/shop/11-sluber.webp",
    image_ready: true,
    image_alt: "Sluber: local help close by",
    named_with_permission: true,
    apply_enabled: false,
    category: "local",
    built_for:
      "One owner runs Sluber. People download the app. Service providers register. Any service, from hospitals and emergency road help to dog walkers.",
    detail:
      "The person picks a service. Nearby providers get the request, closest first. They choose the first one who responds.",
    also_works_for: [
      "A plumber or an electrician",
      "Emergency road help",
      "A dog walker",
    ],
  },
  {
    slug: "memorial-bloom",
    sort_order: 14,
    name: "Memorial Bloom - Rest with Dignity",
    description: "Memorial Bloom. Rest in dignity and love.",
    business_page: "/business/memorial-bloom",
    tile_badge: "Multiple areas",
    image: "/shop/17-memorial-bloom.jpg",
    image_ready: true,
    image_alt:
      "The Memorial Bloom logo, a lotus flower in a sunny landscape, with the words Memorial Bloom and Rest in dignity and love.",
    named_with_permission: true,
    apply_enabled: false,
    category: "local",
    built_for:
      "Families who want a loved one's resting place kept clean and dignified, including families living in other cities or overseas.",
    detail:
      "Families choose care on their phone. A local team cleans the grave and places flowers. Photos are sent to the family.",
    also_works_for: [
      "Local families",
      "Families living in other cities",
      "Families living overseas",
    ],
  },
];

const allowedStatus = new Set<ShopStatus>(["in_development", "coming_soon"]);

export function assertShopSafe(items: readonly ShopItem[]) {
  const slugs = new Set<string>();
  for (const item of items) {
    if (slugs.has(item.slug)) {
      throw new Error(`Refusing to build: duplicate shop slug ${item.slug}.`);
    }
    slugs.add(item.slug);
    if (item.status && !allowedStatus.has(item.status)) {
      throw new Error(`Refusing to build: ${item.slug} has a status that is not allowed.`);
    }
  }
}

assertShopSafe(shopItems);

export function getShopItem(slug: string) {
  return shopItems.find((item) => item.slug === slug);
}

/** Card-size shop picture. WebP tiles use the existing -600 file. */
export function shopCardPicture(image: string) {
  return image.replace(/\.webp$/, "-600.webp");
}

export type LocalizedShopItem = ShopItem & ShopAfCopy;

export function localizedShopItem(item: ShopItem, locale: string): LocalizedShopItem {
  if (locale !== "af") {
    return {
      ...item,
      name: item.name,
      description: item.description,
      built_for: item.built_for,
      also_works_for: item.also_works_for,
      features: item.features,
      detail: item.detail,
      note: item.note,
      tile_badge: item.tile_badge,
      image_alt: item.image_alt,
    };
  }
  const af = shopCopyAf[item.slug];
  return {
    ...item,
    name: af?.name ?? item.name,
    description: af?.description ?? item.description,
    built_for: af?.built_for ?? item.built_for,
    also_works_for: af?.also_works_for ?? item.also_works_for,
    features: af?.features ?? item.features,
    detail: af?.detail ?? item.detail,
    note: af?.note ?? item.note,
    tile_badge: af?.tile_badge ?? item.tile_badge,
    image_alt: af?.image_alt ?? item.image_alt,
  };
}

export function shopItemsInOrder() {
  return [...shopItems].sort((a, b) => a.sort_order - b.sort_order);
}

export function statusLabel(status: ShopStatus) {
  if (status === "in_development") return "In development";
  return "Coming soon";
}

export function itemNumber(sortOrder: number) {
  return String(sortOrder).padStart(2, "0");
}
