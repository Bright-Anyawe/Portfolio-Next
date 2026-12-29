/** Small helpers the effects share, so none of them needs an animation library. */

export const wantsStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let watcher: IntersectionObserver | undefined;
const callbacks = new WeakMap<Element, () => void>();

/** Calls back once, when the element first enters the screen. Every caller shares one observer. */
export function onceSeen(el: Element, callback: () => void) {
  watcher ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      callbacks.get(entry.target)?.();
      callbacks.delete(entry.target);
      watcher!.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -8% 0px" });
  callbacks.set(el, callback);
  watcher.observe(el);
  return () => {
    callbacks.delete(el);
    watcher!.unobserve(el);
  };
}

/** Runs `frame` on each animation frame, but only while the element is on screen and the tab is open. */
export function loopWhileVisible(el: Element, frame: (seconds: number, now: number) => void) {
  let id = 0, last = 0, visible = false;
  const tick = (now: number) => {
    id = requestAnimationFrame(tick);
    frame(Math.min(0.05, (now - last) / 1000), now);
    last = now;
  };
  const update = () => {
    const run = visible && !document.hidden;
    if (run && !id) {
      last = performance.now();
      id = requestAnimationFrame(tick);
    } else if (!run && id) {
      cancelAnimationFrame(id);
      id = 0;
    }
  };
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
  seen.observe(el);
  document.addEventListener("visibilitychange", update);
  return () => {
    seen.disconnect();
    document.removeEventListener("visibilitychange", update);
    cancelAnimationFrame(id);
  };
}

/** Reports the element's box at most once a frame, while it is near the screen and the page scrolls. */
export function onScrollNear(el: Element, report: (box: DOMRect, viewport: number) => void) {
  let id = 0;
  const run = () => { id = 0; report(el.getBoundingClientRect(), window.innerHeight); };
  const ask = () => { id ||= requestAnimationFrame(run); };
  const seen = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      window.addEventListener("scroll", ask, { passive: true });
      window.addEventListener("resize", ask);
    } else {
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    }
    ask();
  }, { rootMargin: "20% 0px" });
  seen.observe(el);
  return () => {
    seen.disconnect();
    window.removeEventListener("scroll", ask);
    window.removeEventListener("resize", ask);
    cancelAnimationFrame(id);
  };
}
