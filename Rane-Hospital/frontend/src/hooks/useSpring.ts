import { useEffect, useRef, useState } from "react";

export interface SpringConfig {
  stiffness?: number;
  damping?: number;
  mass?: number;
  precision?: number;
}

/**
 * Real damped harmonic spring hook supporting mid-flight interruption and velocity preservation.
 */
export function useSpringValue(target: number, config: SpringConfig = {}): number {
  const { stiffness = 260, damping = 26, mass = 1, precision = 0.25 } = config;
  const [value, setValue] = useState(target);
  const stateRef = useRef({ current: target, velocity: 0, target });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    stateRef.current.target = target;

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stateRef.current.current = target;
      stateRef.current.velocity = 0;
      setValue(target);
      return;
    }

    if (rafRef.current !== null) {
      // Mid-flight redirect: preserve current position and velocity (Interruptible motion)
      return;
    }

    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const s = stateRef.current;
      const displacement = s.current - s.target;
      const springForce = -stiffness * displacement;
      const dampingForce = -damping * s.velocity;
      const accel = (springForce + dampingForce) / mass;

      s.velocity += accel * dt;
      s.current += s.velocity * dt;

      if (Math.abs(s.current - s.target) <= precision && Math.abs(s.velocity) <= precision * 4) {
        s.current = s.target;
        s.velocity = 0;
        setValue(s.target);
        rafRef.current = null;
        return;
      }

      setValue(s.current);
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [target, stiffness, damping, mass, precision]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return value;
}

/**
 * Interruptible smooth scroll animation that yields immediately on user wheel, touch, or pointer input.
 */
export function interruptibleScrollTo(targetY: number, onFinish?: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: targetY, behavior: "auto" });
    onFinish?.();
    return () => {};
  }

  let currentY = window.scrollY;
  let velocity = 0;
  let rafId = 0;
  let cancelled = false;
  let lastTime = performance.now();

  const cancel = () => {
    if (cancelled) return;
    cancelled = true;
    cancelAnimationFrame(rafId);
    cleanupListeners();
  };

  const cleanupListeners = () => {
    window.removeEventListener("wheel", cancel);
    window.removeEventListener("touchstart", cancel);
    window.removeEventListener("pointerdown", cancel);
    window.removeEventListener("keydown", cancel);
  };

  window.addEventListener("wheel", cancel, { passive: true });
  window.addEventListener("touchstart", cancel, { passive: true });
  window.addEventListener("pointerdown", cancel, { passive: true });
  window.addEventListener("keydown", cancel, { passive: true });

  const tick = (now: number) => {
    if (cancelled) return;
    const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
    lastTime = now;

    const displacement = currentY - targetY;
    const accel = -140 * displacement - 23 * velocity;
    velocity += accel * dt;
    currentY += velocity * dt;

    window.scrollTo({ top: Math.round(currentY), behavior: "instant" as ScrollBehavior });

    if (Math.abs(currentY - targetY) < 1.5 && Math.abs(velocity) < 6) {
      window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
      cleanupListeners();
      onFinish?.();
      return;
    }

    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);
  return cancel;
}
