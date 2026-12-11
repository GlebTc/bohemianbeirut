import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "./components/SiteFooter";

export const metadata: Metadata = {
  title: "Bohemian Beirut | Lebanese food in Dundas",
  description: "Lebanese food in Dundas, Ontario. Break bread with us at Bohemian Beirut.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}<SiteFooter /></body>
    </html>
  );
}
