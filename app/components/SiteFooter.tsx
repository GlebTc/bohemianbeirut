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
          <a className="action actionFilledReverse actionCompact" href={restaurant.directions} target="_blank" rel="noopener noreferrer"><span className="actionLabel">Get directions</span></a>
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
        <nav className={styles.exploreLinks} aria-label="Explore the restaurant">
          <Link href="/menu">Menu</Link>
          <Link href="/#catering">Catering</Link>
        </nav>
        <div className={styles.socialLinks} aria-label="Follow Bohemian Beirut">
          <a href={restaurant.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg className={styles.socialIcon} viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5.2" fill="none" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.8"/><circle cx="17.7" cy="6.6" r="1.1" fill="currentColor"/></svg></a>
          <a href={restaurant.tripadvisor} target="_blank" rel="noopener noreferrer" aria-label="Tripadvisor"><svg className={styles.socialIcon} viewBox="0 0 24 24" aria-hidden="true"><path d="M2.8 8.1c2.4-2.3 5.2-3.5 9.2-2.4 4-1.1 6.8.1 9.2 2.4-1.1 1.4-1.7 2.8-1.8 4.4-.2 3.1-2.2 5.6-5.2 7.5L12 18.3l-2.2 1.7c-3-1.9-5-4.4-5.2-7.5-.1-1.6-.7-3-1.8-4.4Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><circle cx="8.1" cy="11.4" r="3.1" fill="none" stroke="currentColor" strokeWidth="1.5"/><circle cx="15.9" cy="11.4" r="3.1" fill="none" stroke="currentColor" strokeWidth="1.5"/><circle cx="8.1" cy="11.4" r="1.1" fill="currentColor"/><circle cx="15.9" cy="11.4" r="1.1" fill="currentColor"/></svg></a>
        </div>
      </section>
    </div>
    <div className={styles.base}><span>© {new Date().getFullYear()} Bohemian Beirut · Dundas, Ontario</span><span>Made to share</span></div>
  </footer>;
}
