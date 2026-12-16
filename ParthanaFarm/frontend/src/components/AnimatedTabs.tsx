import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "../motion/physics";

export interface TabOption<T extends string = string> {
  id: T;
  label: string;
}

interface AnimatedTabsProps<T extends string = string> {
  tabs: TabOption<T>[];
  activeId: T;
  onChange: (id: T) => void;
  ariaLabel: string;
  variant?: "solid" | "underline";
  className?: string;
}

/**
 * Principles #4 (Shared Element Transition), #11 (Doherty Threshold < 120ms), #17 (Interruptible Motion):
 * Measures the active tab pill/underline and smoothly transitions the shared indicator rect
 * directly to any clicked tab, retargeting mid-flight without queuing.
 */
export function AnimatedTabs<T extends string = string>({
  tabs,
  activeId,
  onChange,
  ariaLabel,
  variant = "solid",
  className = ""
}: AnimatedTabsProps<T>) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; top: number; height: number } | null>(
    null
  );

  const syncIndicator = useCallback(() => {
    const container = containerRef.current;
    const activeBtn = buttonRefs.current[activeId];
    if (!container || !activeBtn) return;

    setIndicator({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight
    });
  }, [activeId]);

  useLayoutEffect(() => {
    syncIndicator();
  }, [syncIndicator, tabs]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver(() => syncIndicator());
    ro.observe(container);
    window.addEventListener("resize", syncIndicator);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncIndicator);
    };
  }, [syncIndicator]);

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex flex-wrap items-center gap-1 p-1 border border-hairline bg-card-ivory ${className}`}
    >
      {indicator ? (
        <span
          aria-hidden="true"
          className={
            variant === "solid"
              ? "absolute bg-canopy pointer-events-none"
              : "absolute bottom-0 h-[3px] bg-crimson pointer-events-none"
          }
          style={{
            left: `${indicator.left}px`,
            width: `${indicator.width}px`,
            ...(variant === "solid"
              ? { top: `${indicator.top}px`, height: `${indicator.height}px` }
              : {}),
            transition: reduced
              ? "none"
              : "left 220ms cubic-bezier(0.22, 1, 0.36, 1), width 220ms cubic-bezier(0.22, 1, 0.36, 1), top 220ms cubic-bezier(0.22, 1, 0.36, 1)"
          }}
        />
      ) : null}

      {tabs.map((tab) => {
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              buttonRefs.current[tab.id] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative z-10 min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 ${
              isActive
                ? variant === "solid"
                  ? "text-white"
                  : "text-midnight font-semibold"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
