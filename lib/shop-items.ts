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
  | "coming_soon";

export type ShopStatus = "in_development" | "coming_soon";

export type ShopItem = {
  slug: string;
  sort_order: number;
  name: string;
  description: string;
  image: string;
  image_ready: boolean;
  named_with_permission: boolean;
  apply_enabled: boolean;
  category: ShopCategory;
  status?: ShopStatus;
  built_for: string;
  also_works_for: readonly string[];
  detail?: string;
  note?: string;
};

export const shopItems: readonly ShopItem[] = [
  {
    slug: "multi-supplier-search",
    sort_order: 1,
    name: "Multi-supplier search",
    description: "Search and compare across many suppliers.",
    image: "/shop/01-multi-supplier.jpg",
    image_ready: false,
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
    image: "/shop/02-company-management.jpg",
    image_ready: false,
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
    description: "A complete business system in one desktop app.",
    image: "/shop/03-complete-business-system.jpg",
    image_ready: false,
    named_with_permission: false,
    apply_enabled: false,
    category: "business_systems",
    built_for:
      "Sales, stock, deliveries and the books, together in one desktop system.",
    also_works_for: [
      "A factory that keeps stock",
      "A wholesale business",
      "A trade that runs deliveries",
    ],
  },
  {
    slug: "industrial-catalogue",
    sort_order: 4,
    name: "Industrial catalogue with quote cart",
    description: "An industrial catalogue with a quote cart.",
    image: "/shop/04-industrial-catalogue.jpg",
    image_ready: false,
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
    image: "/shop/05-branded-storefront.jpg",
    image_ready: false,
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
    image: "/shop/06-town-business-directory.jpg",
    image_ready: false,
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
    image: "/shop/07-school-community-app.jpg",
    image_ready: false,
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
    image: "/shop/08-bookkeeping-system.jpg",
    image_ready: false,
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
    image: "/shop/09-social-posting.jpg",
    image_ready: false,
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
    slug: "supplier-marketplace",
    sort_order: 10,
    name: "Supplier marketplace",
    description: "A supplier marketplace for Uber-style service requests.",
    image: "/shop/10-supplier-marketplace.jpg",
    image_ready: false,
    named_with_permission: false,
    apply_enabled: false,
    category: "shops",
    status: "in_development",
    built_for:
      "A person picks a service, chooses from listed suppliers, and gets connected, on Android and iOS.",
    also_works_for: [
      "Home services such as plumbing or electrical work",
      "Transport or deliveries",
      "Event suppliers",
    ],
    note: "This one is still being built. It is not ready to run, and applications are not open.",
  },
  {
    slug: "player-development-app",
    sort_order: 11,
    name: "Player development app",
    description: "Player development, plus profiles that can be seen by scouts.",
    image: "/shop/11-player-development.jpg",
    image_ready: false,
    named_with_permission: false,
    apply_enabled: false,
    category: "coming_soon",
    status: "coming_soon",
    built_for:
      "Players who want to develop, keep a profile, and be seen by scouts. It was first shaped for rugby players. The app is still a private preview, not a public launch.",
    also_works_for: [
      "Cricket or hockey",
      "A school or club pathway in another sport",
      "Any sport where young players need to be seen by scouts",
    ],
    note: "This one is still a private preview. It is not a public launch, and applications are not open.",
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
      detail: item.detail,
      note: item.note,
    };
  }
  const af = shopCopyAf[item.slug];
  return {
    ...item,
    name: af?.name ?? item.name,
    description: af?.description ?? item.description,
    built_for: af?.built_for ?? item.built_for,
    also_works_for: af?.also_works_for ?? item.also_works_for,
    detail: af?.detail ?? item.detail,
    note: af?.note ?? item.note,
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
