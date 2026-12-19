import { useEffect, useRef, useState } from "react";

/**
 * Interruptible harmonic spring state hook backed by requestAnimationFrame.
 */
export function useSpringValue(target: number, stiffness = 260, damping = 26) {
  const [value, setValue] = useState(target);
  const stateRef = useRef({ pos: target, vel: 0, target });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stateRef.current.pos = target;
      stateRef.current.vel = 0;
      setValue(target);
      return undefined;
    }

    stateRef.current.target = target;
    let lastTime = performance.now();

    function step(now: number) {
      const dt = Math.min(0.032, (now - lastTime) / 1000);
      lastTime = now;
      const s = stateRef.current;
      const force = -stiffness * (s.pos - s.target) - damping * s.vel;
      s.vel += force * dt;
      s.pos += s.vel * dt;

      if (Math.abs(s.pos - s.target) < 0.08 && Math.abs(s.vel) < 0.08) {
        s.pos = s.target;
        s.vel = 0;
        setValue(s.target);
        rafRef.current = null;
        return;
      }

      setValue(s.pos);
      rafRef.current = requestAnimationFrame(step);
    }

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(step);
    }

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [target, stiffness, damping]);

  return value;
}

/**
 * Interruptible smooth scroll-to helper that yields immediately if the user wheels/touches.
 */
export function interruptibleScrollTo(targetY: number, durationMs = 520) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, targetY);
    return;
  }

  const startY = window.scrollY;
  const delta = targetY - startY;
  const startTime = performance.now();
  let cancelled = false;
  let rafId = 0;

  const cancel = () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
  };

  window.addEventListener("wheel", cancel, { passive: true, once: true });
  window.addEventListener("touchstart", cancel, { passive: true, once: true });

  function tick(now: number) {
    if (cancelled) return;
    const t = Math.min(1, (now - startTime) / durationMs);
    const eased = 1 - Math.pow(1 - t, 3);
    window.scrollTo(0, startY + delta * eased);
    if (t < 1) {
      rafId = requestAnimationFrame(tick);
    } else {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    }
  }

  rafId = requestAnimationFrame(tick);
}
