import { useEffect, useState } from "react";

/**
 * Principle #9 (Rubber Banding): Hyperbolic damped overscroll resistance.
 * Matches classic touch-physics tension: stiffens asymptotically beyond dimension.
 */
export function rubberBandOffset(distance: number, dimension: number, coefficient = 0.36): number {
  if (dimension <= 0 || distance === 0) return 0;
  const abs = Math.abs(distance);
  const clamped = (abs * dimension * coefficient) / (dimension + coefficient * abs);
  return distance < 0 ? -clamped : clamped;
}

/**
 * Principle #17 (Interruptible Motion) & #19 (Fling):
 * Critically/underdamped spring integration step for continuous rAF motion loops.
 */
export function stepSpring(
  position: number,
  velocity: number,
  target: number,
  dtSeconds: number,
  stiffness = 220,
  damping = 24
): { position: number; velocity: number; settled: boolean } {
  const dt = Math.min(dtSeconds, 0.032);
  const force = (target - position) * stiffness;
  const accel = force - velocity * damping;
  const nextVelocity = velocity + accel * dt;
  const nextPosition = position + nextVelocity * dt;
  const settled = Math.abs(target - nextPosition) < 0.35 && Math.abs(nextVelocity) < 0.35;
  if (settled) {
    return { position: target, velocity: 0, settled: true };
  }
  return { position: nextPosition, velocity: nextVelocity, settled: false };
}

/**
 * Principle #5 (Origin Awareness):
 * Computes local pointer origin coordinates inside a target element.
 */
export function getLocalPointerOrigin(
  el: HTMLElement,
  clientX: number,
  clientY: number
): { x: number; y: number; pctX: number; pctY: number } {
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) {
    return { x: 0, y: 0, pctX: 50, pctY: 50 };
  }
  const hasPointerCoords = clientX !== 0 || clientY !== 0;
  const x = hasPointerCoords ? Math.max(0, Math.min(rect.width, clientX - rect.left)) : rect.width / 2;
  const y = hasPointerCoords ? Math.max(0, Math.min(rect.height, clientY - rect.top)) : rect.height / 2;
  return {
    x,
    y,
    pctX: Math.round((x / rect.width) * 100),
    pctY: Math.round((y / rect.height) * 100)
  };
}

/**
 * Computes viewport origin string ("Xpx Ypx") from a triggering DOM element for origin-aware modals.
 */
export function getViewportOriginFromElement(el: HTMLElement | null): string {
  if (!el) return "50% 50%";
  const rect = el.getBoundingClientRect();
  const cx = Math.round(rect.left + rect.width / 2);
  const cy = Math.round(rect.top + rect.height / 2);
  return `${cx}px ${cy}px`;
}

/**
 * Formats integer values using Indian numbering groupings (e.g., 100000 -> "1,00,000").
 */
export function formatIndianNumber(value: number): string {
  return new Intl.NumberFormat("en-IN").format(Math.round(value));
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listener = (event: MediaQueryListEvent) => setReduced(event.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  return reduced;
}
