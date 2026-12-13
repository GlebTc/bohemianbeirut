"use client";

import styles from "./menu.module.css";

type Props = { sections: Array<{ id: string; navLabel: string }> };

export default function MenuJumpSelect({ sections }: Props) {
  return (
    <label className={styles.jumpControl}>
      <span>Jump to section</span>
      <select
        aria-label="Jump to section"
        defaultValue=""
        onChange={(event) => {
          const id = event.currentTarget.value;
          const section = document.getElementById(id);
          if (!section) return;
          window.history.pushState(null, "", `#${id}`);
          const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
          section.scrollIntoView({ behavior, block: "start" });
        }}
      >
        <option value="" disabled>Section</option>
        {sections.map((section) => <option value={section.id} key={section.id}>{section.navLabel}</option>)}
      </select>
      <span className={styles.selectArrow} aria-hidden="true">⌄</span>
    </label>
  );
}
