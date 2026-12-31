"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { resolveMenuSectionId } from "../menu/menu-data";

const HOME_HASH_ALIASES: Record<string, string> = {
  locations: "other-spots",
  scroll: "",
};

export default function LegacyHashRedirect() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (pathname !== "/") return;

    const redirectLegacyHash = () => {
      const rawHash = decodeURIComponent(window.location.hash.slice(1));
      if (!rawHash) return;

      const menuId = resolveMenuSectionId(rawHash);
      const menuSectionIds = new Set([
        "lunch",
        "salad",
        "mezza",
        "mains",
        "sides",
        "dessert",
        "hot-drinks",
        "cold-drinks",
        "cocktails",
        "beer",
        "white-wine",
        "red-wine",
        "rose",
        "sparkling",
      ]);

      if (menuSectionIds.has(menuId)) {
        router.replace(`/menu#${menuId}`);
        return;
      }

      if (rawHash in HOME_HASH_ALIASES) {
        const nextHash = HOME_HASH_ALIASES[rawHash];
        const nextUrl = nextHash ? `/#${nextHash}` : "/";
        window.history.replaceState(window.history.state, "", nextUrl);
        if (nextHash) document.getElementById(nextHash)?.scrollIntoView();
      }
    };

    redirectLegacyHash();
    window.addEventListener("hashchange", redirectLegacyHash);
    return () => window.removeEventListener("hashchange", redirectLegacyHash);
  }, [pathname, router]);

  return null;
}
