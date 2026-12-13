"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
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
  const [isVisible, setIsVisible] = useState(pathname === "/menu");
  const navigationRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isMenu = pathname === "/menu";

  const dismissExplore = useCallback((restoreFocus = false) => {
    setExploreOpen(false);
    if (restoreFocus) window.requestAnimationFrame(() => toggleRef.current?.focus());
  }, []);

  useEffect(() => {
    const updateFromScroll = () => {
      const y = window.scrollY;
      if (pathname === "/menu") setIsVisible(true);
      else if (y > 48) setIsVisible(true);
      else if (y <= 8) {
        setIsVisible(false);
        setExploreOpen(false);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("pageshow", updateFromScroll);
    window.addEventListener("popstate", updateFromScroll);
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("pageshow", updateFromScroll);
      window.removeEventListener("popstate", updateFromScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!exploreOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        dismissExplore(true);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!navigationRef.current?.contains(event.target as Node)) dismissExplore();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [dismissExplore, exploreOpen]);

  const toggleExplore = () => {
    if (exploreOpen) {
      dismissExplore();
      return;
    }
    setExploreOpen(true);
    window.requestAnimationFrame(() => navigationRef.current?.querySelector<HTMLAnchorElement>("#mobile-explore-panel a")?.focus());
  };

  return (
    <nav
      ref={navigationRef}
      className={`${styles.mobileNavigation} ${isVisible ? styles.visible : ""}`}
      aria-label="Site navigation"
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
      <div className={styles.topBar}>
        <button
          ref={toggleRef}
          className={styles.hamburger}
          type="button"
          aria-label={exploreOpen ? "Close site navigation" : "Open site navigation"}
          aria-expanded={exploreOpen}
          aria-controls="mobile-explore-panel"
          onClick={toggleExplore}
        >
          <span className={`${styles.hamburgerIcon} ${exploreOpen ? styles.hamburgerOpen : ""}`} aria-hidden="true"><i /><i /><i /></span>
        </button>
        <div className={styles.actions}>
          <Link className={styles.menuLink} href="/menu" aria-current={isMenu ? "page" : undefined} onClick={() => dismissExplore()} >Menu</Link>
          <a className="action actionPrimary" href={restaurant.phoneLink} aria-label="Call Bohemian Beirut" onClick={() => dismissExplore()}>
            <PhoneIcon /><span>Call</span>
          </a>
        </div>
      </div>
      <div className={styles.explorePanel} id="mobile-explore-panel" hidden={!exploreOpen}>
        <h2>Explore</h2>
        <div className={styles.exploreLinks}>
          {EXPLORE_LINKS.map((item) => (
            <Link href={item.href} key={item.label} onClick={() => dismissExplore()}>{item.label}</Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
