import Link from "next/link";
import { restaurant } from "../site-info";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return <footer className={styles.footer} id="visit">
    <div className={styles.columns}>
      <section className={styles.group} aria-labelledby="footer-visit-title">
        <h2 id="footer-visit-title">Visit us</h2>
        <p className={styles.address}>Bohemian Beirut<br />{restaurant.address}<br />{restaurant.locality}</p>
        <div className={styles.visitActions}>
          <a href={restaurant.directions} target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a>
          <a className={styles.phoneNumber} href={restaurant.phoneLink}>{restaurant.phone}</a>
        </div>
      </section>
      <section className={styles.group} aria-labelledby="footer-hours-title">
        <h2 id="footer-hours-title">Opening hours</h2>
        <div className={styles.hours}>
          {restaurant.hours.map((row) => <p className={styles.hoursRow} key={row.days}><span>{row.days}</span><span>{row.times}</span></p>)}
        </div>
      </section>
      <section className={`${styles.group} ${styles.exploreGroup}`} aria-labelledby="footer-explore-title">
        <h2 id="footer-explore-title">Explore</h2>
        <div className={styles.exploreLinks}>
          <Link href="/menu">Menu</Link>
          <Link href="/#catering">Catering</Link>
          <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer">Instagram <span aria-hidden="true">↗</span></a>
          <a href={restaurant.tripadvisor} target="_blank" rel="noopener noreferrer">Tripadvisor <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </div>
    <div className={styles.base}><span>© {new Date().getFullYear()} Bohemian Beirut · Dundas, Ontario</span><span>Made to share</span></div>
  </footer>;
}
