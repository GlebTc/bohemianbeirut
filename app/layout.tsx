import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "./components/SiteFooter";
import SiteNavigation from "./components/SiteNavigation";
import SectionScrollController from "./components/SectionScrollController";
import ScrollEffects from "./components/ScrollEffects";
import JsonLd from "./components/JsonLd";
import LegacyHashRedirect from "./components/LegacyHashRedirect";
import { SITE_URL, isPreviewDeployment, restaurant, restaurantJsonLd, shareImages } from "./site-info";

const preview = isPreviewDeployment();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bohemian Beirut | Lebanese restaurant in Dundas",
    template: "%s | Bohemian Beirut",
  },
  description: restaurant.description,
  applicationName: restaurant.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: restaurant.name,
    title: "Bohemian Beirut | Lebanese restaurant in Dundas",
    description: restaurant.description,
    url: "/",
    images: [shareImages.home],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bohemian Beirut | Lebanese restaurant in Dundas",
    description: restaurant.description,
    images: [shareImages.home],
  },
  robots: preview
    ? { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } }
    : { index: true, follow: true, googleBot: { index: true, follow: true } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <body>
        <JsonLd data={restaurantJsonLd()} />
        {children}
        <SiteFooter />
        <SiteNavigation />
        <SectionScrollController />
        <ScrollEffects />
        <LegacyHashRedirect />
      </body>
    </html>
  );
}
