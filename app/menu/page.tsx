import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import MenuJumpSelect from "./MenuJumpSelect";
import PhoneIcon from "../components/PhoneIcon";
import { restaurant } from "../site-info";
import { sectionsForView, type MenuItem, type MenuSection, type MenuView } from "./menu-data";
import styles from "./menu.module.css";

type Props = { searchParams: Promise<{ view?: string }> };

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
    <div className={styles.orderCall}><a className="action actionPrimary" href={restaurant.phoneLink}><PhoneIcon />Call to order</a></div>
  </div>;
}

function MenuChoice({ view }: { view: MenuView }) {
  return <div className={styles.choices} aria-label="Menu type">
    <Link className={view === "food" ? styles.activeChoice : styles.choice} href="/menu" aria-current={view === "food" ? "page" : undefined} scroll>Food</Link>
    <Link className={view === "drinks" ? styles.activeChoice : styles.choice} href="/menu?view=drinks" aria-current={view === "drinks" ? "page" : undefined} scroll>Drinks</Link>
  </div>;
}

export default async function MenuPage({ searchParams }: Props) {
  const { view: requestedView } = await searchParams;
  const view: MenuView = requestedView === "drinks" ? "drinks" : "food";
  const sections = sectionsForView(view);

  return (
    <main className={styles.page}>
      <SiteHeader />
      <div className={styles.menuShell}>
        <div className={styles.intro}>
          <h1 className={styles.menuTitle} id="menu-title">Menu</h1>
          <MenuChoice view={view} />
        </div>
        <div className={styles.mobileNav}>
          <MenuChoice view={view} />
          <MenuJumpSelect sections={sections} />
        </div>
        <div className={styles.menuLayout}>
          <aside className={styles.desktopIndex} aria-label={`${view === "food" ? "Food" : "Drinks"} menu sections`}>
            <nav aria-label="Jump to section">
              {sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.navLabel}</a>)}
            </nav>
          </aside>
          <div className={styles.menuColumn}>
            <MenuContents sections={sections} />
          </div>
        </div>
      </div>
    </main>
  );
}
