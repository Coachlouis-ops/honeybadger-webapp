import { getTranslations } from "next-intl/server";
import { WhatsAppIcon } from "@/components/brand-icons";
import { site } from "@/lib/site";

export async function WhatsAppFloat() {
  const t = await getTranslations("aria");
  return (
    <a
      className="wa-float"
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp")}
    >
      <WhatsAppIcon className="wa-float-icon" />
    </a>
  );
}
