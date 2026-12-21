"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { scrollToSection } from "../scroll-to-section";
import { restaurant } from "../site-info";
import styles from "./SiteNavigation.module.css";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Catering", href: "/#catering" },
  { label: "Guest reviews", href: "/#guest-reviews" },
  { label: "Other spots", href: "/#other-spots" },
  { label: "Visit & hours", href: "/#visit" },
];

export default function SiteNavigation() {
  const pathname = usePathname();
  const [exploreOpen, setExploreOpen] = useState(false);
  const [heroActionsHaveLeft, setHeroActionsHaveLeft] = useState(pathname === "/menu");
  const [hasScrolled, setHasScrolled] = useState(false);
  const navigationRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const exploreOpenRef = useRef(false);
  const isMenu = pathname === "/menu";

  const dismissExplore = useCallback((restoreFocus = false) => {
    exploreOpenRef.current = false;
    setExploreOpen(false);
    if (restoreFocus) window.requestAnimationFrame(() => toggleRef.current?.focus());
  }, []);

  useLayoutEffect(() => {
    if (pathname === "/menu") {
      setHeroActionsHaveLeft(true);
      return;
    }

    const ctaRow = document.getElementById("hero-actions");
    if (!ctaRow) {
      setHeroActionsHaveLeft(false);
      return;
    }

    const updateFromCtaPosition = () => {
      const shouldShow = ctaRow.getBoundingClientRect().bottom <= 0;
      setHeroActionsHaveLeft(shouldShow);
      if (!shouldShow && exploreOpenRef.current) dismissExplore();
    };
    const observer = new IntersectionObserver(updateFromCtaPosition, { root: null, threshold: 0 });
    observer.observe(ctaRow);
    updateFromCtaPosition();
    window.addEventListener("scroll", updateFromCtaPosition, { passive: true });
    window.addEventListener("pageshow", updateFromCtaPosition);
    window.addEventListener("popstate", updateFromCtaPosition);
    window.addEventListener("hashchange", updateFromCtaPosition);
    window.addEventListener("resize", updateFromCtaPosition);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateFromCtaPosition);
      window.removeEventListener("pageshow", updateFromCtaPosition);
      window.removeEventListener("popstate", updateFromCtaPosition);
      window.removeEventListener("hashchange", updateFromCtaPosition);
      window.removeEventListener("resize", updateFromCtaPosition);
    };
  }, [dismissExplore, pathname]);

  useLayoutEffect(() => {
    const updateScrollSurface = () => setHasScrolled(window.scrollY > 0);
    updateScrollSurface();
    window.addEventListener("scroll", updateScrollSurface, { passive: true });
    window.addEventListener("pageshow", updateScrollSurface);
    window.addEventListener("popstate", updateScrollSurface);
    return () => {
      window.removeEventListener("scroll", updateScrollSurface);
      window.removeEventListener("pageshow", updateScrollSurface);
      window.removeEventListener("popstate", updateScrollSurface);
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

  useEffect(() => {
    const onSectionNavigation = () => dismissExplore();
    window.addEventListener("bohemianbeirut:section-navigation", onSectionNavigation);
    return () => window.removeEventListener("bohemianbeirut:section-navigation", onSectionNavigation);
  }, [dismissExplore]);

  const toggleExplore = () => {
    if (exploreOpenRef.current) {
      dismissExplore();
      return;
    }
    exploreOpenRef.current = true;
    setExploreOpen(true);
    window.requestAnimationFrame(() => {
      if (exploreOpenRef.current) navigationRef.current?.querySelector<HTMLAnchorElement>("#mobile-explore-panel a")?.focus();
    });
  };

  const goHome = (event: MouseEvent<HTMLAnchorElement>) => {
    dismissExplore();
    if (pathname !== "/") return;
    event.preventDefault();
    if (window.location.hash || window.location.search) {
      window.history.pushState(window.history.state, "", "/");
    }
    scrollToSection(document.body);
  };

  const actionsVisible = isMenu || heroActionsHaveLeft;

  return (
    <nav
      ref={navigationRef}
      className={`${styles.mobileNavigation} ${isMenu ? styles.menuNavigation : ""} ${styles.visible} ${hasScrolled ? styles.scrolled : ""}`}
      aria-label="Site navigation"
      aria-hidden={false}
      inert={false}
    >
      <div className={`${styles.topBar} ${isMenu ? styles.menuTopBar : ""}`}>
        <div className={styles.desktopLead}>
          <Link className={styles.desktopBrand} href="/" aria-label="Bohemian Beirut home" onClick={goHome}>
            <Image src="/brand/wordmark.svg" alt="" width={350} height={129} priority />
          </Link>
          <nav className={styles.desktopLinks} aria-label="Explore the restaurant">
            <Link href="/#about">About</Link>
            <Link href="/#catering">Catering</Link>
            <Link href="/#other-spots">Other spots</Link>
          </nav>
        </div>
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
        {isMenu && (
          <Link className={styles.menuBrand} href="/" aria-label="Bohemian Beirut home" onClick={() => dismissExplore()}>
            <Image src="/brand/wordmark.svg" alt="" width={350} height={129} priority />
          </Link>
        )}
        <div className={`${styles.actions} ${actionsVisible ? styles.actionsReady : ""}`} aria-hidden={!actionsVisible} inert={!actionsVisible}>
          {!isMenu && <Link className={`action actionFilled actionCompact ${styles.menuLink}`} href="/menu" onClick={() => dismissExplore()}><span className="actionLabel">Menu</span></Link>}
          <a className={`action ${isMenu ? "actionFilled" : "actionOutlined"} actionCompact`} href={restaurant.phoneLink} aria-label="Call Bohemian Beirut" onClick={() => dismissExplore()}>
            <span className="actionLabel">Call</span>
          </a>
        </div>
      </div>
      <div className={`${styles.explorePanel} ${exploreOpen ? styles.explorePanelOpen : ""}`} id="mobile-explore-panel" aria-hidden={!exploreOpen} inert={!exploreOpen}>
        <h2>Explore</h2>
        <div className={styles.exploreLinks}>
          {EXPLORE_LINKS.map((item) => (
            <Link
              href={item.href}
              key={item.label}
              onClick={(event) => {
                dismissExplore();
                if (item.label !== "Home" || pathname !== "/") return;
                event.preventDefault();
                if (window.location.pathname !== "/" || window.location.hash || window.location.search) {
                  window.history.pushState(window.history.state, "", "/");
                }
                scrollToSection(document.body);
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
