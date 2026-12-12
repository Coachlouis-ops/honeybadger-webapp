import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import { headers } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { StickyShop } from "@/components/sticky-shop";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import "@/lib/banner";
import { brandAssets } from "@/lib/site-config";
import { site } from "@/lib/site";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Honey Badger Technologies",
    template: "%s · Honey Badger Technologies",
  },
  description: `${site.standfirst} ${site.offerLine}`,
  applicationName: site.name,
  manifest: "/manifest.json",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: site.headline,
    description: `${site.standfirst} ${site.offerLine}`,
    url: site.url,
    siteName: site.name,
    locale: "en_ZA",
    type: "website",
    images: [
      {
        url: "/brand/og.webp",
        width: 1200,
        height: 630,
        alt: "Honey Badger Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.headline,
    description: `${site.standfirst} ${site.offerLine}`,
    images: ["/brand/og.webp"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  telephone: "+27607725154",
  image: `${site.url}${brandAssets.logo}`,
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
  const messages = (await import(`../messages/${locale}`)).default;

  return (
    <html lang={locale} className={`${jakarta.variable} h-full antialiased`}>
      <body className={`${jakarta.className} min-h-full flex flex-col`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a className="skip" href="#main">
          {messages.skip}
        </a>
        <Suspense>
          <Header />
        </Suspense>
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyShop />
        <WhatsAppFloat />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
