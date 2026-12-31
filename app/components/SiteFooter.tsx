import Link from "next/link";
import { restaurant } from "../site-info";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return <footer className={styles.footer} id="visit" data-reveal="">
    <div className={styles.columns}>
      <section className={`${styles.group} ${styles.visitGroup}`} aria-labelledby="footer-visit-title">
        <h2 id="footer-visit-title">Visit Bohemian Beirut</h2>
        <p className={styles.address}><span className={styles.addressLabel}>{restaurant.name}</span><br />{restaurant.address}<br />{restaurant.addressLocality}, {restaurant.addressRegion} <span className={styles.nowrap}>{restaurant.postalCode}</span></p>
        <div className={styles.visitActions}>
          <a className={`action actionFilledReverse actionStandard ${styles.footerAction}`} href={restaurant.directions} target="_blank" rel="noopener noreferrer"><span className="actionLabel">Get directions</span></a>
        </div>
      </section>
      <section className={styles.group} aria-labelledby="footer-hours-title">
        <h2 id="footer-hours-title">Opening hours</h2>
        <div className={styles.hours}>
          {restaurant.hours.map((row) => <p className={styles.hoursRow} key={row.days}><span>{row.days}</span><span>{row.times}</span></p>)}
        </div>
        <div className={styles.callActions}>
          <a className={`action actionFilledReverse actionStandard ${styles.footerAction}`} href={restaurant.phoneLink} aria-label={`Call Bohemian Beirut at ${restaurant.phone}`}><span className="actionLabel">Call {restaurant.phone}</span></a>
        </div>
      </section>
      <section className={`${styles.group} ${styles.exploreGroup}`} aria-labelledby="footer-explore-title">
        <h2 id="footer-explore-title">More</h2>
        <nav className={styles.moreActions} aria-label="More from Bohemian Beirut">
          <Link className={`action actionFilledReverse actionStandard ${styles.footerAction}`} href="/#catering"><span className="actionLabel">Catering</span></Link>
          <a className={`action actionFilledReverse actionStandard ${styles.footerAction}`} href={restaurant.instagram} target="_blank" rel="noopener noreferrer"><span className="actionLabel">Instagram</span></a>
          <a className={`action actionFilledReverse actionStandard ${styles.footerAction}`} href={restaurant.tripadvisor} target="_blank" rel="noopener noreferrer"><span className="actionLabel">Tripadvisor</span></a>
        </nav>
      </section>
    </div>
    <div className={styles.base}><span>© {new Date().getFullYear()} Bohemian Beirut · Dundas, Ontario</span><span>Made to share</span></div>
  </footer>;
}
