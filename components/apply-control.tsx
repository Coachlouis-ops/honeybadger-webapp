"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { ShopItem } from "@/lib/shop-items";

export function ApplyControl({
  item,
  previewApply = false,
}: {
  item: ShopItem;
  previewApply?: boolean;
}) {
  const t = useTranslations("actions");

  if (item.apply_enabled || previewApply) {
    const query = new URLSearchParams({ item: item.slug });
    if (previewApply) query.set("preview-apply", "1");
    return (
      <Link className="btn btn-primary" href={`/apply?${query.toString()}`}>
        {t("apply")}
      </Link>
    );
  }

  return (
    <button type="button" className="btn-soon" disabled>
      {t("applySoon")}
    </button>
  );
}
