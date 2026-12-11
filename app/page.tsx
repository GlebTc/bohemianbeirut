import Link from "next/link";
import Image from "next/image";
import HeroVisual from "./components/HeroVisual";
import SiteHeader from "./components/SiteHeader";
import ReviewCarousel from "./components/ReviewCarousel";
import { restaurant } from "./site-info";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>A table for everyone</p>
          <h1 id="hero-title">Never Leave<br className={styles.desktopBreak} /> Empty</h1>
          <p className={styles.descriptor}>Lebanese food in Dundas, Ontario.</p>
          <div className={styles.actions}>
            <Link className={styles.primaryButton} href="/menu">View menu</Link>
            <a className={styles.secondaryButton} href="tel:+19056275745">Call to order</a>
          </div>
        </div>
        <div className={styles.photoFrame}>
          <HeroVisual />
        </div>
      </section>
      <section className={styles.visit} aria-labelledby="visit-title">
        <div className={styles.visitHeading}>
          <p className={styles.eyebrow}>Come as you are</p>
          <h2 id="visit-title">Break bread<br />with us</h2>
        </div>
        <div className={styles.visitDetails}>
          <div className={styles.detailBlock}>
            <h3>Find us</h3>
            <address>{restaurant.address}<br />{restaurant.locality}</address>
            <a className={styles.textLink} href={restaurant.directions} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a>
          </div>
          <div className={styles.detailBlock}>
            <h3>Hours</h3>
            {restaurant.hours.map((row) => <p key={row.days}>{row.days}<br />{row.times}</p>)}
          </div>
          <div className={styles.detailBlock}>
            <h3>Call</h3>
            <a className={styles.phone} href={restaurant.phoneLink}>{restaurant.phone}</a>
          </div>
        </div>
      </section>
      <section className={styles.about} aria-labelledby="about-title">
        <div className={styles.tableMoment} aria-label="This might get personal">
          <Image className={styles.tablePhoto} src="/images/hero.jpg" alt="Friends reaching to share a Lebanese meal" fill sizes="100vw" loading="lazy" />
          <div className={styles.tableShade} />
          <h2>This might<br className={styles.mobileOnly} /> get personal</h2>
        </div>
        <div className={styles.aboutArt}>
          {/* Original hand-drawn portrait of Maro. */}
          <Image src="/images/original/about-maro.svg" alt="Illustration of Maro in his hat" width={460} height={530} loading="lazy" />
        </div>
        <div className={styles.aboutCopy} id="about">
          <p className={styles.eyebrow}>A little about us</p>
          <h2 id="about-title">The people behind Bohemian Beirut</h2>
          <p>Founded by Maro Al Chamaa and Afsan Ehsani, Bohemian Beirut grew from a love of bringing people together around food.</p>
          <p>With honest hospitality and a true sense of community, they created a place for Dundas and the wider region to gather, slow down, and savour life together.</p>
          <a className={styles.textLink} href="#visit-title">Visit us in Dundas <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section className={styles.catering} aria-labelledby="catering-title">
        <div className={styles.cateringPhoto} role="img" aria-label="A table spread prepared for sharing" />
        <div className={styles.cateringCopy} id="catering">
          <p className={styles.eyebrow}>Gathering somewhere else?</p>
          <h2 id="catering-title">Want to bring B.B. to you?</h2>
          <p>Our approach to catering is personal. Tell us about your gathering and what matters to you, and we’ll talk through the food together.</p>
          <p className={styles.prep}>When you call, tell us your date, guest count, and any dietary preferences.</p>
          <a className={styles.primaryButton} href={restaurant.phoneLink}>Call about catering <span aria-hidden="true">↗</span><small>{restaurant.phone}</small></a>
        </div>
      </section>
      <ReviewCarousel />
      <section className={styles.spots} id="other-spots" aria-labelledby="spots-title">
        <div className={styles.spotsHead}><p className={styles.eyebrow}>Same spirit, different tables</p><h2 id="spots-title">Our other spots</h2></div>
        <div className={styles.spotGrid}>
          <article className={styles.spot}>
            <div className={styles.poster}><Image src="/images/original/maros-bistro.jpg" alt="Maro’s Bistro poster" width={800} height={800} loading="lazy" /></div>
            <div className={styles.spotCaption}><h3>Maro’s Bistro</h3><p>135 Kerr St<br />Oakville, Ontario</p><a href="https://www.marosbistro.com/" target="_blank" rel="noreferrer">Explore Maro’s Bistro ↗</a></div>
          </article>
          <article className={styles.spot}>
            <div className={styles.poster}><Image src="/images/original/raz.jpg" alt="Raz restaurant poster" width={800} height={800} loading="lazy" /></div>
            <div className={styles.spotCaption}><h3>Raz</h3><p>65 King St W<br />Dundas, Ontario</p><a href="https://razdundas.ca/" target="_blank" rel="noreferrer">Explore Raz ↗</a></div>
          </article>
        </div>
      </section>
    </main>
  );
}
