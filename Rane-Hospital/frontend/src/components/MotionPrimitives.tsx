import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from "react";
import { useInView } from "../hooks/useInView";
import { useSpringValue } from "../hooks/useSpring";

/* ============================================================================
 * 1. ROLLING NUMBER (Vertical odometer digit strip with tabular-nums)
 * ========================================================================== */
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

interface RollingNumberProps {
  value: string | number;
  className?: string;
  triggerOnView?: boolean;
}

export function RollingNumber({
  value,
  className = "",
  triggerOnView = true
}: RollingNumberProps) {
  const { ref, inView } = useInView(0.2);
  const [armed, setArmed] = useState(!triggerOnView);
  const text = String(value);

  useEffect(() => {
    if (!triggerOnView || !inView) return;
    const t = window.setTimeout(() => setArmed(true), 60);
    return () => window.clearTimeout(t);
  }, [inView, triggerOnView]);

  return (
    <span
      ref={ref}
      className={`inline-flex items-baseline tabular-nums leading-none ${className}`}
      aria-label={text}
    >
      {text.split("").map((char, idx) => {
        const isDigit = char >= "0" && char <= "9";
        if (!isDigit) {
          return (
            <span key={`sym-${idx}`} className="inline-block">
              {char}
            </span>
          );
        }
        const digitVal = armed ? Number(char) : (Number(char) + 6) % 10;
        return (
          <span
            key={`dig-${idx}`}
            className="inline-block overflow-hidden h-[1.08em] relative align-baseline"
            aria-hidden="true"
          >
            <span
              className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateY(-${digitVal * 10}%)`,
                transitionDelay: `${idx * 35}ms`
              }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="h-[1.08em] flex items-center justify-center">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/* ============================================================================
 * 2. ORIGIN AWARENESS + SQUASH & STRETCH + FITTS'S LAW INTERACTIVE CONTROLS
 * ========================================================================== */
interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface OriginButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  rippleColor?: string;
  children: ReactNode;
}

export function OriginButton({
  rippleColor = "rgba(249, 250, 245, 0.38)",
  className = "",
  onPointerDown,
  children,
  ...rest
}: OriginButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
    const size = Math.max(rect.width, rect.height) * 2.1;
    const id = Date.now() + Math.random();

    setRipples((prev) => [...prev.slice(-3), { id, x, y, size }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 450);

    onPointerDown?.(e);
  };

  return (
    <button
      {...rest}
      onPointerDown={handlePointerDown}
      className={`relative overflow-hidden squash-press ${className}`}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="origin-ripple"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            backgroundColor: rippleColor
          }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2 w-full">
        {children}
      </span>
    </button>
  );
}

interface OriginAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  rippleColor?: string;
  children: ReactNode;
}

export function OriginAnchor({
  rippleColor = "rgba(249, 250, 245, 0.35)",
  className = "",
  onPointerDown,
  children,
  ...rest
}: OriginAnchorProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handlePointerDown = (e: PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
    const size = Math.max(rect.width, rect.height) * 2.1;
    const id = Date.now() + Math.random();

    setRipples((prev) => [...prev.slice(-3), { id, x, y, size }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 450);

    onPointerDown?.(e);
  };

  return (
    <a
      {...rest}
      onPointerDown={handlePointerDown}
      className={`relative overflow-hidden squash-press ${className}`}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="origin-ripple"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            backgroundColor: rippleColor
          }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2 w-full">
        {children}
      </span>
    </a>
  );
}

/**
 * Sets transform-origin dynamically to left/right edge based on pointer hover entry.
 */
export function useDirectionalOrigin() {
  const handleMouseEnter = useCallback((e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const pct = relX > rect.width / 2 ? "100%" : "0%";
    e.currentTarget.style.setProperty("--origin-x", pct);
  }, []);

  return { onMouseEnter: handleMouseEnter };
}

/* ============================================================================
 * 3. MORPHING SVG ICONS (Hamburger <-> Close X, Copy <-> Checkmark)
 * ========================================================================== */
export function MorphMenuIcon({ open, className = "w-5 h-5" }: { open: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
      <path
        strokeLinecap="round"
        className="transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center"
        style={{
          transform: open ? "translateY(5.25px) rotate(45deg)" : "translateY(0px) rotate(0deg)"
        }}
        d="M3.75 6.75h16.5"
      />
      <path
        strokeLinecap="round"
        className="transition-all duration-200 ease-out origin-center"
        style={{
          opacity: open ? 0 : 1,
          transform: open ? "scaleX(0.2)" : "scaleX(1)"
        }}
        d="M3.75 12h16.5"
      />
      <path
        strokeLinecap="round"
        className="transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center"
        style={{
          transform: open ? "translateY(-5.25px) rotate(-45deg)" : "translateY(0px) rotate(0deg)"
        }}
        d="M3.75 17.25h16.5"
      />
    </svg>
  );
}

export function MorphCopyIcon({ copied, className = "w-3.5 h-3.5" }: { copied: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
      {copied ? (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-all duration-200"
          d="M4.5 12.75l6 6 9-13.5"
        />
      ) : (
        <>
          <rect x="9" y="9" width="11.25" height="11.25" rx="1" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 15H4.5A1.5 1.5 0 013 13.5v-9A1.5 1.5 0 014.5 3h9A1.5 1.5 0 0115 4.5v.75" />
        </>
      )}
    </svg>
  );
}

/* ============================================================================
 * 4. SPRING GLIDER TABS (Interruptible Motion + Morphing Indicator Pill)
 * ========================================================================== */
export interface GliderTabOption<T extends string> {
  id: T;
  label: string;
}

interface SpringGliderTabsProps<T extends string> {
  options: readonly GliderTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: "sm" | "md";
}

export function SpringGliderTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = "sm"
}: SpringGliderTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [targetRect, setTargetRect] = useState({ left: 0, width: 0 });

  const measure = useCallback(() => {
    const container = containerRef.current;
    const activeBtn = btnRefs.current[value];
    if (!container || !activeBtn) return;
    setTargetRect({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth
    });
  }, [value]);

  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const springLeft = useSpringValue(targetRect.left, { stiffness: 320, damping: 28 });
  const springWidth = useSpringValue(targetRect.width, { stiffness: 320, damping: 28 });

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className="relative inline-flex border border-sage-border bg-paper p-0.5 select-none"
    >
      {springWidth > 0 && (
        <span
          aria-hidden="true"
          className="absolute top-0.5 bottom-0.5 bg-botanical pointer-events-none"
          style={{
            transform: `translate3d(${springLeft}px, 0, 0)`,
            width: `${springWidth}px`
          }}
        />
      )}
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            ref={(el) => {
              btnRefs.current[opt.id] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={`relative z-10 font-medium transition-colors duration-150 squash-press ${
              size === "sm" ? "px-2.5 sm:px-3 py-1.5 text-[11px]" : "px-3.5 py-2 text-xs"
            } ${active ? "text-paper" : "text-ink hover:text-botanical"}`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 5. SOLID SKELETON SCREEN PLACEHOLDERS (Zero gradients — strictly solid steps)
 * ========================================================================== */
export function SkeletonBlock({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`skeleton-solid ${className}`} />;
}

export function MapSkeletonOverlay() {
  return (
    <div
      aria-label="Loading interactive map"
      className="absolute inset-0 z-10 bg-sage-wash p-5 sm:p-6 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between gap-3">
        <SkeletonBlock className="h-4 w-44" />
        <SkeletonBlock className="h-4 w-24" />
      </div>
      <div className="my-4 flex-1 border border-sage-border bg-paper p-4 grid grid-cols-3 gap-3 items-center">
        <SkeletonBlock className="h-24 w-full" />
        <div className="space-y-2.5">
          <SkeletonBlock className="h-5 w-full" />
          <SkeletonBlock className="h-3 w-3/4 mx-auto" />
          <SkeletonBlock className="h-8 w-full" />
        </div>
        <SkeletonBlock className="h-24 w-full" />
      </div>
      <div className="flex items-center justify-between">
        <SkeletonBlock className="h-3.5 w-52" />
        <SkeletonBlock className="h-3.5 w-28" />
      </div>
    </div>
  );
}
