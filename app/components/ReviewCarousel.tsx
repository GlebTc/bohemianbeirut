"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import styles from "./ReviewCarousel.module.css";

const reviews = [
  { quote: "Bohemian Beirut is a very authentic restaurant with a special vibe. The food is phenomenal, fresh and healthy.", name: "Yasaman Bahrami Samani" },
  { quote: "It was an absolute abundance of food and we took leftovers home. The service was quick and friendly.", name: "Colleen Macfarlane" },
  { quote: "The food here is amazing and the whole vibe of the place is so nice, with really cozy rustic Lebanese décor.", name: "Matthew Chalouhi" },
  { quote: "The bread on the side is just great! It is definitely a great place for friends to sit together and have an amazing time.", name: "Yasaman Bahrami Samani" },
];

export default function ReviewCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const move = (step: number) => {
    const next = Math.max(0, Math.min(reviews.length - 1, index + step));
    const track = trackRef.current;
    if (!track || next === index) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIndex(next);
    track.scrollTo({ left: next * track.clientWidth, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return <section className={styles.section} id="guest-reviews" aria-labelledby="reviews-title" aria-roledescription="carousel">
    <div className={styles.inner}>
      <p className={styles.kicker} id="reviews-title">Kind words from our table</p>
      <Image className={styles.flower} src="/images/original/star.svg" alt="" width={31} height={31} />
      <div
        className={styles.track}
        ref={trackRef}
        onScroll={(event) => setIndex(Math.max(0, Math.min(reviews.length - 1, Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))))}
        aria-label="Guest testimonials"
      >
        {reviews.map((review, reviewIndex) => <figure
          className={styles.slide}
          key={review.name + reviewIndex}
          role="group"
          aria-roledescription="slide"
          aria-label={`${reviewIndex + 1} of ${reviews.length}`}
          aria-hidden={index !== reviewIndex}
        >
          <blockquote>“{review.quote}”</blockquote>
          <figcaption>{review.name}</figcaption>
        </figure>)}
      </div>
      <div className={styles.controls} role="group" aria-label="Testimonial navigation">
        <button className={`${styles.arrow} iconControl`} type="button" onClick={() => move(-1)} aria-label="Previous guest review" disabled={index === 0}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7" /></svg>
        </button>
        <span className={styles.position} aria-live="polite">{index + 1} of {reviews.length}</span>
        <button className={`${styles.arrow} iconControl`} type="button" onClick={() => move(1)} aria-label="Next guest review" disabled={index === reviews.length - 1}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5 7 7-7 7" /></svg>
        </button>
      </div>
      <a className={styles.more} href="https://maps.app.goo.gl/6M2wootsJhkGx4HP8" target="_blank" rel="noreferrer">Read more reviews <span aria-hidden="true">↗</span></a>
    </div>
  </section>;
}
