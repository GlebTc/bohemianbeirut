import type { MetadataRoute } from "next";
import { SITE_URL, siteUpdated } from "./site-info";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: siteUpdated.home,
    },
    {
      url: `${SITE_URL}/menu`,
      lastModified: siteUpdated.menu,
    },
  ];
}
