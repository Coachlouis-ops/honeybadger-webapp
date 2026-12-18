"use client";

import { useTranslations } from "next-intl";
import { WhatsAppIcon } from "@/components/brand-icons";
import { Link, usePathname } from "@/i18n/navigation";
import { site } from "@/lib/site";

export function StickyShop() {
  const t = useTranslations();
  const pathname = usePathname();
  const href = pathname === "/" ? "/#shop" : "/shop";

  return (
    <div className="sticky">
      <Link className="btn btn-home" href="/">
        {t("nav.home")}
      </Link>
      <Link className="btn btn-primary" href={href}>
        {t("actions.seeShop")}
      </Link>
      <a
        className="sticky-wa"
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("actions.whatsapp")}
      >
        <WhatsAppIcon className="wa-float-icon" />
      </a>
    </div>
  );
}
