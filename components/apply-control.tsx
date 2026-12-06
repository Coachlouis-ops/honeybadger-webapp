import Link from "next/link";
import type { ShopItem } from "@/lib/shop-items";

export function ApplyControl({ item }: { item: ShopItem }) {
  if (item.apply_enabled) {
    return (
      <Link className="btn btn-primary" href={`/apply?item=${item.slug}`}>
        Apply to run this
      </Link>
    );
  }

  return (
    <button type="button" className="btn-soon" disabled>
      Applications opening soon
    </button>
  );
}
