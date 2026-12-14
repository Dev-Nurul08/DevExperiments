import { type CSSProperties, type PointerEvent as ReactPointerEvent, useCallback, useEffect, useRef, useState } from "react";
import type { HospitalProfile } from "../types/hospital";
import { ArrowRightIcon } from "./Icons";
import { OriginButton, RollingNumber } from "./MotionPrimitives";
import { useInView } from "../hooks/useInView";

interface CareHighlightStripProps {
  hospital: HospitalProfile;
  onSelectSubject: (subject: string, visitType?: string) => void;
}

export function CareHighlightStrip({ hospital, onSelectSubject }: CareHighlightStripProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [rubberX, setRubberX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const { ref: sectionRef, inView } = useInView(0.12);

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

  const cards = [
    {
      index: "01",
      tag: "Direct Voice Desk",
      accent: "border-botanical",
      title: "Speak directly with Chembur reception",
      detail: `Dial ${hospital.contact.mobile} with one tap — zero automated call queues or robotic hold menus for patients and families.`,
      actionLabel: "Call Helpline",
      href: hospital.contact.mobileHref
    },
    {
      index: "02",
      tag: "Pestom Sagar Colony",
      accent: "border-cobalt",
      title: "Road No. 2, Chembur West access",
      detail: `Calm residential hospital frontage in Mumbai ${hospital.address.pincode}, minutes from Tilak Nagar station and Amar Mahal junction.`,
      actionLabel: "Arrival Guide",
      href: "#location"
    },
    {
      index: "03",
      tag: `${hospital.mapConfidencePct}% Map Accuracy`,
      accent: "border-botanical",
      title: "Verified GPS & Driver Direction Slip",
      detail: `Share exact coordinates (${hospital.coordinates.lat.toFixed(4)}° N, ${hospital.coordinates.lon.toFixed(4)}° E) so cabs and relatives arrive smoothly.`,
      actionLabel: "Open Direction Slip",
      href: "#location"
    },
    {
      index: "04",
      tag: "Trackable Desk",
      accent: "border-crimson",
      title: "Instant RH Reference ID receipts",
      detail: `Every submitted visit query receives an instant trackable RH reference code plus formatted summary for ${hospital.contact.email}.`,
      actionLabel: "Start Inquiry",
      href: "#contact",
      prefillSubject: "General Consultation & Visit Query"
    }
  ];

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
    const step = firstCard ? firstCard.offsetWidth + 20 : 340;
    const idx = Math.max(0, Math.min(cards.length - 1, Math.round(rail.scrollLeft / step)));
    setActiveIndex(idx);
  }, [cards.length]);

  const snapToCard = useCallback(
    (idx: number) => {
      const rail = railRef.current;
      if (!rail) return;
      stopAllMotion();
      const clamped = Math.max(0, Math.min(cards.length - 1, idx));
      const cardEls = rail.querySelectorAll<HTMLElement>("[data-snap-card]");
      const targetEl = cardEls[clamped];
      if (!targetEl) return;
      rail.scrollTo({
        left: targetEl.offsetLeft - rail.offsetLeft,
        behavior: "smooth"
      });
      setActiveIndex(clamped);
    },
    [cards.length, stopAllMotion]
  );

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Allow interactive clicks on links/buttons inside cards without hijacking them
    if ((e.target as HTMLElement).closest("a, button")) return;
    const rail = railRef.current;
    if (!rail) return;

    // Interruptible motion: immediately arrest fling/rubber animation on grab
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
    p.velocityX = dx / dt; // px per ms
    p.lastX = e.clientX;
    p.lastTime = now;

    const desiredScroll = p.startScrollLeft - (e.clientX - p.startX);
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);

    if (desiredScroll < 0) {
      rail.scrollLeft = 0;
      const excess = -desiredScroll;
      // Logarithmic Rubber Banding pull at left boundary
      const damped = 68 * (1 - Math.exp(-excess / 150));
      p.overscrollX = damped;
      setRubberX(damped);
    } else if (desiredScroll > maxScroll) {
      rail.scrollLeft = maxScroll;
      const excess = desiredScroll - maxScroll;
      // Logarithmic Rubber Banding pull at right boundary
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

    // Fling momentum coasting -> rubber band if hits boundary -> snap settle
    let vel = -p.velocityX * 16; // px per 16ms frame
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
          const step = firstCard ? firstCard.offsetWidth + 20 : 340;
          snapToCard(Math.round(railRef.current.scrollLeft / step));
        }
      };

      p.flingRaf = requestAnimationFrame(coast);
    } else {
      const firstCard = rail.querySelector<HTMLElement>("[data-snap-card]");
      const step = firstCard ? firstCard.offsetWidth + 20 : 340;
      snapToCard(Math.round(rail.scrollLeft / step));
    }
  };

  useEffect(() => stopAllMotion, [stopAllMotion]);

  return (
    <section
      id="standards"
      ref={sectionRef}
      className="bg-sage-wash border-b border-sage-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
              01 / Patient Care Standards
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              Designed Around Effortless Patient Access
            </h2>
            <p className="text-sm sm:text-base text-slateink">
              Drag, flick, or step through how{" "}
              <strong className="text-ink">{hospital.name}</strong> keeps essential phone lines,
              Pestom Sagar directions, and appointment inquiries one tap away.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs text-slateink border border-sage-border bg-paper px-3 py-2">
              <RollingNumber value={`0${activeIndex + 1}`} triggerOnView={false} /> / 0{cards.length}
            </span>
            <OriginButton
              type="button"
              rippleColor="rgba(45, 102, 44, 0.22)"
              onClick={() => snapToCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="!w-11 h-11 border border-sage-border bg-paper text-ink hover:border-botanical disabled:opacity-40"
              aria-label="Previous highlight card"
            >
              <span aria-hidden="true">&larr;</span>
            </OriginButton>
            <OriginButton
              type="button"
              rippleColor="rgba(45, 102, 44, 0.22)"
              onClick={() => snapToCard(activeIndex + 1)}
              disabled={activeIndex === cards.length - 1}
              className="!w-11 h-11 border border-sage-border bg-paper text-ink hover:border-botanical disabled:opacity-40"
              aria-label="Next highlight card"
            >
              <span aria-hidden="true">&rarr;</span>
            </OriginButton>
          </div>
        </div>

        {/* Interactive Fling + Scroll-Snap + Rubber-Banding Horizontal Rail */}
        <div
          ref={railRef}
          onScroll={updateActiveCardFromScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
          className={`snap-rail flex gap-5 overflow-x-auto pb-4 select-none ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{
            scrollSnapType: isDragging ? "none" : "x mandatory"
          }}
          aria-label="Patient experience highlight cards"
        >
          <div
            className="flex gap-5"
            style={{
              transform: `translate3d(${rubberX}px, 0, 0)`
            }}
          >
            {cards.map((card, idx) => (
              <article
                key={card.index}
                data-snap-card
                style={{ "--stagger-idx": idx } as CSSProperties}
                className={`snap-card stagger-item w-[84vw] sm:w-[340px] lg:w-[360px] shrink-0 bg-paper border border-sage-border border-t-4 ${card.accent} p-6 flex flex-col justify-between gap-5 ${
                  inView ? "is-visible" : ""
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-sage-border pb-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-botanical font-semibold">
                      {card.tag}
                    </span>
                    <span className="font-mono text-xs text-slateink">{card.index}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-ink leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slateink leading-relaxed">{card.detail}</p>
                </div>

                <a
                  href={card.href}
                  onClick={() => {
                    if (card.prefillSubject) {
                      onSelectSubject(card.prefillSubject, "OPD Consultation");
                    }
                  }}
                  className="group inline-flex items-center justify-between border-t border-sage-border pt-3.5 text-xs font-mono uppercase tracking-wider font-semibold text-botanical hover:text-pine"
                >
                  <span>{card.actionLabel}</span>
                  <ArrowRightIcon className="w-4 h-4 anticipate-arrow" />
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* Snap Pagination Dots */}
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
            {cards.map((card, idx) => (
              <button
                key={card.index}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`Jump to card ${idx + 1}: ${card.title}`}
                onClick={() => snapToCard(idx)}
                className={`h-2.5 transition-all duration-200 squash-press ${
                  activeIndex === idx ? "w-8 bg-botanical" : "w-2.5 bg-sage-border hover:bg-botanical/60"
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[11px] text-slateink hidden sm:inline">
            Swipe or fling horizontally &middot; Elastic edge release
          </span>
        </div>
      </div>
    </section>
  );
}
