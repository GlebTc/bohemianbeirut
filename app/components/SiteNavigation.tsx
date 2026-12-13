"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import PhoneIcon from "./PhoneIcon";
import { restaurant } from "../site-info";
import styles from "./SiteNavigation.module.css";

const EXPLORE_LINKS = [
  { label: "Home", href: "/#hero-title" },
  { label: "About", href: "/#about" },
  { label: "Catering", href: "/#catering" },
  { label: "Guest reviews", href: "/#guest-reviews" },
  { label: "Other spots", href: "/#other-spots" },
  { label: "Visit & hours", href: "/#visit" },
];

export default function SiteNavigation() {
  const pathname = usePathname();
  const [exploreOpen, setExploreOpen] = useState(false);
  const exploreButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const isMenu = pathname === "/menu";

  const dismissExplore = (restoreFocus = true) => {
    setExploreOpen(false);
    if (restoreFocus) window.requestAnimationFrame(() => exploreButtonRef.current?.focus());
  };

  useEffect(() => {
    if (!exploreOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setExploreOpen(false);
        window.requestAnimationFrame(() => exploreButtonRef.current?.focus());
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [exploreOpen]);

  const toggleExplore = () => {
    if (exploreOpen) {
      dismissExplore();
      return;
    }
    setExploreOpen(true);
    window.requestAnimationFrame(() => panelRef.current?.querySelector("a")?.focus());
  };

  return (
    <>
      <nav className={styles.explorePanel} id="mobile-explore-panel" aria-label="Explore Bohemian Beirut" ref={panelRef} hidden={!exploreOpen}>
        {EXPLORE_LINKS.map((item) => (
          <Link href={item.href} key={item.label} onClick={() => dismissExplore()}>{item.label}</Link>
        ))}
      </nav>
      <nav className={styles.mobileBar} aria-label="Primary">
        <button
          ref={exploreButtonRef}
          className={styles.exploreButton}
          type="button"
          aria-expanded={exploreOpen}
          aria-controls="mobile-explore-panel"
          onClick={toggleExplore}
        >
          <span>Explore</span>
          <svg className={exploreOpen ? styles.chevronOpen : styles.chevron} viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 6 4.5 4 4.5-4" /></svg>
        </button>
        <Link className={`${styles.foodLink} ${isMenu ? styles.foodLinkActive : ""}`} href="/menu" aria-current={isMenu ? "page" : undefined} onClick={() => dismissExplore(false)}>Food menu</Link>
        <a className="action actionPrimary" href={restaurant.phoneLink} aria-label="Call Bohemian Beirut" onClick={() => dismissExplore(false)}>
          <PhoneIcon /><span>Call</span>
        </a>
      </nav>
    </>
  );
}
