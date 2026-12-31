import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import HeroVisual from "./components/HeroVisual";
import ReviewCarousel from "./components/ReviewCarousel";
import { restaurant, shareImages } from "./site-info";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Bohemian Beirut | Lebanese restaurant in Dundas" },
  description: "Visit Bohemian Beirut at 90 King St W in Dundas, Ontario. See hours, call 905-627-5745, get directions, read the menu, or ask about catering.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    title: "Bohemian Beirut | Lebanese restaurant in Dundas",
    description: "Visit Bohemian Beirut at 90 King St W in Dundas, Ontario. See hours, call 905-627-5745, get directions, read the menu, or ask about catering.",
    url: "/",
    siteName: restaurant.name,
    images: [shareImages.home],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bohemian Beirut | Lebanese restaurant in Dundas",
    description: "Visit Bohemian Beirut at 90 King St W in Dundas, Ontario. See hours, call 905-627-5745, get directions, read the menu, or ask about catering.",
    images: [shareImages.home],
  },
};

export default function Home() {
  return (
    <main>
      <section className={styles.hero} data-scroll-hero="" aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <Link className={styles.heroBrand} href="/" aria-label="Bohemian Beirut home">
            <Image src="/brand/wordmark.svg" alt="Bohemian Beirut" width={350} height={129} priority />
          </Link>
          <p className={styles.heroEyebrow}>Lebanese food <span>·</span> Dundas, Ontario</p>
          <h1 id="hero-title"><span>Never</span>{" "}<span>Leave</span>{" "}<span>Empty</span></h1>
          <p className={styles.descriptor}>Made for sharing, with a place at the table for everyone.</p>
          <p className={styles.heroFacts}>Bohemian Beirut · {restaurant.address}, {restaurant.addressLocality}, {restaurant.addressRegion} <span className={styles.nowrap}>{restaurant.postalCode}</span> · <a href={restaurant.phoneLink}>{restaurant.phone}</a></p>
          <div className={styles.actions} id="hero-actions">
            <Link className="action actionFilled actionStandard" href="/menu"><span className="actionLabel">Menu</span></Link>
            <a className="action actionOutlined actionStandard" href={restaurant.phoneLink} aria-label="Call Bohemian Beirut"><span className="actionLabel">Call</span></a>
          </div>
        </div>
        <div className={styles.photoFrame}>
          <HeroVisual />
        </div>
      </section>
      <section className={styles.tableMoment} data-scroll-table="" aria-labelledby="table-moment-title">
        <Image className={styles.tablePhoto} src="/images/original/shared-table.jpg" alt="Friends reaching across a table of Lebanese dishes" fill sizes="100vw" loading="lazy" />
        <div className={styles.tableShade} />
        <h2 id="table-moment-title" data-reveal="">This might<br className={styles.mobileOnly} /> get personal</h2>
      </section>
      <section className={styles.about} id="about" data-reveal="" aria-labelledby="about-title">
        <div className={styles.aboutArt}>
          {/* Original hand-drawn portrait of Maro. */}
          <Image src="/images/original/about-maro.svg" alt="Illustration of Maro in his hat" width={460} height={530} loading="lazy" />
        </div>
        <div className={styles.aboutCopy}>
          <p className={styles.eyebrow}>A little about us</p>
          <h2 id="about-title">The people behind Bohemian Beirut</h2>
          <p>Founded by Maro Al Chamaa and Afsan Ehsani, Bohemian Beirut grew from a love of bringing people together around food.</p>
          <p>With honest hospitality and a true sense of community, they created a place for Dundas and the wider region to gather, slow down, and savour life together.</p>
          <a className="action actionOutlined actionStandard" href="#visit"><span className="actionLabel">Visit us in Dundas</span></a>
        </div>
      </section>
      <section className={styles.catering} id="catering" data-reveal="" aria-labelledby="catering-title">
        <div className={styles.cateringPhoto} role="img" aria-label="A table spread prepared for sharing" />
        <div className={styles.cateringCopy}>
          <p className={styles.eyebrow}>Gathering somewhere else?</p>
          <h2 id="catering-title">Want to bring B.B. to you?</h2>
          <p>Our approach to catering is personal. Tell us about your gathering and what matters to you, and we’ll talk through the food together.</p>
          <p className={styles.prep}>To ask about catering, call <a href={restaurant.phoneLink}>{restaurant.phone}</a> and tell us your date, guest count, and any dietary preferences.</p>
          <div className={styles.cateringActions}>
            <a className="action actionFilled actionStandard" href={restaurant.phoneLink}><span className="actionLabel">Call about catering</span></a>
          </div>
        </div>
      </section>
      <ReviewCarousel />
      <section className={styles.spots} id="other-spots" aria-labelledby="spots-title">
        <div className={styles.spotsHead} data-reveal=""><p className={styles.eyebrow}>Same spirit, different tables</p><h2 id="spots-title">Our other spots</h2></div>
        <div className={styles.spotGrid}>
          <article className={styles.spot} data-reveal="">
            <div className={styles.poster}><Image src="/images/original/maros-bistro.jpg" alt="Maro’s Bistro poster" width={800} height={800} loading="lazy" /></div>
            <div className={styles.spotCaption}><h3>Maro’s Bistro</h3><a className={styles.spotAddress} href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Maro’s Bistro, 135 Kerr St, Oakville, Ontario")}`} target="_blank" rel="noreferrer">135 Kerr St, Oakville, Ontario</a><a className="action actionOutlined actionStandard" href="https://www.marosbistro.com/" target="_blank" rel="noreferrer"><span className="actionLabel">Explore Maro’s Bistro</span></a></div>
          </article>
          <article className={styles.spot} data-reveal="">
            <div className={styles.poster}><Image src="/images/original/raz.jpg" alt="Raz restaurant poster" width={800} height={800} loading="lazy" /></div>
            <div className={styles.spotCaption}>
              <h3>Raz</h3>
              <a className={styles.spotAddress} href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Raz, 65 King St W, Dundas, Ontario")}`} target="_blank" rel="noopener noreferrer">65 King St W, Dundas, Ontario</a>
              <a className="action actionOutlined actionStandard" href="https://razdundas.ca/" target="_blank" rel="noopener noreferrer"><span className="actionLabel">Explore Raz</span></a>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
