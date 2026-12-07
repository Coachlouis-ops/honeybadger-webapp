"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { itemNumber, type ShopItem } from "@/lib/shop-items";

export function ProductPhoto({ item, name }: { item: ShopItem; name: string }) {
  const t = useTranslations("shop");
  const number = itemNumber(item.sort_order);

  if (item.image_ready) {
    return (
      <Image
        className="product-photo"
        src={item.image}
        alt={name}
        width={1200}
        height={900}
      />
    );
  }

  return (
    <div className="ph" role="img" aria-label={t("photoLabel", { n: item.sort_order })}>
      <span className="ph-item">{t("item", { n: number })}</span>
      <span className="ph-title">{t("photoTitle")}</span>
      <span className="ph-spec">{t("photoSpec")}</span>
    </div>
  );
}
