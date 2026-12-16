import { useEffect, useRef, useState } from "react";
import { formatIndianNumber, useReducedMotion } from "../motion/physics";

interface RollingNumberProps {
  value: number;
  suffix?: string;
  formatIndian?: boolean;
  className?: string;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Principle #1 (Rolling Number):
 * Renders an odometer-style vertical digit strip for each numeral column.
 * Generous 1.3em cell height prevents serif ascenders from peeking across slots.
 */
export function RollingNumber({
  value,
  suffix = "",
  formatIndian = true,
  className = ""
}: RollingNumberProps) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || reduced) {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  const formatted = formatIndian ? formatIndianNumber(value) : String(Math.round(value));
  const chars = formatted.split("");

  return (
    <span
      ref={rootRef}
      className={`inline-flex items-center tabular-nums leading-none ${className}`}
      aria-label={`${formatted}${suffix}`}
    >
      <span className="inline-flex items-center" aria-hidden="true">
        {chars.map((ch, idx) => {
          const digit = Number(ch);
          if (Number.isNaN(digit)) {
            return (
              <span key={`sep-${idx}-${ch}`} className="inline-block px-[0.02em]">
                {ch}
              </span>
            );
          }
          const targetDigit = hasEntered ? digit : 0;
          const delayMs = idx * 35;

          return (
            <span
              key={`col-${chars.length - idx}`}
              className="relative inline-block overflow-hidden"
              style={{ height: "1.3em", width: "0.56em" }}
            >
              <span
                className="flex flex-col items-center"
                style={{
                  transform: `translate3d(0, -${targetDigit * 10}%, 0)`,
                  transition: reduced
                    ? "none"
                    : `transform 620ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
                  willChange: "transform"
                }}
              >
                {DIGITS.map((d) => (
                  <span
                    key={d}
                    className="flex items-center justify-center w-full"
                    style={{ height: "1.3em", lineHeight: "1.3em" }}
                  >
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
      {suffix ? <span className="ml-[0.06em]">{suffix}</span> : null}
    </span>
  );
}
