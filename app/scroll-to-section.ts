let activeFrame: number | null = null;
let removeInterruptListeners: (() => void) | null = null;
let restoreScrollBehavior: (() => void) | null = null;
let activeCallbacks: { onComplete?: () => void; onInterrupt?: () => void } | null = null;

function clearActiveScroll() {
  if (activeFrame !== null) window.cancelAnimationFrame(activeFrame);
  activeFrame = null;
  removeInterruptListeners?.();
  removeInterruptListeners = null;
  restoreScrollBehavior?.();
  restoreScrollBehavior = null;
}

function cancelActiveScroll() {
  const callbacks = activeCallbacks;
  activeCallbacks = null;
  clearActiveScroll();
  callbacks?.onInterrupt?.();
}

function easeInOutCosine(progress: number) {
  return 0.5 - 0.5 * Math.cos(Math.PI * progress);
}

function scrollDuration(distance: number) {
  return Math.min(1200, Math.max(380, 240 + Math.abs(distance) * 0.22));
}

export function scrollToSection(target: HTMLElement, callbacks?: { onComplete?: () => void; onInterrupt?: () => void }) {
  // Replacing one programmatic jump with another should not expose an
  // intermediate active section to the caller. Manual input still interrupts
  // through cancelActiveScroll and invokes the prior onInterrupt callback.
  activeCallbacks = null;
  clearActiveScroll();
  activeCallbacks = callbacks ?? null;

  const complete = () => {
    const current = activeCallbacks;
    activeCallbacks = null;
    clearActiveScroll();
    current?.onComplete?.();
  };

  const topMargin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const destination = Math.max(0, window.scrollY + target.getBoundingClientRect().top - topMargin);
  const start = window.scrollY;
  const distance = destination - start;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || Math.abs(distance) < 1) {
    window.scrollTo({ top: destination, behavior: "instant" });
    complete();
    return;
  }

  const root = document.documentElement;
  const previousScrollBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  restoreScrollBehavior = () => {
    root.style.scrollBehavior = previousScrollBehavior;
  };

  const duration = scrollDuration(distance);
  let startTime: number | null = null;

  const interrupt = () => cancelActiveScroll();
  const interruptWithKeyboard = (event: KeyboardEvent) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) interrupt();
  };
  window.addEventListener("wheel", interrupt, { passive: true });
  window.addEventListener("touchstart", interrupt, { passive: true });
  window.addEventListener("pointerdown", interrupt, { passive: true });
  window.addEventListener("keydown", interruptWithKeyboard);
  removeInterruptListeners = () => {
    window.removeEventListener("wheel", interrupt);
    window.removeEventListener("touchstart", interrupt);
    window.removeEventListener("pointerdown", interrupt);
    window.removeEventListener("keydown", interruptWithKeyboard);
  };

  const animate = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const nextTop = progress < 1 ? start + distance * easeInOutCosine(progress) : destination;

    window.scrollTo({ top: nextTop, behavior: "instant" });
    if (progress < 1) activeFrame = window.requestAnimationFrame(animate);
    else complete();
  };

  activeFrame = window.requestAnimationFrame(animate);
}
