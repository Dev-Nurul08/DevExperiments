import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../motion/physics";

interface StaggerItemProps {
  index: number;
  stepMs?: number;
  children: ReactNode;
  className?: string;
}

/**
 * Principle #2 (Staggering):
 * Progressively reveals sibling grid cards/items with disciplined 55ms staggered intervals
 * upon entering the viewport.
 */
export function StaggerItem({ index, stepMs = 55, children, className = "" }: StaggerItemProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  const delay = Math.min(index * stepMs, 380);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0)" : "translate3d(0, 14px, 0)",
        transition: reduced
          ? "none"
          : `opacity 360ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`
      }}
    >
      {children}
    </div>
  );
}
