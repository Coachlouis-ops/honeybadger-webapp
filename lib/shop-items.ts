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
  business_page?: string;
};

export const shopItems: readonly ShopItem[] = [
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
    description: "An industrial catalogue with a quote cart.",
    image: "/shop/04-industrial-catalogue.webp",
    image_ready: true,
    image_alt:
      "Bearings, gears and a chain on a bench, next to a phone showing a parts catalogue and a quote cart.",
    named_with_permission: false,
    apply_enabled: false,
    category: "shops",
    built_for:
      "A bearings and power-transmission trade, so a buyer can find a part and send a quote request.",
    also_works_for: [
      "Any parts supplier",
      "Tools and hardware",
      "Agricultural equipment",
    ],
  },
  {
    slug: "branded-storefront-app",
    sort_order: 5,
    name: "Branded storefront app",
    description: "A branded storefront app.",
    image: "/shop/05-branded-storefront.webp",
    image_ready: true,
    image_alt:
      "A phone showing a furniture shop with sofas, beds and dining, next to a leather sofa in a room.",
    named_with_permission: false,
    apply_enabled: false,
    category: "shops",
    built_for:
      "A furniture shopper who wants to browse a branded catalogue on their phone and send an enquiry.",
    also_works_for: [
      "A clothing boutique",
      "A homeware shop",
      "Any specialist retailer that wants their own phone storefront",
    ],
  },
  {
    slug: "town-business-directory",
    sort_order: 6,
    name: "Town business directory",
    description: "A town directory of approved local businesses.",
    image: "/shop/06-town-business-directory.webp",
    image_ready: true,
    image_alt:
      "A laptop and a phone on a cafe table, showing a town directory with tiles for shops, food, services and more.",
    named_with_permission: false,
    apply_enabled: false,
    category: "local",
    built_for:
      "Residents and visitors who want to find approved local businesses in one town, and businesses that want to apply to be listed.",
    also_works_for: [
      "Any other town or suburb",
      "A tourism area",
      "A business-chamber directory",
    ],
  },
  {
    slug: "school-community-app",
    sort_order: 7,
    name: "School community app",
    description: "A school community app: news, sport, club and directory.",
    image: "/shop/07-school-community-app.webp",
    image_ready: true,
    image_alt:
      "A phone showing a school app with tiles for news, events, sport and the community, next to a stack of books.",
    named_with_permission: false,
    apply_enabled: false,
    category: "local",
    built_for:
      "A school community that needs news, sport updates, a members’ club and a local directory, with Afrikaans in mind.",
    also_works_for: [
      "Another school",
      "A sports club",
      "A church or community organisation",
    ],
  },
  {
    slug: "bookkeeping-system",
    sort_order: 8,
    name: "Bookkeeping system",
    description: "Bookkeeping: invoices, bank-statement import and reports.",
    image: "/shop/08-bookkeeping-system.webp",
    image_ready: true,
    image_alt:
      "A laptop showing invoices, money in and money out, and reports, beside a notebook and a calculator.",
    named_with_permission: false,
    apply_enabled: false,
    category: "business_systems",
    built_for:
      "A business that needs invoices, a way to bring in bank statements, and clear reports, without a heavy finance system.",
    also_works_for: [
      "A small professional practice",
      "A trades business",
      "A side business that needs clean books",
    ],
  },
  {
    slug: "social-posting-and-lead-system",
    sort_order: 9,
    name: "Social posting and lead system",
    description:
      "A posting and lead-generating system, plus a full social setup.",
    image: "/shop/09-social-posting.webp",
    image_ready: true,
    image_alt:
      "A laptop showing a posting calendar, next to a phone with a checklist for social pages.",
    named_with_permission: false,
    apply_enabled: false,
    category: "business_systems",
    built_for:
      "A business that needs profiles, branding, a content plan, regular posts and a way to turn interest into leads.",
    also_works_for: [
      "A local shop",
      "A professional practice",
      "Any brand that needs steady posting and a clear path from a comment or message to a lead",
    ],
  },
  {
    slug: "sport-management-talent-agency",
    sort_order: 10,
    name: "Sport management and talent agency system",
    description: "Develop, represent, manage and grow your athletes in one system.",
    image: "/shop/14-sport-management.webp",
    image_ready: true,
    image_alt:
      "Athletes on a sports field, next to a list of player development, talent, contracts, teams and scouting.",
    named_with_permission: false,
    apply_enabled: false,
    category: "sport",
    built_for: "Sports academies, talent agencies, clubs and schools.",
    features: [
      "Player profiles with fitness test results (sprints, endurance, strength, jumps) turned into a simple score out of 10",
      "Rankings by age group and position, with privacy controls",
      "Video highlights linked to test results",
      "Training, food and recovery plans for each position",
      "Checked scouts and coaches can search for talent; all contact goes through the agency",
      "Parent approval and controls for under-18 players",
      "Book tours and camps online",
      "Team kit shop with cart and delivery",
      "News and updates",
    ],
    also_works_for: ["A sports academy", "A talent agency", "A club", "A school"],
  },
  {
    slug: "company-product-catalogue",
    sort_order: 11,
    name: "Company product catalogue",
    description: "A company product catalogue with search and a quote request.",
    image: "/shop/12-company-product-catalogue.webp",
    image_ready: true,
    image_alt:
      "A phone showing products by category, with search and a quote request, next to headphones, shoes and a drill.",
    named_with_permission: false,
    apply_enabled: false,
    category: "shops",
    built_for:
      "Any company that wants its products online by category, so a buyer can search and ask for a quote.",
    detail:
      "In plain terms: the products are shown by category, a buyer can search, and they can ask for a quote.",
    also_works_for: [
      "A wholesaler",
      "A factory with a product range",
      "A shop that sells more than one kind of product",
    ],
  },
  {
    slug: "on-demand-local-services",
    sort_order: 12,
    name: "On-demand local services app",
    description:
      "People find and book trusted local help for repairs, cleaning, the garden, painting, plumbing and electrical work.",
    image: "/shop/13-local-services.webp",
    image_ready: true,
    image_alt:
      "A hand holding a phone with tiles for repairs, cleaning, garden work, painting, plumbing and electrical work.",
    named_with_permission: false,
    apply_enabled: false,
    category: "local",
    built_for:
      "A household that wants one place to find a trusted local helper, book a time, send a message, and ask for a quote.",
    detail:
      "In plain terms: search for the job, book it, message the helper, and ask for a quote.",
    also_works_for: [
      "A cleaner or gardener who wants bookings in one app",
      "A painter or a repair person",
      "A small plumbing or electrical trade",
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
