"use client";

import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { ShopCard } from "@/components/shop-card";
import { usePathname, useRouter } from "@/i18n/navigation";
import { shopItemsInOrder, type ShopCategory } from "@/lib/shop-items";

const filters: {
  id: string;
  category?: ShopCategory;
  label: "all" | "business" | "shops" | "local" | "sport" | "coming";
  className: string;
}[] = [
  { id: "all", label: "all", className: "on" },
  { id: "business", category: "business_systems", label: "business", className: "chip-pink" },
  { id: "shops", category: "shops", label: "shops", className: "chip-orange" },
  { id: "local", category: "local", label: "local", className: "chip-cyan" },
  { id: "sport", category: "sport", label: "sport", className: "chip-lime" },
  { id: "coming-soon", category: "coming_soon", label: "coming", className: "chip-yellow" },
];

export function ShopGrid({ previewApply = false }: { previewApply?: boolean }) {
  const t = useTranslations("shop");
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const selected = searchParams.get("cat") || "all";
  const visibleFilters = filters.filter(
    (filter) =>
      !filter.category || shopItemsInOrder().some((item) => item.category === filter.category),
  );
  const active = visibleFilters.some((filter) => filter.id === selected) ? selected : "all";
  const items = shopItemsInOrder().filter((item) => {
    const filter = filters.find((entry) => entry.id === active);
    return !filter?.category || item.category === filter.category;
  });

  function choose(id: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (id === "all") params.delete("cat");
    else params.set("cat", id);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  }

  return (
    <>
      <p className="sr-only">{t("filterNote")}</p>
      <div className="chips" aria-label={t("browse")}>
        {visibleFilters.map((filter) => {
          const pressed = active === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              className={`chip ${filter.className}`}
              aria-pressed={pressed}
              onClick={() => choose(filter.id)}
            >
              {filter.id === "all" ? `${t("all")} · ${shopItemsInOrder().length}` : t(filter.label)}
            </button>
          );
        })}
      </div>
      {items.length === 0 ? (
        <p className="lede">{t("empty")}</p>
      ) : (
        <div className="grid">
          {items.map((item) => (
            <ShopCard key={item.slug} item={item} previewApply={previewApply} />
          ))}
        </div>
      )}
    </>
  );
}
