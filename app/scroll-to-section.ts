let activeFrame: number | null = null;
let removeInterruptListeners: (() => void) | null = null;

function cancelActiveScroll() {
  if (activeFrame !== null) window.cancelAnimationFrame(activeFrame);
  activeFrame = null;
  removeInterruptListeners?.();
  removeInterruptListeners = null;
}

export function scrollToSection(target: HTMLElement) {
  cancelActiveScroll();

  const topMargin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const destination = Math.max(0, window.scrollY + target.getBoundingClientRect().top - topMargin);
  const start = window.scrollY;
  const distance = destination - start;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || Math.abs(distance) < 1) {
    window.scrollTo({ top: destination, behavior: "instant" });
    return;
  }

  const duration = Math.min(1250, Math.max(360, Math.abs(distance) * 0.48));
  let startTime: number | null = null;

  const interrupt = () => cancelActiveScroll();
  const interruptWithKeyboard = (event: KeyboardEvent) => {
    if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) interrupt();
  };
  window.addEventListener("wheel", interrupt, { passive: true });
  window.addEventListener("touchstart", interrupt, { passive: true });
  window.addEventListener("keydown", interruptWithKeyboard);
  removeInterruptListeners = () => {
    window.removeEventListener("wheel", interrupt);
    window.removeEventListener("touchstart", interrupt);
    window.removeEventListener("keydown", interruptWithKeyboard);
  };

  const animate = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const eased = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    window.scrollTo({ top: start + distance * eased, behavior: "instant" });
    if (progress < 1) activeFrame = window.requestAnimationFrame(animate);
    else cancelActiveScroll();
  };

  activeFrame = window.requestAnimationFrame(animate);
}
