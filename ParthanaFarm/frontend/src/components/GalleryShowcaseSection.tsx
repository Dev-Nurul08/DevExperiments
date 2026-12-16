import { useCallback, useEffect, useRef, useState } from "react";
import { rubberBandOffset, stepSpring, useReducedMotion } from "../motion/physics";
import type { FarmProfile } from "../types/farm";
import { ArrowLeftIcon, ArrowRightIcon, ExpandIcon } from "./Icons";
import { TactileButton } from "./TactileButton";

interface GalleryShowcaseSectionProps {
  farm: FarmProfile;
  onOpenLightbox: (index: number, sourceEl: HTMLElement | null) => void;
}

/**
 * Principles #7 (Scroll Snap), #8 (Squash & Stretch), #9 (Rubber Banding),
 * #17 (Interruptible Motion), #19 (Fling):
 * Horizontal showcase strip pairing native CSS scroll-snap with real pointer-velocity
 * fling physics, hyperbolic boundary rubber-banding, and mid-fling grab interruption.
 */
export function GalleryShowcaseSection({ farm, onOpenLightbox }: GalleryShowcaseSectionProps) {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [rubberX, setRubberX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const physicsRef = useRef({
    rafId: 0,
    dragging: false,
    movedEnough: false,
    startX: 0,
    startScroll: 0,
    lastX: 0,
    lastTime: 0,
    velocityPxPerMs: 0,
    rubberPos: 0,
    rubberVel: 0
  });

  const cancelPhysics = useCallback(() => {
    if (physicsRef.current.rafId) {
      window.cancelAnimationFrame(physicsRef.current.rafId);
      physicsRef.current.rafId = 0;
    }
  }, []);

  // Track active snapped card index smoothly during scroll or fling
  const syncActiveIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    setActiveIndex(bestIdx);
  }, []);

  const snapToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const clamped = Math.max(0, Math.min(farm.gallerySlides.length - 1, index));
      const card = cardRefs.current[clamped];
      if (!track || !card) return;
      cancelPhysics();
      const targetLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
      track.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: reduced ? "auto" : "smooth"
      });
      setActiveIndex(clamped);
    },
    [cancelPhysics, farm.gallerySlides.length, reduced]
  );

  // Spring back from boundary rubber-band + fling inertia coast
  const startFlingAndReturn = useCallback(
    (initialVelPxPerMs: number) => {
      const track = trackRef.current;
      if (!track) return;
      cancelPhysics();

      let vel = initialVelPxPerMs * 16; // convert px/ms to px per ~16ms frame
      let lastTime = performance.now();
      let rubberPos = physicsRef.current.rubberPos;
      let rubberVel = 0;

      const tick = (now: number) => {
        const dtMs = Math.min(32, Math.max(8, now - lastTime));
        lastTime = now;

        // 1. Rubber-band boundary spring return
        if (Math.abs(rubberPos) > 0.25 || Math.abs(rubberVel) > 0.25) {
          const step = stepSpring(rubberPos, rubberVel, 0, dtMs / 1000, 260, 22);
          rubberPos = step.position;
          rubberVel = step.velocity;
          physicsRef.current.rubberPos = rubberPos;
          setRubberX(rubberPos);
        } else if (rubberPos !== 0) {
          rubberPos = 0;
          physicsRef.current.rubberPos = 0;
          setRubberX(0);
        }

        // 2. Fling inertia coast inside scroll bounds
        if (Math.abs(vel) > 0.65 && !reduced) {
          const prevScroll = track.scrollLeft;
          track.scrollLeft += vel * (dtMs / 16);
          const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

          // If flung into edge, convert residual momentum into brief rubber-band bounce
          if ((track.scrollLeft <= 0 && vel < 0) || (track.scrollLeft >= maxScroll && vel > 0)) {
            rubberPos = rubberBandOffset(rubberPos - vel * 0.45, track.clientWidth, 0.28);
            vel = 0;
          } else if (track.scrollLeft === prevScroll) {
            vel = 0;
          } else {
            vel *= Math.pow(0.91, dtMs / 16);
          }
        } else {
          vel = 0;
        }

        syncActiveIndex();

        if (Math.abs(vel) > 0.65 || Math.abs(rubberPos) > 0.25 || Math.abs(rubberVel) > 0.25) {
          physicsRef.current.rafId = window.requestAnimationFrame(tick);
        } else {
          // Ensure clean final scroll-snap alignment once fling velocity settles
          physicsRef.current.rafId = 0;
          const center = track.scrollLeft + track.clientWidth / 2;
          let nearest = 0;
          let nearestDist = Infinity;
          cardRefs.current.forEach((card, idx) => {
            if (!card) return;
            const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
            if (dist < nearestDist) {
              nearestDist = dist;
              nearest = idx;
            }
          });
          snapToIndex(nearest);
        }
      };

      physicsRef.current.rafId = window.requestAnimationFrame(tick);
    },
    [cancelPhysics, reduced, snapToIndex, syncActiveIndex]
  );

  useEffect(() => () => cancelPhysics(), [cancelPhysics]);

  return (
    <section id="gallery" className="bg-parchment border-b border-hairline py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-canopy font-semibold">
              01 · Occasions &amp; Real Estate Spaces
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-midnight mt-1">
              We Know How To Host Events
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-1.5 max-w-2xl">
              Swipe or fling across verified celebration spaces at Prathana Farm—from birthday halls and
              flourished garden anniversaries to corporate retreats.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <TactileButton
              type="button"
              onClick={() => snapToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              rippleColorClass="bg-canopy"
              aria-label="Previous venue card"
              className="px-4 py-2 border border-hairline bg-card-ivory text-ink disabled:opacity-40 hover:border-canopy"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </TactileButton>
            <TactileButton
              type="button"
              onClick={() => snapToIndex(activeIndex + 1)}
              disabled={activeIndex === farm.gallerySlides.length - 1}
              rippleColorClass="bg-canopy"
              aria-label="Next venue card"
              className="px-4 py-2 border border-hairline bg-card-ivory text-ink disabled:opacity-40 hover:border-canopy"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </TactileButton>
          </div>
        </div>

        {/* Horizontal Scroll-Snap + Fling + Rubber-Banding Track */}
        <div
          ref={trackRef}
          onScroll={syncActiveIndex}
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest("[data-expand-trigger]")) return;
            const track = trackRef.current;
            if (!track) return;
            cancelPhysics(); // Interruptible motion: grab immediately stops active fling
            physicsRef.current = {
              ...physicsRef.current,
              dragging: true,
              movedEnough: false,
              startX: e.clientX,
              startScroll: track.scrollLeft,
              lastX: e.clientX,
              lastTime: performance.now(),
              velocityPxPerMs: 0
            };
            setIsDragging(true);
            track.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const p = physicsRef.current;
            const track = trackRef.current;
            if (!p.dragging || !track) return;

            const dxFromStart = e.clientX - p.startX;
            if (Math.abs(dxFromStart) > 6) p.movedEnough = true;

            const now = performance.now();
            const dt = Math.max(8, now - p.lastTime);
            const stepDx = e.clientX - p.lastX;
            // Smooth exponential velocity tracker for accurate Fling
            p.velocityPxPerMs = p.velocityPxPerMs * 0.45 + (-stepDx / dt) * 0.55;
            p.lastX = e.clientX;
            p.lastTime = now;

            const desiredScroll = p.startScroll - dxFromStart;
            const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

            if (desiredScroll < 0) {
              track.scrollLeft = 0;
              const rb = rubberBandOffset(-desiredScroll, track.clientWidth, 0.36);
              p.rubberPos = rb;
              setRubberX(rb);
            } else if (desiredScroll > maxScroll) {
              track.scrollLeft = maxScroll;
              const rb = rubberBandOffset(maxScroll - desiredScroll, track.clientWidth, 0.36);
              p.rubberPos = rb;
              setRubberX(rb);
            } else {
              track.scrollLeft = desiredScroll;
              if (p.rubberPos !== 0) {
                p.rubberPos = 0;
                setRubberX(0);
              }
            }
          }}
          onPointerUp={() => {
            const p = physicsRef.current;
            if (!p.dragging) return;
            p.dragging = false;
            setIsDragging(false);
            startFlingAndReturn(p.velocityPxPerMs);
          }}
          onPointerCancel={() => {
            const p = physicsRef.current;
            if (!p.dragging) return;
            p.dragging = false;
            setIsDragging(false);
            startFlingAndReturn(0);
          }}
          className={`flex gap-5 overflow-x-auto no-scrollbar pb-4 select-none ${
            isDragging ? "cursor-grabbing snap-none" : "cursor-grab snap-x snap-mandatory"
          }`}
        >
          <div
            className="flex gap-5 px-2 pt-1 pb-2 will-change-transform"
            style={{
              transform: `translate3d(${rubberX}px, 0, 0)`
            }}
          >
            {farm.gallerySlides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <article
                  key={slide.id}
                  className={`snap-center shrink-0 w-[84vw] sm:w-[440px] lg:w-[480px] bg-card-ivory border transition-colors duration-200 ${
                    isCurrent ? "border-canopy editorial-frame" : "border-hairline"
                  }`}
                >
                  <button
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    type="button"
                    data-expand-trigger="true"
                    onClick={(e) => {
                      if (physicsRef.current.movedEnough) return;
                      onOpenLightbox(idx, e.currentTarget);
                    }}
                    className="group relative block w-full aspect-[16/10] overflow-hidden bg-midnight text-left"
                    aria-label={`Inspect ${slide.title} in full view`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      draggable={false}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-midnight text-paper font-mono text-[11px] uppercase tracking-[0.14em] border border-ochre-soft/40">
                      {slide.code} · {slide.category}
                    </span>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-paper text-midnight font-mono text-[11px] uppercase tracking-[0.12em] border border-hairline inline-flex items-center gap-1.5 group-hover:bg-canopy group-hover:text-white transition-colors">
                      <ExpandIcon className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </span>
                  </button>

                  <div className="p-5 space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-canopy font-semibold">
                      {slide.highlight}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-midnight">{slide.title}</h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{slide.caption}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Principle #8 (Squash & Stretch) Snap Indicator Dots */}
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Gallery slide indicators">
            {farm.gallerySlides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Jump to ${slide.title}`}
                  onClick={() => snapToIndex(idx)}
                  className="min-h-[36px] px-1 flex items-center"
                >
                  <span
                    className={`block h-2.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isCurrent ? "w-9 bg-canopy scale-y-95" : "w-3 bg-hairline hover:bg-ochre"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            Drag, fling or tap · 0{activeIndex + 1} / 0{farm.gallerySlides.length}
          </p>
        </div>
      </div>
    </section>
  );
}
