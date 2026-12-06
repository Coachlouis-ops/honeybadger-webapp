import Image from "next/image";
import { itemNumber, type ShopItem } from "@/lib/shop-items";

export function ProductPhoto({ item }: { item: ShopItem }) {
  const number = itemNumber(item.sort_order);

  if (item.image_ready) {
    return (
      <Image
        className="product-photo"
        src={item.image}
        alt={`${item.name}. Product photo.`}
        width={1200}
        height={900}
      />
    );
  }

  return (
    <div
      className="ph"
      role="img"
      aria-label={`Product photo coming, 1200 by 900, item ${item.sort_order}`}
    >
      <span className="ph-item">Item {number}</span>
      <span className="ph-title">Product photo coming, 1200 × 900</span>
      <span className="ph-spec">Placeholder for a landscape photo</span>
    </div>
  );
}
