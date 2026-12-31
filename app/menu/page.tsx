import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import MenuSectionNavigation from "./MenuSectionNavigation";
import { restaurant, shareImages } from "../site-info";
import { MENU_GRATUITY_NOTE, sectionsForView, type MenuItem, type MenuSection } from "./menu-data";
import styles from "./menu.module.css";

const menuShareTitle = "Food & Drinks Menu | Bohemian Beirut";
const menuDescription = "Read the Bohemian Beirut food and drinks menu in Dundas, including lunch, mezza, mains, dessert, coffee, cocktails, beer, and wine, with prices.";

export const metadata: Metadata = {
  title: { absolute: menuShareTitle },
  description: menuDescription,
  alternates: { canonical: "/menu" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    title: menuShareTitle,
    description: menuDescription,
    url: "/menu",
    siteName: restaurant.name,
    images: [shareImages.menu],
  },
  twitter: {
    card: "summary_large_image",
    title: menuShareTitle,
    description: menuDescription,
    images: [shareImages.menu],
  },
};

function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <article className={styles.item}>
      <div className={styles.itemTopline}>
        <div className={styles.itemNameAndMarkers}>
          <h3 className={styles.itemName}>{item.name}</h3>
          {item.dietary && <ul className={styles.markers} aria-label={`Dietary markers: ${item.dietary.join(", ")}`}>
            {item.dietary.map((marker) => <li key={marker}>{marker}</li>)}
          </ul>}
        </div>
        {item.price && <span className={styles.price}>{item.price}</span>}
      </div>
      {item.description && <p className={styles.description}>{item.description}</p>}
      {item.note && <p className={styles.itemNote}>{item.note}</p>}
      {item.variations && <ul className={styles.variations}>
        {item.variations.map((variation) => (
          <li key={variation.name}><span>{variation.name}</span><span className={styles.price}>{variation.price}</span></li>
        ))}
      </ul>}
      {item.prices && <div className={styles.winePrices} aria-label={`${item.name} serving prices`}>
        {item.prices.map((price) => (
          <div className={styles.winePrice} key={price.size}>
            <span className={styles.wineSize}>{price.size}</span>
            <span className={styles.price}>{price.amount}</span>
          </div>
        ))}
      </div>}
    </article>
  );
}

function MenuContents({ sections }: { sections: MenuSection[] }) {
  return <div className={styles.sections}>
    {sections.map((section) => (
      <section className={styles.section} id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}>
        <h2 id={`${section.id}-title`}>{section.title}</h2>
        {section.items.map((item) => <MenuItemRow item={item} key={item.name} />)}
      </section>
    ))}
  </div>;
}

export default function MenuPage() {
  const foodSections = sectionsForView("food");
  const drinkSections = sectionsForView("drinks");

  return (
    <main className={styles.page}>
      <SiteHeader menuPage />
      <div className={styles.menuShell}>
        <header className={styles.menuIntro}>
          <h1>Bohemian Beirut menu</h1>
          <p>Food and drinks at {restaurant.address}, {restaurant.addressLocality}, {restaurant.addressRegion} <span className={styles.nowrap}>{restaurant.postalCode}</span>. Call <a href={restaurant.phoneLink}>{restaurant.phone}</a> to order, ask about <Link href="/#catering">catering</Link>, or see hours and directions at the bottom of the page.</p>
        </header>
        <div className={styles.menuLayout}>
          <MenuSectionNavigation foodSections={foodSections} drinkSections={drinkSections} />
          <div className={styles.menuColumn}>
            <div className={styles.viewContent} id="food-menu">
              <h2 className={styles.visuallyHidden}>Food</h2>
              <MenuContents sections={foodSections} />
            </div>
            <div className={styles.viewContent} id="drinks-menu">
              <h2 className={styles.drinksHeading}>Drinks</h2>
              <MenuContents sections={drinkSections} />
            </div>
            <p className={styles.menuNote}>{MENU_GRATUITY_NOTE}</p>
            <div className={styles.orderCall}><a className="action actionFilled actionCompact" href={restaurant.phoneLink}><span className="actionLabel">Call to order</span></a></div>
          </div>
        </div>
      </div>
    </main>
  );
}
