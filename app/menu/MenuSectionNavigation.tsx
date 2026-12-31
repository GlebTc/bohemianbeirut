"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToSection } from "../scroll-to-section";
import { resolveMenuSectionId, type MenuSection, type MenuView } from "./menu-data";
import styles from "./menu.module.css";

type Props = { foodSections: MenuSection[]; drinkSections: MenuSection[] };

export default function MenuSectionNavigation({ foodSections, drinkSections }: Props) {
  const navigationRef = useRef<HTMLElement>(null);
  const jumpingToRef = useRef<string | null>(null);
  const sections = [...foodSections, ...drinkSections];
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const view: MenuView = drinkSections.some((section) => section.id === activeId) ? "drinks" : "food";
  const visibleSections = view === "drinks" ? drinkSections : foodSections;
  const sectionIds = sections.map(({ id }) => id).join(",");

  useEffect(() => {
    const nav = navigationRef.current;
    if (!nav) return;

    const root = document.documentElement;
    const previousMobileHeight = root.style.getPropertyValue("--menu-mobile-controls-height");
    const updateHeight = () => {
      const height = `${Math.ceil(nav.getBoundingClientRect().height)}px`;
      root.style.setProperty("--menu-mobile-controls-height", height);
    };
    updateHeight();
    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(nav);

    const ids = sectionIds.split(",").filter(Boolean);
    const sectionsInDom = () => ids.map((id) => document.getElementById(id)).filter((section): section is HTMLElement => section instanceof HTMLElement);
    const navigationOffset = () => {
      const stickyTop = Number.parseFloat(getComputedStyle(nav).top) || 0;
      return stickyTop + nav.getBoundingClientRect().height;
    };
    const completeJump = (id: string) => {
      jumpingToRef.current = null;
      setActiveId(id);
    };

    const syncFromScroll = () => {
      if (jumpingToRef.current) {
        const target = document.getElementById(jumpingToRef.current);
        if (target && Math.abs(target.getBoundingClientRect().top - navigationOffset()) <= 4) {
          completeJump(target.id);
          return;
        }
        if (jumpingToRef.current) return;
      }

      const available = sectionsInDom();
      if (!available.length) return;
      let current = available[0];
      const line = navigationOffset() + 2;
      for (const section of available) {
        if (section.getBoundingClientRect().top <= line) current = section;
        else break;
      }
      if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) current = available[available.length - 1];
      setActiveId(current.id);
    };

    const releaseJump = () => {
      if (!jumpingToRef.current) return;
      jumpingToRef.current = null;
      syncFromScroll();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) releaseJump();
    };
    const jumpToId = (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      jumpingToRef.current = id;
      setActiveId(id);
      const expectedDrinks = Boolean(document.getElementById("drinks-menu")?.contains(target));
      const started = performance.now();
      const scrollWhenReady = () => {
        const nav = navigationRef.current;
        const group = nav?.querySelector("[aria-label$='categories']");
        const label = group?.getAttribute("aria-label") ?? "";
        const ready = expectedDrinks ? label.startsWith("Drinks") : label.startsWith("Food");
        if (!ready && performance.now() - started < 800) {
          window.requestAnimationFrame(scrollWhenReady);
          return;
        }
        updateHeight();
        scrollToSection(target, {
          onComplete: () => {
            updateHeight();
            const stickyBottom = (Number.parseFloat(getComputedStyle(nav!).top) || 0) + (nav?.getBoundingClientRect().height ?? 0);
            const heading = target.querySelector("h2") ?? target;
            const headingTop = heading.getBoundingClientRect().top;
            if (headingTop < stickyBottom + 8) {
              window.scrollTo({ top: Math.max(0, window.scrollY + headingTop - stickyBottom - 8), behavior: "instant" });
            }
            completeJump(id);
          },
          onInterrupt: releaseJump,
        });
      };
      window.requestAnimationFrame(scrollWhenReady);
    };
    const onPopState = () => {
      const id = resolveMenuSectionId(decodeURIComponent(window.location.hash.slice(1)));
      if (!ids.includes(id)) {
        jumpingToRef.current = null;
        setActiveId(ids[0] ?? "");
        return;
      }
      jumpToId(id);
    };

    const onCategoryClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[data-menu-category], a[data-menu-view]") : null;
      if (!link) return;
      const id = resolveMenuSectionId(decodeURIComponent(new URL(link.href).hash.slice(1)));
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      const nextUrl = `${window.location.pathname}#${id}`;
      if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
        window.history.pushState(window.history.state, "", nextUrl);
      }
      jumpToId(id);
    };

    const initialHash = resolveMenuSectionId(decodeURIComponent(window.location.hash.slice(1)));
    if (ids.includes(initialHash)) {
      jumpToId(initialHash);
    } else if (new URLSearchParams(window.location.search).get("view") === "drinks") {
      jumpToId("hot-drinks");
    } else {
      setActiveId(ids[0] ?? "");
    }

    const onManualInput = () => releaseJump();
    document.addEventListener("click", onCategoryClick);
    window.addEventListener("scroll", syncFromScroll, { passive: true });
    window.addEventListener("wheel", onManualInput, { passive: true });
    window.addEventListener("touchstart", onManualInput, { passive: true });
    window.addEventListener("pointerdown", onManualInput, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      resizeObserver.disconnect();
      document.removeEventListener("click", onCategoryClick);
      window.removeEventListener("scroll", syncFromScroll);
      window.removeEventListener("wheel", onManualInput);
      window.removeEventListener("touchstart", onManualInput);
      window.removeEventListener("pointerdown", onManualInput);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
      if (previousMobileHeight) root.style.setProperty("--menu-mobile-controls-height", previousMobileHeight);
      else root.style.removeProperty("--menu-mobile-controls-height");
    };
  }, [sectionIds]);

  const viewChoices = (
    <div className={styles.viewChoices} role="group" aria-label="Menu type">
      <a className={view === "food" ? styles.activeView : styles.viewChoice} href="#lunch" data-menu-view aria-current={view === "food" ? "true" : undefined}>Food</a>
      <a className={view === "drinks" ? styles.activeView : styles.viewChoice} href="#hot-drinks" data-menu-view aria-current={view === "drinks" ? "true" : undefined}>Drinks</a>
    </div>
  );
  const categoryChoices = (className: string, key?: string) => (
    <div className={className} key={key} role="group" aria-label={`${view === "food" ? "Food" : "Drinks"} categories`}>
      {visibleSections.map((section) => (
        <a
          key={section.id}
          className={activeId === section.id ? styles.activeCategory : styles.category}
          href={`#${section.id}`}
          data-menu-category
          aria-current={activeId === section.id ? "location" : undefined}
        >
          {section.navLabel}
        </a>
      ))}
    </div>
  );

  return (
    <>
      <nav className={styles.menuNavigation} ref={navigationRef} aria-label="Menu navigation">
        {viewChoices}
        {categoryChoices(`${styles.categoryChoices} ${view === "drinks" ? styles.drinksCategories : styles.foodCategories}`, view)}
      </nav>
      <aside className={styles.desktopIndex} aria-label={`${view === "food" ? "Food" : "Drinks"} menu index`}>
        {viewChoices}
        <nav className={styles.desktopCategories} aria-label="Menu sections">
          {visibleSections.map((section) => (
            <a
              key={section.id}
              className={activeId === section.id ? styles.activeIndexLink : styles.indexLink}
              href={`#${section.id}`}
              data-menu-category
              aria-current={activeId === section.id ? "location" : undefined}
            >
              {section.navLabel}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}
