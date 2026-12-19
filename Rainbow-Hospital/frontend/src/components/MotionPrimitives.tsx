import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from "react";
import { useInView } from "../hooks/useInView";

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
  const { ref, inView } = useInView(0.1);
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
      className={`inline-flex items-center tabular-nums leading-none ${className}`}
      aria-label={text}
    >
      {text.split("").map((char, idx) => {
        const isDigit = char >= "0" && char <= "9";
        if (!isDigit) {
          return (
            <span key={`sym-${idx}`} className="inline-flex items-center h-[1.25em]">
              {char}
            </span>
          );
        }
        const digitVal = armed ? Number(char) : (Number(char) + 5) % 10;
        return (
          <span
            key={`dig-${idx}`}
            className="inline-block overflow-hidden h-[1.25em] relative"
            aria-hidden="true"
          >
            <span
              className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateY(-${digitVal * 10}%)`,
                transitionDelay: `${idx * 32}ms`
              }}
            >
              {DIGITS.map((d) => (
                <span key={d} className="h-[1.25em] flex items-center justify-center">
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
  rippleColor = "rgba(252, 249, 245, 0.35)",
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
          className="origin-ripple-dot"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            backgroundColor: rippleColor
          }}
          aria-hidden="true"
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </button>
  );
}

interface OriginAnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  rippleColor?: string;
  children: ReactNode;
}

export function OriginAnchor({
  rippleColor = "rgba(252, 249, 245, 0.35)",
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
          className="origin-ripple-dot"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            backgroundColor: rippleColor
          }}
          aria-hidden="true"
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </a>
  );
}

interface SpringTabItem {
  id: string;
  label: string;
}

interface SpringGliderTabsProps {
  items: readonly SpringTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  className?: string;
}

export function SpringGliderTabs({
  items,
  activeId,
  onChange,
  ariaLabel,
  className = ""
}: SpringGliderTabsProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const activeBtn = tabRefs.current[activeId];
    if (!activeBtn) return;
    setPill({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth
    });
  }, [activeId, items]);

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex border border-crest-border bg-paper p-0.5 ${className}`}
    >
      {pill.width > 0 && (
        <span
          aria-hidden="true"
          className="absolute top-0.5 bottom-0.5 bg-plum transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            ref={(el) => {
              tabRefs.current[item.id] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={`relative z-10 px-3 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
              active ? "text-paper" : "text-ink hover:text-plum"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * 5-segment solid architectural rainbow hairline (zero CSS gradients).
 */
export function RainbowHairline({ heightClass = "h-[3px]" }: { heightClass?: string }) {
  return (
    <div className={`w-full grid grid-cols-5 ${heightClass}`} aria-hidden="true">
      <span className="bg-coral block h-full" />
      <span className="bg-amber-crest block h-full" />
      <span className="bg-teal-care block h-full" />
      <span className="bg-cobalt-arc block h-full" />
      <span className="bg-plum block h-full" />
    </div>
  );
}

/**
 * Solid-color skeleton shimmer block (zero CSS gradients).
 */
export function SkeletonBlock({ className = "h-4 w-full" }: { className?: string }) {
  return <div className={`bg-crest-border/60 skeleton-solid ${className}`} aria-hidden="true" />;
}
