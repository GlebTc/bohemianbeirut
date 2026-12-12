"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./HeroVisual.module.css";
import { CAROUSEL_INTERVAL_MS } from "./carousel-config";

const SCENES = [
  { time: 0, label: "A table to share" },
  { time: 3.8, label: "The dining room" },
  { time: 6, label: "Around the table" },
  { time: 10, label: "A taste of Beirut" },
  { time: 14, label: "Made to share" },
];

export default function HeroVisual() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const activeSceneRef = useRef(0);
  const pendingSceneRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const [motionPreferenceChecked, setMotionPreferenceChecked] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [explicitPlay, setExplicitPlay] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const shouldLoadVideo = explicitPlay || (motionPreferenceChecked && !prefersReducedMotion);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(preference.matches);
    updatePreference();
    setMotionPreferenceChecked(true);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!shouldLoadVideo || !video) {
      setHasStarted(false);
      return;
    }
    video.pause();
    return () => video.pause();
  }, [shouldLoadVideo]);

  const navigateToScene = useCallback((index: number) => {
    const scene = SCENES[index];
    const video = videoRef.current;
    activeSceneRef.current = index;
    pendingSceneRef.current = index;
    setActiveScene(index);
    setExplicitPlay(true);
    setIsFading(true);

    window.clearTimeout(transitionTimerRef.current ?? undefined);
    window.clearTimeout(revealTimerRef.current ?? undefined);

    if (video && video.readyState >= 1) {
      video.pause();
      transitionTimerRef.current = window.setTimeout(() => {
        video.currentTime = scene.time;
        pendingSceneRef.current = null;
        revealTimerRef.current = window.setTimeout(() => setIsFading(false), 260);
      }, 180);
    } else {
      transitionTimerRef.current = window.setTimeout(() => setIsFading(false), 420);
    }
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo) return;
    const rotationTimer = window.setTimeout(() => {
      navigateToScene((activeSceneRef.current + 1) % SCENES.length);
    }, CAROUSEL_INTERVAL_MS);
    return () => window.clearTimeout(rotationTimer);
  }, [activeScene, navigateToScene, shouldLoadVideo]);

  useEffect(() => () => {
    window.clearTimeout(transitionTimerRef.current ?? undefined);
    window.clearTimeout(revealTimerRef.current ?? undefined);
  }, []);

  return (
    <div className={styles.visual}>
      <Image
        className={styles.poster}
        src="/images/hero.jpg"
        alt="A table filled with Lebanese dishes, ready to share"
        fill
        priority
        sizes="(max-width: 759px) calc(100vw - 40px), 48vw"
      />
      {shouldLoadVideo && (
        <video
          ref={videoRef}
          className={`${styles.video} ${hasStarted ? styles.videoVisible : ""}`}
          src="/media/hero.mp4"
          poster="/images/hero.jpg"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onLoadedMetadata={(event) => {
            event.currentTarget.pause();
            const pendingScene = pendingSceneRef.current;
            if (pendingScene !== null) {
              event.currentTarget.currentTime = SCENES[pendingScene].time;
              pendingSceneRef.current = null;
            }
          }}
          onLoadedData={() => setHasStarted(true)}
          onSeeked={() => setIsFading(false)}
          onError={() => {
            setHasStarted(false);
            setIsFading(false);
          }}
        />
      )}
      <div className={`${styles.fadeCover} ${isFading ? styles.fadeCoverVisible : ""}`} aria-hidden="true" />
      <nav className={styles.sceneNavigation} aria-label="Hero scenes">
        <button
          className={styles.sceneArrow}
          type="button"
          onClick={() => navigateToScene((activeScene - 1 + SCENES.length) % SCENES.length)}
          aria-label={`Show previous scene: ${SCENES[(activeScene - 1 + SCENES.length) % SCENES.length].label}`}
        >
          <span aria-hidden="true">‹</span>
        </button>
        {SCENES.map((scene, index) => (
          <button
            className={styles.sceneDot}
            type="button"
            key={scene.label}
            onClick={() => navigateToScene(index)}
            aria-label={`Show scene ${index + 1}: ${scene.label}`}
            aria-current={activeScene === index ? "true" : undefined}
          >
            <span className={`${styles.dot} ${activeScene === index ? styles.activeDot : ""}`} aria-hidden="true" />
          </button>
        ))}
        <button
          className={styles.sceneArrow}
          type="button"
          onClick={() => navigateToScene((activeScene + 1) % SCENES.length)}
          aria-label={`Show next scene: ${SCENES[(activeScene + 1) % SCENES.length].label}`}
        >
          <span aria-hidden="true">›</span>
        </button>
      </nav>
    </div>
  );
}
