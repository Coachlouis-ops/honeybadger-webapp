"use client";

import { useLocale, useTranslations } from "next-intl";
import { ApplyControl } from "@/components/apply-control";
import { ProductPhoto } from "@/components/product-photo";
import { Link } from "@/i18n/navigation";
import { localizedShopItem, type ShopItem } from "@/lib/shop-items";

export function ShopCard({
  item,
  previewApply = false,
}: {
  item: ShopItem;
  previewApply?: boolean;
}) {
  const locale = useLocale();
  const t = useTranslations();
  const copy = localizedShopItem(item, locale);
  const accents = [
    "accent-pink",
    "accent-cyan",
    "accent-lime",
    "accent-yellow",
    "accent-orange",
    "accent-purple",
  ] as const;
  const accent =
    accents[
      item.sort_order <= 0
        ? accents.length - 1
        : (item.sort_order - 1) % accents.length
    ];

  return (
    <article className={`card ${accent}`}>
      <ProductPhoto item={item} alt={copy.image_alt || copy.name} />
      <div className="card-body">
        <div className="card-title">
          <h3>{copy.name}</h3>
          {item.status ? (
            <span className={`badge badge-${item.status}`}>
              {t(`status.${item.status}`)}
            </span>
          ) : null}
          {copy.tile_badge ? <span className="badge badge-owner">{copy.tile_badge}</span> : null}
        </div>
        <p className="core">{copy.description}</p>
        <div className="card-actions">
          {item.business_page ? (
            <Link className="btn btn-primary" href={item.business_page}>
              {t("actions.seeBusiness")}
            </Link>
          ) : (
            <ApplyControl item={item} previewApply={previewApply} />
          )}
          <Link className="card-link" href={`/shop/${item.slug}`}>
            {t("actions.seeTech")} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
