import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PointerEvent, ReactNode } from "react";
import { useCallback, useRef, useState } from "react";
import { getLocalPointerOrigin, useReducedMotion } from "../motion/physics";

interface RippleState {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface CommonProps {
  children: ReactNode;
  rippleColorClass?: string;
  className?: string;
}

function useTactileEffects() {
  const reduced = useReducedMotion();
  const [ripples, setRipples] = useState<RippleState[]>([]);
  const [releasing, setReleasing] = useState(false);
  const nextId = useRef(1);
  const releaseTimer = useRef<number | null>(null);

  const handlePointerDown = useCallback(
    (el: HTMLElement, clientX: number, clientY: number) => {
      if (reduced) return;
      const origin = getLocalPointerOrigin(el, clientX, clientY);
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 0.9;
      const id = nextId.current++;
      setRipples((prev) => [...prev.slice(-2), { id, x: origin.x, y: origin.y, size }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 500);
    },
    [reduced]
  );

  const handleRelease = useCallback(() => {
    if (reduced) return;
    if (releaseTimer.current) window.clearTimeout(releaseTimer.current);
    setReleasing(false);
    window.requestAnimationFrame(() => {
      setReleasing(true);
      releaseTimer.current = window.setTimeout(() => setReleasing(false), 320);
    });
  }, [reduced]);

  return { ripples, releasing, handlePointerDown, handleRelease };
}

/**
 * Principles #5 (Origin Awareness), #8 (Squash & Stretch), #14 (Fitts's Law), #17 (Interruptible Motion):
 * Tactile button with minimum 48px target height, origin-locked solid ripple, and elastic release.
 */
export function TactileButton({
  children,
  rippleColorClass = "bg-white",
  className = "",
  onPointerDown,
  onPointerUp,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const { ripples, releasing, handlePointerDown, handleRelease } = useTactileEffects();

  const onDown = (e: PointerEvent<HTMLButtonElement>) => {
    handlePointerDown(e.currentTarget, e.clientX, e.clientY);
    onPointerDown?.(e);
  };

  const onUp = (e: PointerEvent<HTMLButtonElement>) => {
    handleRelease();
    onPointerUp?.(e);
  };

  return (
    <button
      {...rest}
      onPointerDown={onDown}
      onPointerUp={onUp}
      className={`tactile-btn min-h-[48px] ${releasing ? "is-releasing" : ""} ${className}`}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className={`origin-ripple-dot ${rippleColorClass}`}
          style={{ left: `${r.x}px`, top: `${r.y}px`, width: `${r.size}px`, height: `${r.size}px` }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </button>
  );
}

/**
 * Anchor variant of TactileButton preserving native navigation semantics and Fitts's law sizing.
 */
export function TactileLink({
  children,
  rippleColorClass = "bg-white",
  className = "",
  onPointerDown,
  onPointerUp,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { ripples, releasing, handlePointerDown, handleRelease } = useTactileEffects();

  const onDown = (e: PointerEvent<HTMLAnchorElement>) => {
    handlePointerDown(e.currentTarget, e.clientX, e.clientY);
    onPointerDown?.(e);
  };

  const onUp = (e: PointerEvent<HTMLAnchorElement>) => {
    handleRelease();
    onPointerUp?.(e);
  };

  return (
    <a
      {...rest}
      onPointerDown={onDown}
      onPointerUp={onUp}
      className={`tactile-btn min-h-[48px] ${releasing ? "is-releasing" : ""} ${className}`}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className={`origin-ripple-dot ${rippleColorClass}`}
          style={{ left: `${r.x}px`, top: `${r.y}px`, width: `${r.size}px`, height: `${r.size}px` }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </a>
  );
}
