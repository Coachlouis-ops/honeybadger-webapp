"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { itemNumber, type ShopItem } from "@/lib/shop-items";

export function ProductPhoto({
  item,
  alt,
  wide = false,
}: {
  item: ShopItem;
  alt: string;
  wide?: boolean;
}) {
  const t = useTranslations("shop");
  const number = itemNumber(item.sort_order);

  if (item.image_ready) {
    const src = wide ? item.image : item.image.replace(/\.webp$/, "-600.webp");
    return (
      <Image
        className="product-photo"
        src={src}
        alt={alt}
        width={wide ? 1200 : 600}
        height={wide ? 900 : 450}
        sizes={wide ? "(max-width: 800px) 100vw, 640px" : "(max-width: 800px) 100vw, 400px"}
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
