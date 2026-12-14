"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./HeroVisual.module.css";
import { CAROUSEL_FADE_MS, CAROUSEL_INTERVAL_MS } from "./carousel-config";

const SCENE_TIMES = [0, 3.8, 6, 10, 14];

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
    const sceneTime = SCENE_TIMES[index];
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
        video.currentTime = sceneTime;
        pendingSceneRef.current = null;
        revealTimerRef.current = window.setTimeout(() => setIsFading(false), CAROUSEL_FADE_MS);
      }, CAROUSEL_FADE_MS);
    } else {
      transitionTimerRef.current = window.setTimeout(() => setIsFading(false), 420);
    }
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo) return;
    const rotationTimer = window.setTimeout(() => {
      navigateToScene((activeSceneRef.current + 1) % SCENE_TIMES.length);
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
              event.currentTarget.currentTime = SCENE_TIMES[pendingScene];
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
    </div>
  );
}
