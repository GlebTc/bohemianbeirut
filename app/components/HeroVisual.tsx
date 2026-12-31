"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent } from "react";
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
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const currentPhotoRef = useRef(0);
  const incomingPhotoRef = useRef<number | null>(null);
  const queuedPhotoRef = useRef<number | null>(null);
  const transitionIdRef = useRef(0);
  const revealTimerRef = useRef<number | null>(null);
  const rotationTimerRef = useRef<number | null>(null);
  const remainingMsRef = useRef(CAROUSEL_INTERVAL_MS);
  const rotationStartedAtRef = useRef<number | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const pausedRef = useRef(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [motionPreferenceChecked, setMotionPreferenceChecked] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [incomingPhoto, setIncomingPhoto] = useState<number | null>(null);
  const [isFading, setIsFading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progressEpoch, setProgressEpoch] = useState(0);

  const clearRevealTimer = () => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  };

  const clearRotationTimer = () => {
    if (rotationTimerRef.current !== null) {
      window.clearTimeout(rotationTimerRef.current);
      rotationTimerRef.current = null;
    }
    rotationStartedAtRef.current = null;
  };

  const finishReveal = useCallback((nextPhoto: number, transitionId: number) => {
    if (transitionIdRef.current !== transitionId) return;
    transitionIdRef.current += 1;
    clearRevealTimer();
    currentPhotoRef.current = nextPhoto;
    incomingPhotoRef.current = null;
    remainingMsRef.current = CAROUSEL_INTERVAL_MS;
    setCurrentPhoto(nextPhoto);
    setIncomingPhoto(null);
    setIsFading(false);
    setProgressEpoch((epoch) => epoch + 1);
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
      remainingMsRef.current = CAROUSEL_INTERVAL_MS;
      setCurrentPhoto(normalizedPhoto);
      setIncomingPhoto(null);
      setIsFading(false);
      setProgressEpoch((epoch) => epoch + 1);
      return;
    }

    if (incomingPhotoRef.current !== null) {
      queuedPhotoRef.current = normalizedPhoto;
      return;
    }

    incomingPhotoRef.current = normalizedPhoto;
    setIncomingPhoto(normalizedPhoto);
    setIsFading(false);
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
    let cancelled = false;

    const startReveal = async () => {
      let image = imageRefs.current[incomingPhoto];
      if (!image) {
        await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
        image = imageRefs.current[incomingPhoto];
      }
      if (!image) return;
      try {
        await waitForDecodedImage(image);
      } catch {
        if (!cancelled && transitionIdRef.current === transitionId) {
          incomingPhotoRef.current = null;
          setIncomingPhoto(null);
          setIsFading(false);
        }
        return;
      }

      if (cancelled || transitionIdRef.current !== transitionId) return;

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (cancelled || transitionIdRef.current !== transitionId) return;
          setIsFading(true);
          revealTimerRef.current = window.setTimeout(() => {
            finishReveal(incomingPhoto, transitionId);
          }, CAROUSEL_REVEAL_MS + 40);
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

  const hoveringRef = useRef(false);
  const keyboardFocusRef = useRef(false);

  const syncPausedState = useCallback(() => {
    const shouldPause = hoveringRef.current || keyboardFocusRef.current || document.hidden;
    if (shouldPause === pausedRef.current) return;
    if (shouldPause) {
      if (rotationStartedAtRef.current !== null) {
        remainingMsRef.current = Math.max(0, remainingMsRef.current - (performance.now() - rotationStartedAtRef.current));
      }
      clearRotationTimer();
    }
    pausedRef.current = shouldPause;
    setIsPaused(shouldPause);
  }, []);

  useEffect(() => {
    if (!motionPreferenceChecked || prefersReducedMotion || incomingPhoto !== null || isPaused) return;
    const delay = remainingMsRef.current || CAROUSEL_INTERVAL_MS;
    rotationStartedAtRef.current = performance.now();
    rotationTimerRef.current = window.setTimeout(() => {
      remainingMsRef.current = CAROUSEL_INTERVAL_MS;
      showPhoto(currentPhotoRef.current + 1);
    }, delay);
    return () => {
      if (rotationStartedAtRef.current !== null) {
        remainingMsRef.current = Math.max(0, remainingMsRef.current - (performance.now() - rotationStartedAtRef.current));
      }
      clearRotationTimer();
    };
  }, [currentPhoto, incomingPhoto, isPaused, motionPreferenceChecked, prefersReducedMotion, showPhoto]);

  useEffect(() => {
    const handleVisibility = () => {
      syncPausedState();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [syncPausedState]);

  useEffect(() => () => {
    clearRevealTimer();
    clearRotationTimer();
  }, []);

  const latestPhotoIndex = () => queuedPhotoRef.current ?? incomingPhotoRef.current ?? currentPhotoRef.current;
  const activePhoto = incomingPhoto ?? currentPhoto;
  const current = HERO_PHOTOS[activePhoto];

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
    keyboardFocusRef.current = false;
    syncPausedState();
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

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    keyboardFocusRef.current = false;
    syncPausedState();
  };

  return (
    <div
      className={`${styles.visual} ${isPaused ? styles.paused : ""}`}
      style={{ "--carousel-interval": `${CAROUSEL_INTERVAL_MS}ms` } as CSSProperties}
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
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        hoveringRef.current = true;
        syncPausedState();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        hoveringRef.current = false;
        syncPausedState();
      }}
      onFocus={(event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        keyboardFocusRef.current = target.matches(":focus-visible");
        syncPausedState();
      }}
      onBlur={onBlur}
    >
      {HERO_PHOTOS.map((photo, index) => {
        const isCurrent = index === currentPhoto;
        const isIncoming = index === incomingPhoto;
        const isLeaving = incomingPhoto !== null && isCurrent;
        const isActive = incomingPhoto === null ? isCurrent : isIncoming;
        return (
          <div
            key={photo.src}
            className={[
              styles.slide,
              isCurrent && incomingPhoto === null ? styles.slideCurrent : "",
              isLeaving ? styles.slideLeaving : "",
              isIncoming ? styles.slideIncoming : "",
              isIncoming && isFading ? styles.slideIncomingVisible : "",
              isLeaving && isFading ? styles.slideLeavingHidden : "",
              isActive ? styles.slideActive : "",
            ].filter(Boolean).join(" ")}
            aria-hidden={!isCurrent}
          >
            <div className={styles.media}>
              <Image
                ref={(node) => {
                  imageRefs.current[index] = node;
                }}
                className={styles.photo}
                src={photo.src}
                alt={isCurrent ? photo.alt : ""}
                fill
                priority={index === 0}
                sizes={PHOTO_SIZES}
                draggable={false}
              />
            </div>
          </div>
        );
      })}
      <div className={styles.chrome}>
        <p className={styles.caption}>{current.label}</p>
        <nav className={styles.progress} aria-label="Hero photographs">
          {HERO_PHOTOS.map((photo, index) => {
            const isActive = activePhoto === index;
            const isComplete = index < activePhoto;
            const isSettledActive = isActive && incomingPhoto === null;
            const canAnimateFill = motionPreferenceChecked && !prefersReducedMotion;
            return (
              <button
                className={styles.segment}
                type="button"
                key={photo.src}
                onClick={() => showPhoto(index, prefersReducedMotion)}
                aria-label={`Show photograph ${index + 1}: ${photo.label}`}
                aria-current={isActive ? "true" : undefined}
              >
                <span className={styles.track} aria-hidden="true">
                  <span
                    key={isSettledActive ? `fill-${progressEpoch}` : `idle-${index}`}
                    className={[
                      styles.fill,
                      isSettledActive && canAnimateFill ? styles.fillActive : "",
                      isComplete || (isSettledActive && motionPreferenceChecked && prefersReducedMotion) ? styles.fillFull : "",
                    ].filter(Boolean).join(" ")}
                  />
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
