import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "./components/SiteFooter";
import SiteNavigation from "./components/SiteNavigation";
import SectionScrollController from "./components/SectionScrollController";

export const metadata: Metadata = {
  title: "Bohemian Beirut | Lebanese food in Dundas",
  description: "Lebanese food in Dundas, Ontario. Break bread with us at Bohemian Beirut.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}<SiteFooter /><SiteNavigation /><SectionScrollController /></body>
    </html>
  );
}
