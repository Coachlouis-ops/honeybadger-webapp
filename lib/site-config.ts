/**
 * Public links and brand files.
 * Header, hero, and footer use logo.webp (1200×400, 3:1).
 * Favicon, app icon, and the manifest use the square badger-and-laptop mark.
 * Link-share cards use shareImage, a 1200×630 JPEG.
 */
export const siteConfig = {
  facebookUrl: "https://www.facebook.com/profile.php?id=61588790934630",
  instagramUrl: "https://www.instagram.com/honey_badgertech/",
  linkedinUrl: "https://www.linkedin.com/company/145325336/",
  tiktokUrl: "",
} as const;

export const brandAssets = {
  logo: "/brand/logo.webp",
  logoIcon: "/brand/logo-icon.png",
} as const;

export const shareImage = {
  url: "/brand/hb-share-2026.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Honey Badger Technologies",
} as const;

export const whatsappMessage =
  "Hi Honey Badger, I saw your shop and want to know more.";

export const whatsappHref = `https://wa.me/27828370266?text=${encodeURIComponent(whatsappMessage)}`;
