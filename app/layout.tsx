import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { headers } from "next/headers";
import "@/lib/banner";
import { shareImage } from "@/lib/site-config";
import { site } from "@/lib/site";
import af from "@/messages/af";
import en from "@/messages/en";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

export const viewport: Viewport = {
  themeColor: "#FCFAFE",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const locale = headerList.get("x-next-intl-locale") === "af" ? "af" : "en";
  const shareDescription = (locale === "af" ? af : en).home.description;

  return {
    metadataBase: new URL(site.url),
    title: {
      default: "Honey Badger Technologies",
      template: "%s · Honey Badger Technologies",
    },
    description: `${site.standfirst} ${site.offerLine}`,
    applicationName: site.name,
    manifest: "/manifest.json",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
        { url: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: site.headline,
      description: shareDescription,
      url: site.url,
      siteName: site.name,
      locale: "en_ZA",
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: site.headline,
      description: shareDescription,
      images: [shareImage.url],
    },
    other: {
      google: "notranslate",
    },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  telephone: "+27607725154",
  logo: `${site.url}/icons/icon-512.png`,
  image: `${site.url}${shareImage.url}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.streetAddress,
    addressLocality: site.locality,
    postalCode: site.postalCode,
    addressCountry: "ZA",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerList = await headers();
  const locale = headerList.get("x-next-intl-locale") === "af" ? "af" : "en";

  return (
    <html lang={locale} translate="no" className={`${jakarta.variable} h-full antialiased`}>
      <body className={`${jakarta.className} min-h-full flex flex-col`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
