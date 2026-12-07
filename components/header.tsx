"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/brand-logo";
import { nav } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const afrikaans = pathname === "/af" || pathname.startsWith("/af/");

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-top">
          <Link className="brand" href="/">
            <BrandLogo variant="header" />
          </Link>
          <div className="lang" aria-label="Language">
            <Link
              href="/"
              className={afrikaans ? undefined : "on"}
              hrefLang="en"
              lang="en"
              aria-current={afrikaans ? undefined : "true"}
            >
              EN
            </Link>
            <Link
              href="/af"
              className={afrikaans ? "on" : undefined}
              hrefLang="af"
              lang="af"
              aria-current={afrikaans ? "true" : undefined}
            >
              AF
            </Link>
          </div>
        </div>
        <nav className="nav" aria-label="Main">
          <Link
            className="home-link"
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Home
          </Link>
          {nav.map((item) => {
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
