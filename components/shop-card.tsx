import Link from "next/link";
import { ApplyControl } from "@/components/apply-control";
import { ProductPhoto } from "@/components/product-photo";
import { statusLabel, type ShopItem } from "@/lib/shop-items";

const accents = [
  "accent-pink",
  "accent-cyan",
  "accent-lime",
  "accent-yellow",
  "accent-orange",
  "accent-purple",
] as const;

export function ShopCard({ item }: { item: ShopItem }) {
  const accent = accents[(item.sort_order - 1) % accents.length];

  return (
    <article className={`card ${accent}`}>
      <ProductPhoto item={item} />
      <div className="card-body">
        <div className="card-title">
          <h3>{item.name}</h3>
          {item.status ? (
            <span className={`badge badge-${item.status}`}>
              {statusLabel(item.status)}
            </span>
          ) : null}
        </div>
        <p className="core">{item.description}</p>
        <div className="card-actions">
          <ApplyControl item={item} />
          <Link className="card-link" href={`/shop/${item.slug}`}>
            See the technology <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
