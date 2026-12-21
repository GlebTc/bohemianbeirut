"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./HeroVisual.module.css";
import { CAROUSEL_INTERVAL_MS, CAROUSEL_REVEAL_MS } from "./carousel-config";

const HERO_PHOTOS = [
  { src: "/images/hero/scene-1.jpg", alt: "A table filled with Lebanese dishes, ready to share", label: "A table to share" },
  { src: "/images/hero/scene-2.jpg", alt: "Tasseled pendant lights in the Bohemian Beirut dining room", label: "The dining room" },
  { src: "/images/hero/scene-3.jpg", alt: "A guest cutting into a plate of Lebanese food", label: "Around the table" },
  { src: "/images/hero/scene-4.jpg", alt: "Two red cocktails with lime on a wooden table", label: "A taste of Beirut" },
  { src: "/images/hero/scene-5.jpg", alt: "A platter of grilled meat, salad, and shared plates", label: "Made to share" },
] as const;

const PHOTO_SIZES = "(max-width: 759px) calc(100vw - 32px), 48vw";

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
  const slotRefs = useRef<[HTMLImageElement | null, HTMLImageElement | null]>([null, null]);
  const currentPhotoRef = useRef(0);
  const frontSlotRef = useRef(0);
  const incomingPhotoRef = useRef<number | null>(null);
  const queuedPhotoRef = useRef<number | null>(null);
  const transitionIdRef = useRef(0);
  const revealTimerRef = useRef<number | null>(null);
  const rotationTimerRef = useRef<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [motionPreferenceChecked, setMotionPreferenceChecked] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [frontSlot, setFrontSlot] = useState(0);
  const [slotPhotos, setSlotPhotos] = useState<[number, number]>([0, 1]);
  const [incomingPhoto, setIncomingPhoto] = useState<number | null>(null);
  const [isRevealing, setIsRevealing] = useState(false);

  const clearRevealTimer = () => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  };

  const finishReveal = useCallback((nextPhoto: number, backSlot: number, transitionId: number) => {
    if (transitionIdRef.current !== transitionId) return;
    clearRevealTimer();
    currentPhotoRef.current = nextPhoto;
    frontSlotRef.current = backSlot;
    incomingPhotoRef.current = null;
    setCurrentPhoto(nextPhoto);
    setFrontSlot(backSlot);
    setIncomingPhoto(null);
    setIsRevealing(false);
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
      setSlotPhotos((currentSlots) => {
        const nextSlots: [number, number] = [...currentSlots];
        nextSlots[frontSlotRef.current] = normalizedPhoto;
        return nextSlots;
      });
      setCurrentPhoto(normalizedPhoto);
      setIncomingPhoto(null);
      setIsRevealing(false);
      return;
    }

    if (incomingPhotoRef.current !== null) {
      queuedPhotoRef.current = normalizedPhoto;
      return;
    }

    const backSlot = frontSlotRef.current === 0 ? 1 : 0;
    incomingPhotoRef.current = normalizedPhoto;
    setSlotPhotos((currentSlots) => {
      const nextSlots: [number, number] = [...currentSlots];
      nextSlots[backSlot] = normalizedPhoto;
      return nextSlots;
    });
    setIncomingPhoto(normalizedPhoto);
    setIsRevealing(false);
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
    const backSlot = frontSlotRef.current === 0 ? 1 : 0;
    const incomingImage = slotRefs.current[backSlot];
    let cancelled = false;

    const startReveal = async () => {
      if (!incomingImage) return;
      try {
        await waitForDecodedImage(incomingImage);
      } catch {
        if (!cancelled && transitionIdRef.current === transitionId) {
          incomingPhotoRef.current = null;
          setIncomingPhoto(null);
          setIsRevealing(false);
        }
        return;
      }

      if (cancelled || transitionIdRef.current !== transitionId) return;

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (cancelled || transitionIdRef.current !== transitionId) return;
          setIsRevealing(true);
          revealTimerRef.current = window.setTimeout(() => {
            finishReveal(incomingPhoto, backSlot, transitionId);
          }, CAROUSEL_REVEAL_MS + 80);
        });
      });
    };

    void startReveal();
    return () => {
      cancelled = true;
    };
  }, [finishReveal, incomingPhoto, slotPhotos]);

  useEffect(() => {
    if (incomingPhoto !== null || queuedPhotoRef.current === null) return;
    const queuedPhoto = queuedPhotoRef.current;
    queuedPhotoRef.current = null;
    if (queuedPhoto !== currentPhotoRef.current) showPhoto(queuedPhoto);
  }, [currentPhoto, incomingPhoto, showPhoto]);

  useEffect(() => {
    if (!motionPreferenceChecked || prefersReducedMotion || incomingPhoto !== null) return;
    rotationTimerRef.current = window.setTimeout(() => {
      showPhoto(currentPhotoRef.current + 1);
    }, CAROUSEL_INTERVAL_MS);
    return () => {
      if (rotationTimerRef.current !== null) window.clearTimeout(rotationTimerRef.current);
    };
  }, [currentPhoto, incomingPhoto, motionPreferenceChecked, prefersReducedMotion, showPhoto]);

  useEffect(() => () => {
    clearRevealTimer();
    if (rotationTimerRef.current !== null) window.clearTimeout(rotationTimerRef.current);
  }, []);

  const backSlot = frontSlot === 0 ? 1 : 0;

  return (
    <div className={styles.visual}>
      {slotPhotos.map((photoIndex, slotIndex) => {
        const photo = HERO_PHOTOS[photoIndex];
        const isCurrent = slotIndex === frontSlot;
        const isIncoming = incomingPhoto !== null && slotIndex === backSlot;
        return (
          <Image
            key={slotIndex}
            ref={(node) => {
              slotRefs.current[slotIndex] = node;
            }}
            className={[
              styles.photo,
              isCurrent ? styles.current : "",
              isIncoming ? styles.incoming : "",
              isIncoming && isRevealing ? styles.revealing : "",
              !isCurrent && !isIncoming ? styles.idle : "",
            ].filter(Boolean).join(" ")}
            src={photo.src}
            alt={isCurrent ? photo.alt : ""}
            fill
            priority={slotIndex === 0}
            sizes={PHOTO_SIZES}
            draggable={false}
            aria-hidden={!isCurrent}
            onTransitionEnd={(event) => {
              if (!isIncoming || event.propertyName !== "clip-path") return;
              finishReveal(photoIndex, slotIndex, transitionIdRef.current);
            }}
          />
        );
      })}
      <nav className={styles.sceneNavigation} aria-label="Hero photographs">
        <button
          className={styles.sceneArrow}
          type="button"
          onClick={() => showPhoto(currentPhoto - 1, prefersReducedMotion)}
          aria-label={`Show previous photograph: ${HERO_PHOTOS[(currentPhoto - 1 + HERO_PHOTOS.length) % HERO_PHOTOS.length].label}`}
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
          className={styles.sceneArrow}
          type="button"
          onClick={() => showPhoto(currentPhoto + 1, prefersReducedMotion)}
          aria-label={`Show next photograph: ${HERO_PHOTOS[(currentPhoto + 1) % HERO_PHOTOS.length].label}`}
        >
          <span aria-hidden="true">›</span>
        </button>
      </nav>
    </div>
  );
}
