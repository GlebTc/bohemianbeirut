"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { scrollToSection } from "../scroll-to-section";

type PendingScroll = { pathname: string; id: string };

export default function SectionScrollController() {
  const pathname = usePathname();
  const router = useRouter();
  const pendingScroll = useRef<PendingScroll | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const clicked = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!clicked || clicked.target && clicked.target !== "_self" || clicked.hasAttribute("download")) return;
      if (clicked.hasAttribute("data-menu-category") || clicked.hasAttribute("data-menu-view")) return;

      const url = new URL(clicked.href, window.location.href);
      if (url.origin !== window.location.origin || !url.hash) return;
      const id = decodeURIComponent(url.hash.slice(1));
      if (!id) return;
      if (clicked.closest("#mobile-explore-panel")) window.dispatchEvent(new Event("bohemianbeirut:section-navigation"));

      if (url.pathname === window.location.pathname) {
        const target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        const nextUrl = `${url.pathname}${url.search}${url.hash}`;
        if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
          window.history.pushState(window.history.state, "", nextUrl);
        }
        scrollToSection(target);
        return;
      }

      if (url.pathname === "/") {
        event.preventDefault();
        pendingScroll.current = { pathname: url.pathname, id };
        router.push(`${url.pathname}${url.search}${url.hash}`, { scroll: false });
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  useEffect(() => {
    const pending = pendingScroll.current;
    if (!pending || pathname !== pending.pathname) return;

    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        const target = document.getElementById(pending.id);
        if (target) scrollToSection(target);
        pendingScroll.current = null;
      });
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [pathname]);

  return null;
}
