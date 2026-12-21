import SiteHeader from "../components/SiteHeader";
import MenuSectionNavigation from "./MenuSectionNavigation";
import { restaurant } from "../site-info";
import { MENU_GRATUITY_NOTE, sectionsForView, type MenuItem, type MenuSection, type MenuView } from "./menu-data";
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
    <p className={styles.menuNote}>{MENU_GRATUITY_NOTE}</p>
    <div className={styles.orderCall}><a className="action actionFilled actionCompact" href={restaurant.phoneLink}><span className="actionLabel">Call to order</span></a></div>
  </div>;
}

export default async function MenuPage({ searchParams }: Props) {
  const { view: requestedView } = await searchParams;
  const view: MenuView = requestedView === "drinks" ? "drinks" : "food";
  const sections = sectionsForView(view);

  return (
    <main className={styles.page}>
      <SiteHeader menuPage />
      <div className={styles.menuShell}>
        <h1 className={styles.visuallyHidden}>Bohemian Beirut menu</h1>
        <div className={styles.menuLayout}>
          <MenuSectionNavigation view={view} sections={sections} />
          <div className={styles.menuColumn}>
            <div key={view} className={styles.viewContent}>
              <MenuContents sections={sections} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
