import Image from "next/image";
import { brandAssets } from "@/lib/site-config";

const sizes = {
  header: { className: "brand-logo", priority: true },
  hero: { className: "hero-logo", priority: true },
  footer: { className: "footer-logo", priority: false },
} as const;

export function BrandLogo({ variant }: { variant: keyof typeof sizes }) {
  const size = sizes[variant];
  return (
    <Image
      className={size.className}
      src={brandAssets.logo}
      alt={variant === "hero" ? "" : "Honey Badger Technologies"}
      width={1200}
      height={400}
      priority={size.priority}
    />
  );
}
