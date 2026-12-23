import { getTranslations } from "next-intl/server";
import { BetterLifeCarousel } from "@/components/better-life-carousel";
import { betterLifeScenes } from "@/lib/better-life";

export async function BetterLifeRow() {
  const t = await getTranslations("life");

  return (
    <BetterLifeCarousel
      label={t("label")}
      prevLabel={t("prev")}
      nextLabel={t("next")}
      slides={betterLifeScenes.map((scene) => ({
        src: scene.src,
        width: scene.width,
        height: scene.height,
        alt: t(`alts.${scene.id}`),
      }))}
    />
  );
}
