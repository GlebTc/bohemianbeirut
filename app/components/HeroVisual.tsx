"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import styles from "./HeroVisual.module.css";
import { CAROUSEL_INTERVAL_MS, CAROUSEL_REVEAL_MS } from "./carousel-config";

const HERO_PHOTOS = [
  { src: "/images/hero/scene-5.jpg", alt: "A platter of grilled meat, salad, and shared plates", label: "Made to share" },
  { src: "/images/hero/scene-1.jpg", alt: "A table filled with Lebanese dishes, ready to share", label: "A table to share" },
  { src: "/images/hero/scene-4.jpg", alt: "Two red cocktails with lime on a wooden table", label: "A taste of Beirut" },
  { src: "/images/hero/scene-3.jpg", alt: "A guest cutting into a plate of Lebanese food", label: "Around the table" },
  { src: "/images/hero/scene-2.jpg", alt: "Tasseled pendant lights in the Bohemian Beirut dining room", label: "The dining room" },
] as const;

const PHOTO_SIZES = "(max-width: 759px) calc(100vw - 32px), 48vw";
const SWIPE_DISTANCE_PX = 40;

async function waitForDecodedImage(image: HTMLImageElement) {
  if (!image.complete || image.naturalWidth === 0) {
    await new Promise<void>((resolve, reject) => {
      const handleLoad = () => {
        cleanup();
        resolve();
      };
      const handleError = () => {
        cleanup();
        reject(new Error("Hero photo failed to load"));
      };
      const cleanup = () => {
        image.removeEventListener("load", handleLoad);
        image.removeEventListener("error", handleError);
      };
      image.addEventListener("load", handleLoad);
      image.addEventListener("error", handleError);
    });
  }

  if (typeof image.decode === "function") {
    await image.decode();
  }
}

