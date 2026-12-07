"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function StickyShop() {
  const pathname = usePathname();
  const href = pathname === "/" ? "#shop" : "/shop";

  return (
    <div className="sticky">
      <Link className="btn btn-home" href="/">
        Home
      </Link>
      <Link className="btn btn-primary" href={href}>
        See the shop
      </Link>
    </div>
  );
}
