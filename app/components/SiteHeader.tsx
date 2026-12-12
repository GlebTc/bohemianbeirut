import Link from "next/link";
import styles from "./SiteHeader.module.css";

export default function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <header className={`${styles.header} ${home ? styles.homeHeader : ""}`}>
      <Link className={styles.brand} href="/" aria-label="Bohemian Beirut home">
        {/* The supplied wordmark is the restaurant’s original brand artwork. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/wordmark.svg" alt="Bohemian Beirut" />
      </Link>
      <nav className={styles.sectionLinks} aria-label="Explore the restaurant">
        <Link href="/#about">About</Link><Link href="/#catering">Catering</Link><Link href="/#other-spots">Other spots</Link>
      </nav>
      <Link className={styles.menuLink} href="/menu">Menu <span aria-hidden="true">↗</span></Link>
    </header>
  );
}
