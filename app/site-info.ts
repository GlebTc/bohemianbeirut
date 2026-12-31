export const SITE_URL = "https://www.bohemianbeirut.com";

export const restaurant = {
  name: "Bohemian Beirut",
  legalName: "Bohemian Beirut",
  description: "Lebanese restaurant in Dundas, Ontario. Visit for food and drinks, check hours, call, get directions, or ask about catering.",
  cuisine: "Lebanese",
  address: "90 King St W",
  locality: "Dundas, ON L9H 1T9",
  streetAddress: "90 King St W",
  addressLocality: "Dundas",
  addressRegion: "ON",
  postalCode: "L9H 1T9",
  addressCountry: "CA",
  phone: "905-627-5745",
  phoneLink: "tel:+19056275745",
  telephone: "+1-905-627-5745",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Bohemian+Beirut%2C+90+King+St+W%2C+Dundas%2C+ON",
  hours: [
    { days: "Monday–Saturday", times: "11:30 am–9:30 pm", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "11:30", closes: "21:30" },
    { days: "Sunday", times: "11:30 am–8:30 pm", dayOfWeek: ["Sunday"], opens: "11:30", closes: "20:30" },
  ],
  instagram: "https://www.instagram.com/bohemianbeirut/",
  reviews: "https://maps.app.goo.gl/6M2wootsJhkGx4HP8",
  tripadvisor: "https://www.tripadvisor.ca/Restaurant_Review-g2645488-d27956170-Reviews-Bohemian_Beirut-Dundas_Hamilton_Ontario.html",
  images: [
    "/images/original/shared-table.jpg",
    "/images/original/catering.jpg",
    "/images/hero/scene-5.jpg",
  ],
} as const;

export const shareImages = {
  home: {
    url: "/images/share/home.jpg",
    width: 1200,
    height: 630,
    alt: "Friends reaching across a table of Lebanese dishes at Bohemian Beirut",
    type: "image/jpeg",
  },
  menu: {
    url: "/images/share/menu.jpg",
    width: 1200,
    height: 630,
    alt: "Catering trays of Lebanese salads and shared dishes at Bohemian Beirut",
    type: "image/jpeg",
  },
} as const;

export const siteUpdated = {
  home: "2026-12-30",
  menu: "2026-12-30",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export function restaurantJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE_URL}/#restaurant`,
    name: restaurant.name,
    description: restaurant.description,
    url: SITE_URL,
    image: restaurant.images.map((path) => absoluteUrl(path)),
    telephone: restaurant.telephone,
    servesCuisine: restaurant.cuisine,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.streetAddress,
      addressLocality: restaurant.addressLocality,
      addressRegion: restaurant.addressRegion,
      postalCode: restaurant.postalCode,
      addressCountry: restaurant.addressCountry,
    },
    openingHoursSpecification: restaurant.hours.map((row) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...row.dayOfWeek],
      opens: row.opens,
      closes: row.closes,
    })),
    menu: absoluteUrl("/menu"),
    hasMenu: absoluteUrl("/menu"),
    sameAs: [restaurant.instagram, restaurant.tripadvisor, restaurant.reviews],
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function isPreviewDeployment() {
  return process.env.VERCEL_ENV === "preview" || process.env.SEO_NOINDEX === "1";
}
