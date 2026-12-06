import { ShopCard } from "@/components/shop-card";
import { shopItemsInOrder } from "@/lib/shop-items";

const chips = [
  "Business systems",
  "Shops",
  "Local",
  "Coming soon",
] as const;

export function ShopGrid() {
  const items = shopItemsInOrder();

  return (
    <>
      <p className="sr-only">
        Every item is shown below. The labels are a guide. They do not filter the list yet.
      </p>
      <div className="chips" aria-label="Browse the shop">
        <span className="chip on">All · {items.length}</span>
        {chips.map((label) => (
          <span className="chip" key={label}>
            {label}
          </span>
        ))}
      </div>
      <div className="grid">
        {items.map((item) => (
          <ShopCard key={item.slug} item={item} />
        ))}
      </div>
    </>
  );
}
