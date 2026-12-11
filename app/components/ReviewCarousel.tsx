"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./ReviewCarousel.module.css";
import { CAROUSEL_FADE_MS, CAROUSEL_INTERVAL_MS } from "./carousel-config";

const reviews = [
  { quote: "Bohemian Beirut is a very authentic restaurant with a special vibe. The food is phenomenal, fresh and healthy.", name: "Yasaman Bahrami Samani" },
  { quote: "It was an absolute abundance of food and we took leftovers home. The service was quick and friendly.", name: "Colleen Macfarlane" },
  { quote: "The food here is amazing and the whole vibe of the place is so nice, with really cozy rustic Lebanese décor.", name: "Matthew Chalouhi" },
  { quote: "The bread on the side is just great! It is definitely a great place for friends to sit together and have an amazing time.", name: "Yasaman Bahrami Samani" },
];

export default function ReviewCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const move = (step: number) => setIndex((current) => (current + step + reviews.length) % reviews.length);
  const review = reviews[index];
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % reviews.length), CAROUSEL_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, reducedMotion]);
  return <section className={styles.section} aria-labelledby="reviews-title">
    <div className={styles.inner} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}>
      <p className={styles.kicker} id="reviews-title">Kind words from our table</p>
      {/* Original hand-drawn signature motif. */}
      <Image className={styles.flower} src="/images/original/star.svg" alt="" width={31} height={31} />
      <figure key={index} className={styles.quote} aria-live="off" aria-atomic="true" style={{ animationDuration: `${CAROUSEL_FADE_MS}ms` }}>
        <blockquote>“{review.quote}”</blockquote><figcaption>{review.name}</figcaption>
      </figure>
      <div className={styles.controls} role="group" aria-label="Testimonial carousel controls">
        <button className={styles.arrow} onClick={() => move(-1)} aria-label="Previous guest review">←</button>
        <div className={styles.dots}>
          {reviews.map((item, itemIndex) => <button key={item.name + itemIndex} className={styles.dotButton} onClick={() => setIndex(itemIndex)} aria-label={`Show review ${itemIndex + 1}`} aria-current={index === itemIndex ? "true" : undefined}><span className={index === itemIndex ? styles.activeDot : ""} /></button>)}
        </div>
        <span className={styles.position} aria-live="polite">{index + 1} <span aria-hidden="true">/</span> {reviews.length}</span>
        <button className={styles.arrow} onClick={() => move(1)} aria-label="Next guest review">→</button>
      </div>
      <a className={styles.more} href="https://maps.app.goo.gl/6M2wootsJhkGx4HP8" target="_blank" rel="noreferrer">Read more reviews ↗</a>
    </div>
  </section>;
}
