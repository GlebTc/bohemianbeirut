import Link from "next/link";
import { restaurant } from "../site-info";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return <footer className={styles.footer} id="visit">
    <div className={styles.columns}>
      <div><h2>Visit</h2><p>Bohemian Beirut<br />{restaurant.address}<br />{restaurant.locality}</p><a href={restaurant.directions} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a></div>
      <div><h2>Hours &amp; contact</h2><div className={styles.hours}>{restaurant.hours.map((row) => <p className={styles.hoursRow} key={row.days}><span>{row.days}</span><span>{row.times}</span></p>)}</div><a className={styles.phoneNumber} href={restaurant.phoneLink}>{restaurant.phone}</a></div>
      <div className={styles.exploreGroup}><h2>Explore</h2><div className={styles.exploreLinks}><Link href="/menu">Menu</Link><Link href="/#catering">Catering</Link><a href={restaurant.instagram} target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a><a href={restaurant.tripadvisor} target="_blank" rel="noreferrer">Tripadvisor <span aria-hidden="true">↗</span></a></div></div>
    </div>
    <div className={styles.base}><span>© {new Date().getFullYear()} Bohemian Beirut · Dundas, Ontario</span><span>Made to share</span></div>
  </footer>;
}
