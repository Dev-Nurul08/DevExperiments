import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState
} from "react";
import { Link } from "react-router-dom";
import type { SpecialityItem } from "../types/hospital";
import { ArrowRightIcon } from "./Icons";
import { OriginButton, RollingNumber } from "./MotionPrimitives";
import { useInView } from "../hooks/useInView";

interface SpecialitySnapRailProps {
  specialities: SpecialityItem[];
}

export function SpecialitySnapRail({ specialities }: SpecialitySnapRailProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [rubberX, setRubberX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const { ref: sectionRef, inView } = useInView(0.1);

  const physicsRef = useRef({
    dragging: false,
    startX: 0,
    startScrollLeft: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    overscrollX: 0,
    flingRaf: 0 as number,
    rubberRaf: 0 as number
  });

  const stopAllMotion = useCallback(() => {
    const p = physicsRef.current;
    if (p.flingRaf) {
      cancelAnimationFrame(p.flingRaf);
      p.flingRaf = 0;
    }
    if (p.rubberRaf) {
      cancelAnimationFrame(p.rubberRaf);
      p.rubberRaf = 0;
    }
  }, []);

  const springRubberBack = useCallback(() => {
    const p = physicsRef.current;
    if (Math.abs(p.overscrollX) < 0.4) {
      p.overscrollX = 0;
      setRubberX(0);
      return;
    }

    let velocity = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;
      const accel = -260 * p.overscrollX - 24 * velocity;
      velocity += accel * dt;
      p.overscrollX += velocity * dt;

      if (Math.abs(p.overscrollX) < 0.4 && Math.abs(velocity) < 5) {
        p.overscrollX = 0;
        setRubberX(0);
        p.rubberRaf = 0;
        return;
      }

      setRubberX(p.overscrollX);
      p.rubberRaf = requestAnimationFrame(step);
    };

    p.rubberRaf = requestAnimationFrame(step);
  }, []);

  const updateActiveCardFromScroll = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const firstCard = rail.querySelector<HTMLElement>("[data-snap-card]");
    const step = firstCard ? firstCard.offsetWidth + 20 : 320;
    const idx = Math.max(0, Math.min(specialities.length - 1, Math.round(rail.scrollLeft / step)));
    setActiveIndex(idx);
  }, [specialities.length]);

  const snapToCard = useCallback(
    (idx: number) => {
      const rail = railRef.current;
      if (!rail) return;
      stopAllMotion();
      const clamped = Math.max(0, Math.min(specialities.length - 1, idx));
      const cardEls = rail.querySelectorAll<HTMLElement>("[data-snap-card]");
      const targetEl = cardEls[clamped];
      if (!targetEl) return;
      rail.scrollTo({
        left: targetEl.offsetLeft - rail.offsetLeft,
        behavior: "smooth"
      });
      setActiveIndex(clamped);
    },
    [specialities.length, stopAllMotion]
  );

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    const rail = railRef.current;
    if (!rail) return;

    stopAllMotion();
    const p = physicsRef.current;
    p.dragging = true;
    p.startX = e.clientX;
    p.lastX = e.clientX;
    p.lastTime = performance.now();
    p.startScrollLeft = rail.scrollLeft;
    p.velocityX = 0;
    setIsDragging(true);
    rail.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    const rail = railRef.current;
    if (!p.dragging || !rail) return;

    const now = performance.now();
    const dt = Math.max(4, now - p.lastTime);
    const dx = e.clientX - p.lastX;
    p.velocityX = dx / dt;
    p.lastX = e.clientX;
    p.lastTime = now;

    const desiredScroll = p.startScrollLeft - (e.clientX - p.startX);
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);

    if (desiredScroll < 0) {
      rail.scrollLeft = 0;
      const excess = -desiredScroll;
      const damped = 68 * (1 - Math.exp(-excess / 150));
      p.overscrollX = damped;
      setRubberX(damped);
    } else if (desiredScroll > maxScroll) {
      rail.scrollLeft = maxScroll;
      const excess = desiredScroll - maxScroll;
      const damped = -68 * (1 - Math.exp(-excess / 150));
      p.overscrollX = damped;
      setRubberX(damped);
    } else {
      if (p.overscrollX !== 0) {
        p.overscrollX = 0;
        setRubberX(0);
      }
      rail.scrollLeft = desiredScroll;
    }

    updateActiveCardFromScroll();
  };

  const handlePointerUpOrCancel = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    const rail = railRef.current;
    if (!p.dragging || !rail) return;

    p.dragging = false;
    setIsDragging(false);
    try {
      rail.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if capture already released
    }

    if (Math.abs(p.overscrollX) > 1) {
      springRubberBack();
      return;
    }

    let vel = -p.velocityX * 16;
    if (Math.abs(vel) > 2.2) {
      const coast = () => {
        if (!railRef.current) return;
        const maxScroll = Math.max(0, railRef.current.scrollWidth - railRef.current.clientWidth);
        const next = railRef.current.scrollLeft + vel;

        if (next < 0) {
          railRef.current.scrollLeft = 0;
          p.overscrollX = Math.min(48, Math.abs(vel) * 1.4);
          setRubberX(p.overscrollX);
          springRubberBack();
          return;
        }
        if (next > maxScroll) {
          railRef.current.scrollLeft = maxScroll;
          p.overscrollX = -Math.min(48, Math.abs(vel) * 1.4);
          setRubberX(p.overscrollX);
          springRubberBack();
          return;
        }

        railRef.current.scrollLeft = next;
        vel *= 0.92;
        updateActiveCardFromScroll();

        if (Math.abs(vel) > 0.6) {
          p.flingRaf = requestAnimationFrame(coast);
        } else {
          p.flingRaf = 0;
          const firstCard = railRef.current.querySelector<HTMLElement>("[data-snap-card]");
          const step = firstCard ? firstCard.offsetWidth + 20 : 320;
          snapToCard(Math.round(railRef.current.scrollLeft / step));
        }
      };

      p.flingRaf = requestAnimationFrame(coast);
    } else {
      const firstCard = rail.querySelector<HTMLElement>("[data-snap-card]");
      const step = firstCard ? firstCard.offsetWidth + 20 : 320;
      snapToCard(Math.round(rail.scrollLeft / step));
    }
  };

  useEffect(() => () => stopAllMotion(), [stopAllMotion]);

  return (
    <section className="bg-sage-wash border-b border-sage-border overflow-hidden">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-sage-border">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-botanical shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
                19 Clinical Specialities
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              Expert Healthcare Services
            </h2>
            <p className="text-sm text-slateink max-w-2xl">
              Drag horizontally or use arrows across all 19 specialized medical and surgical
              departments at Rane Hospital, Chembur.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <span className="font-mono text-xs text-slateink mr-1">
              <RollingNumber value={String(activeIndex + 1).padStart(2, "0")} triggerOnView={false} />{" "}
              / {specialities.length}
            </span>

            <OriginButton
              type="button"
              rippleColor="rgba(45, 102, 44, 0.2)"
              onClick={() => snapToCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous speciality"
              className="!w-10 h-10 bg-paper border border-sage-border hover:border-botanical text-ink disabled:opacity-40 text-sm font-semibold"
            >
              &larr;
            </OriginButton>
            <OriginButton
              type="button"
              rippleColor="rgba(45, 102, 44, 0.2)"
              onClick={() => snapToCard(activeIndex + 1)}
              disabled={activeIndex >= specialities.length - 1}
              aria-label="Next speciality"
              className="!w-10 h-10 bg-paper border border-sage-border hover:border-botanical text-ink disabled:opacity-40 text-sm font-semibold"
            >
              &rarr;
            </OriginButton>

            <Link
              to="/specialities"
              className="ml-2 inline-flex items-center gap-1.5 bg-botanical hover:bg-pine text-paper text-xs font-semibold px-4 py-2.5 min-h-[40px] transition-colors squash-press"
            >
              <span>All 19 Departments</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Scroll Snap + Fling Physics + Rubber Banding Horizontal Rail */}
        <div
          ref={railRef}
          onScroll={updateActiveCardFromScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
          style={{
            transform: `translate3d(${rubberX}px, 0, 0)`,
            transition: isDragging ? "none" : "transform 160ms ease-out"
          }}
          className={`snap-rail mt-8 flex gap-5 overflow-x-auto pb-4 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {specialities.map((spec, idx) => (
            <article
              key={spec.slug}
              data-snap-card
              className={`snap-card stagger-item shrink-0 w-[290px] sm:w-[320px] bg-paper border border-sage-border border-t-4 border-t-botanical flex flex-col justify-between editorial-frame overflow-hidden ${
                inView ? "is-visible" : ""
              }`}
              style={{ "--stagger-idx": Math.min(idx, 6) } as CSSProperties}
            >
              <div>
                <div className="aspect-[16/10] bg-sage-wash border-b border-sage-border overflow-hidden">
                  <img
                    src={spec.image}
                    alt={spec.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-botanical font-semibold">
                      Dept {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-[10px] text-slateink">
                      {spec.doctorIds.length} {spec.doctorIds.length === 1 ? "Doctor" : "Doctors"}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ink mt-1.5 leading-snug">
                    {spec.name}
                  </h3>
                  <p className="text-xs text-slateink leading-relaxed mt-2 line-clamp-3">
                    {spec.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 border-t border-sage-border/70">
                <Link
                  to={`/specialities/${spec.slug}`}
                  className="anticipate-arrow inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-botanical hover:text-pine py-1.5"
                >
                  <span>View Department</span>
                  <ArrowRightIcon className="w-3.5 h-3.5 arrow-glyph" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
