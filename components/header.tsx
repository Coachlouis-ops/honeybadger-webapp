"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { BrandLogo } from "@/components/brand-logo";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

export function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = useLocale();

  function switchLocale(next: AppLocale) {
    const query = searchParams.toString();
    const href = query ? `${pathname}?${query}` : pathname;
    router.replace(href, { locale: next });
  }

  const links = [
    { href: "/shop" as const, label: t("nav.shop") },
    { href: "/how-it-works" as const, label: t("nav.how") },
    { href: "/custom-builds" as const, label: t("nav.custom") },
    { href: "/about" as const, label: t("nav.about") },
    { href: "/contact" as const, label: t("nav.contact") },
  ];

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-top">
          <Link className="brand" href="/">
            <BrandLogo variant="header" />
          </Link>
          <div className="lang" aria-label={t("language")}>
            {routing.locales.map((code) => (
              <button
                key={code}
                type="button"
                className={locale === code ? "on" : undefined}
                lang={code}
                aria-current={locale === code ? "true" : undefined}
                onClick={() => switchLocale(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <nav className="nav" aria-label={t("aria.main")}>
          <Link
            className="home-link"
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
          >
            {t("nav.home")}
          </Link>
          {links.map((item) => {
            const current =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