export default function HeroVisual() {
  const incomingRef = useRef<HTMLImageElement | null>(null);
  const currentPhotoRef = useRef(0);
  const incomingPhotoRef = useRef<number | null>(null);
  const queuedPhotoRef = useRef<number | null>(null);
  const transitionIdRef = useRef(0);
  const revealTimerRef = useRef<number | null>(null);
  const rotationTimerRef = useRef<number | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [motionPreferenceChecked, setMotionPreferenceChecked] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [incomingPhoto, setIncomingPhoto] = useState<number | null>(null);
  const [isOpening, setIsOpening] = useState(false);
  const [isSnapping, setIsSnapping] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const clearRevealTimer = () => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  };

  const finishReveal = useCallback((nextPhoto: number, transitionId: number) => {
    if (transitionIdRef.current !== transitionId) return;
    transitionIdRef.current += 1;
    clearRevealTimer();
    currentPhotoRef.current = nextPhoto;
    setIsSnapping(true);
    setCurrentPhoto(nextPhoto);
    setIsOpening(false);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        incomingPhotoRef.current = null;
        setIncomingPhoto(null);
        setIsSnapping(false);
      });
    });
  }, []);

  const showPhoto = useCallback((nextPhoto: number, immediate = false) => {
    const normalizedPhoto = (nextPhoto + HERO_PHOTOS.length) % HERO_PHOTOS.length;
    if (normalizedPhoto === currentPhotoRef.current && incomingPhotoRef.current === null) return;

    if (immediate || prefersReducedMotion) {
      transitionIdRef.current += 1;
      clearRevealTimer();
      queuedPhotoRef.current = null;
      currentPhotoRef.current = normalizedPhoto;
      incomingPhotoRef.current = null;
      setIsSnapping(true);
      setCurrentPhoto(normalizedPhoto);
      setIncomingPhoto(null);
      setIsOpening(false);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setIsSnapping(false));
      });
      return;
    }

    if (incomingPhotoRef.current !== null) {
      queuedPhotoRef.current = normalizedPhoto;
      return;
    }

    incomingPhotoRef.current = normalizedPhoto;
    setIncomingPhoto(normalizedPhoto);
    setIsOpening(false);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(preference.matches);
    updatePreference();
    setMotionPreferenceChecked(true);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (incomingPhoto === null) return;

    const transitionId = transitionIdRef.current + 1;
    transitionIdRef.current = transitionId;
    const incomingImage = incomingRef.current;
    let cancelled = false;

    const startReveal = async () => {
      let image = incomingImage;
      if (!image) {
        await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
        image = incomingRef.current;
      }
      if (!image) return;
      try {
        await waitForDecodedImage(image);
      } catch {
        if (!cancelled && transitionIdRef.current === transitionId) {
          incomingPhotoRef.current = null;
          setIncomingPhoto(null);
          setIsOpening(false);
        }
        return;
      }

      if (cancelled || transitionIdRef.current !== transitionId) return;

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (cancelled || transitionIdRef.current !== transitionId) return;
          setIsOpening(true);
          revealTimerRef.current = window.setTimeout(() => {
            finishReveal(incomingPhoto, transitionId);
          }, CAROUSEL_REVEAL_MS + 80);
        });
      });
    };

    void startReveal();
    return () => {
      cancelled = true;
    };
  }, [finishReveal, incomingPhoto]);

  useEffect(() => {
    if (incomingPhoto !== null || queuedPhotoRef.current === null) return;
    const queuedPhoto = queuedPhotoRef.current;
    queuedPhotoRef.current = null;
    if (queuedPhoto !== currentPhotoRef.current) showPhoto(queuedPhoto);
  }, [currentPhoto, incomingPhoto, showPhoto]);

  useEffect(() => {
    if (!motionPreferenceChecked || prefersReducedMotion || isPaused || incomingPhoto !== null) return;
    rotationTimerRef.current = window.setTimeout(() => {
      showPhoto(currentPhotoRef.current + 1);
    }, CAROUSEL_INTERVAL_MS);
    return () => {
      if (rotationTimerRef.current !== null) window.clearTimeout(rotationTimerRef.current);
    };
  }, [currentPhoto, incomingPhoto, isPaused, motionPreferenceChecked, prefersReducedMotion, showPhoto]);

  useEffect(() => () => {
    clearRevealTimer();
    if (rotationTimerRef.current !== null) window.clearTimeout(rotationTimerRef.current);
  }, []);

  const latestPhotoIndex = () => queuedPhotoRef.current ?? incomingPhotoRef.current ?? currentPhotoRef.current;
  const current = HERO_PHOTOS[currentPhoto];
  const incoming = incomingPhoto === null ? null : HERO_PHOTOS[incomingPhoto];
  const previousPhoto = HERO_PHOTOS[(currentPhoto - 1 + HERO_PHOTOS.length) % HERO_PHOTOS.length];
  const nextPhoto = HERO_PHOTOS[(currentPhoto + 1) % HERO_PHOTOS.length];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(latestPhotoIndex() - 1, prefersReducedMotion);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(latestPhotoIndex() + 1, prefersReducedMotion);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.closest("button")) return;
    swipeStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < SWIPE_DISTANCE_PX || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    showPhoto(latestPhotoIndex() + (deltaX < 0 ? 1 : -1), prefersReducedMotion);
  };

  return (
    <div
      className={styles.visual}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Restaurant photographs"
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        swipeStartRef.current = null;
      }}
    >
      {incoming && (
        <Image
          ref={incomingRef}
          className={styles.incoming}
          src={incoming.src}
          alt=""
          fill
          sizes={PHOTO_SIZES}
          draggable={false}
          aria-hidden="true"
        />
      )}
      {(["left", "right"] as const).map((side) => (
        <div
          key={side}
          className={[
            styles.door,
            side === "left" ? styles.doorLeft : styles.doorRight,
            isOpening ? styles.doorOpen : "",
            isSnapping || prefersReducedMotion ? styles.doorSnap : "",
          ].filter(Boolean).join(" ")}
          onTransitionEnd={(event) => {
            if (!isOpening || side !== "left" || event.propertyName !== "transform") return;
            if (incomingPhotoRef.current === null) return;
            finishReveal(incomingPhotoRef.current, transitionIdRef.current);
          }}
        >
          <Image
            className={styles.photo}
            src={current.src}
            alt={side === "left" ? current.alt : ""}
            fill
            priority={currentPhoto === 0}
            sizes={PHOTO_SIZES}
            draggable={false}
            aria-hidden={side !== "left"}
          />
        </div>
      ))}
      <nav className={styles.sceneNavigation} aria-label="Hero photographs">
        <button
          className={styles.sceneArrow}
          type="button"
          onClick={() => showPhoto(latestPhotoIndex() - 1, prefersReducedMotion)}
          aria-label={`Show previous photograph: ${previousPhoto.label}`}
        >
          <span aria-hidden="true">‹</span>
        </button>
        {HERO_PHOTOS.map((photo, index) => (
          <button
            className={styles.sceneDot}
            type="button"
            key={photo.src}
            onClick={() => showPhoto(index, prefersReducedMotion)}
            aria-label={`Show photograph ${index + 1}: ${photo.label}`}
            aria-current={currentPhoto === index ? "true" : undefined}
          >
            <span className={`${styles.dot} ${currentPhoto === index ? styles.activeDot : ""}`} aria-hidden="true" />
          </button>
        ))}
        <button
          className={styles.pauseButton}
          type="button"
          onClick={() => setIsPaused((paused) => !paused)}
          aria-label={isPaused ? "Play photograph rotation" : "Pause photograph rotation"}
          aria-pressed={isPaused}
        >
          <span aria-hidden="true">{isPaused ? "▶" : "❚❚"}</span>
        </button>
        <button
          className={styles.sceneArrow}
          type="button"
          onClick={() => showPhoto(latestPhotoIndex() + 1, prefersReducedMotion)}
          aria-label={`Show next photograph: ${nextPhoto.label}`}
        >
          <span aria-hidden="true">›</span>
        </button>
      </nav>
    </div>
  );
}
