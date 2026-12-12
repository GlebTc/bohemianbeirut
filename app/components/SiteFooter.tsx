import Link from "next/link";
import { restaurant } from "../site-info";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return <footer className={styles.footer} id="visit">
    <div className={styles.columns}>
      <div><h2>Visit</h2><p>Lebanese food in Dundas, Ontario.<br />Bohemian Beirut<br />{restaurant.address}<br />{restaurant.locality}</p><a href={restaurant.directions} target="_blank" rel="noreferrer">Get directions ↗</a></div>
      <div><h2>Hours &amp; contact</h2>{restaurant.hours.map((row) => <p key={row.days}>{row.days}<br />{row.times}</p>)}<a href={restaurant.phoneLink}>{restaurant.phone}</a></div>
      <div><h2>Explore</h2><Link href="/menu">Menu</Link><Link href="/#catering">Catering</Link><a href={restaurant.instagram} target="_blank" rel="noreferrer">Instagram ↗</a><a href={restaurant.tripadvisor} target="_blank" rel="noreferrer">Tripadvisor ↗</a></div>
    </div>
    <div className={styles.base}><span>© {new Date().getFullYear()} Bohemian Beirut · Dundas, Ontario</span><span>Made to share</span></div>
  </footer>;
}
