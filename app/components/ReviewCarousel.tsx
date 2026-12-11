"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./ReviewCarousel.module.css";

const reviews = [
  { quote: "Bohemian Beirut is a very authentic restaurant with a special vibe. The food is phenomenal, fresh and healthy.", name: "Yasaman Bahrami Samani" },
  { quote: "It was an absolute abundance of food and we took leftovers home. The service was quick and friendly.", name: "Colleen Macfarlane" },
  { quote: "The food here is amazing and the whole vibe of the place is so nice, with really cozy rustic Lebanese décor.", name: "Matthew Chalouhi" },
  { quote: "The bread on the side is just great! It is definitely a great place for friends to sit together and have an amazing time.", name: "Yasaman Bahrami Samani" },
];

export default function ReviewCarousel() {
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex((current) => (current + step + reviews.length) % reviews.length);
  const review = reviews[index];
  return <section className={styles.section} aria-labelledby="reviews-title">
    <div className={styles.inner}>
      <p className={styles.kicker} id="reviews-title">Kind words from our table</p>
      {/* Original hand-drawn signature motif. */}
      <Image className={styles.flower} src="/images/original/star.svg" alt="" width={31} height={31} />
      <figure className={styles.quote} aria-live="polite" aria-atomic="true">
        <blockquote>“{review.quote}”</blockquote><figcaption>{review.name}</figcaption>
      </figure>
      <div className={styles.controls}>
        <button onClick={() => move(-1)} aria-label="Previous guest review">← <span>Previous</span></button>
        <span className={styles.position} aria-label={`Review ${index + 1} of ${reviews.length}`}>{index + 1} of {reviews.length}</span>
        <button onClick={() => move(1)} aria-label="Next guest review"><span>Next</span> →</button>
      </div>
      <a className={styles.more} href="https://maps.app.goo.gl/6M2wootsJhkGx4HP8" target="_blank" rel="noreferrer">Read more reviews ↗</a>
    </div>
  </section>;
}
