import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { HighlightItem } from "../types/hospital";
import { useInView } from "../hooks/useInView";
import { ArrowRightIcon } from "./Icons";

interface HighlightsSectionProps {
  highlights: HighlightItem[];
}

const ACCESS_CARDS = [
  {
    code: "STEP 01",
    tag: "Before You Travel",
    title: "Confirm Live Consultation Hours",
    summary:
      "Call +91 73877 89060 or submit an inquiry before leaving home so reception confirms doctor availability."
  },
  {
    code: "STEP 02",
    tag: "Pinpoint Arrival",
    title: "Anna Bhau Sathe Chowk, Samratnagar",
    summary:
      "Share our Nanded 431602 landmark or copy GPS coordinates 19.162406, 77.318367 for accurate auto or cab drop-off."
  },
  {
    code: "STEP 03",
    tag: "Family-First Desk",
    title: "Guided Support for Mother & Child Care",
    summary:
      "Select Family Care Desk above to notify reception of who is arriving and your preferred morning, afternoon, or evening slot."
  },
  {
    code: "STEP 04",
    tag: "Instant Accountability",
    title: "Track Every Inquiry via RBH Code",
    summary:
      "Every online message generates a persistent RBH-YYYYMMDD-XXXX code you can check anytime on the Reference Desk."
  }
];

export function HighlightsSection({ highlights }: HighlightsSectionProps) {
  const { ref, inView } = useInView(0.08);
  const railRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [rubberX, setRubberX] = useState(0);

  const dragState = useRef<{
    dragging: boolean;
    startX: number;
    startScroll: number;
    lastX: number;
    lastTime: number;
    velocity: number;
    rafId: number | null;
  }>({
    dragging: false,
    startX: 0,
    startScroll: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    rafId: null
  });

  function scrollToCard(index: number) {
    const rail = railRef.current;
    if (!rail) return;
    const clamped = Math.max(0, Math.min(ACCESS_CARDS.length - 1, index));
    const card = rail.children[clamped] as HTMLElement | undefined;
    if (card) {
      rail.scrollTo({
        left: card.offsetLeft - rail.offsetLeft,
        behavior: "smooth"
      });
      setActiveIndex(clamped);
    }
  }

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    const rail = railRef.current;
    if (!rail) return;
    if (dragState.current.rafId !== null) {
      cancelAnimationFrame(dragState.current.rafId);
      dragState.current.rafId = null;
    }
    dragState.current.dragging = true;
    dragState.current.startX = e.clientX;
    dragState.current.startScroll = rail.scrollLeft;
    dragState.current.lastX = e.clientX;
    dragState.current.lastTime = performance.now();
    dragState.current.velocity = 0;
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const rail = railRef.current;
    if (!rail || !dragState.current.dragging) return;
    const dx = dragState.current.startX - e.clientX;
    const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
    const target = dragState.current.startScroll + dx;

    if (target < 0) {
      rail.scrollLeft = 0;
      const excess = -target;
      setRubberX(60 * (1 - Math.exp(-excess / 150)));
    } else if (target > maxScroll) {
      rail.scrollLeft = maxScroll;
      const excess = target - maxScroll;
      setRubberX(-60 * (1 - Math.exp(-excess / 150)));
    } else {
      rail.scrollLeft = target;
      setRubberX(0);
    }

    const now = performance.now();
    const dt = Math.max(1, now - dragState.current.lastTime);
    dragState.current.velocity = (dragState.current.lastX - e.clientX) / dt;
    dragState.current.lastX = e.clientX;
    dragState.current.lastTime = now;
  }

  function finishDrag() {
    const rail = railRef.current;
    if (!dragState.current.dragging) return;
    dragState.current.dragging = false;
    setRubberX(0);
    if (!rail) return;

    let vel = dragState.current.velocity * 14;
    if (Math.abs(vel) < 1.5) return;

    const coast = () => {
      if (dragState.current.dragging) return;
      rail.scrollLeft += vel;
      vel *= 0.91;
      if (Math.abs(vel) > 0.6) {
        dragState.current.rafId = requestAnimationFrame(coast);
      } else {
        dragState.current.rafId = null;
      }
    };
    dragState.current.rafId = requestAnimationFrame(coast);
  }

  function handleRailScroll() {
    const rail = railRef.current;
    if (!rail || rail.children.length === 0) return;
    const firstCard = rail.children[0] as HTMLElement;
    const step = Math.max(1, firstCard.offsetWidth + 16);
    const idx = Math.round(rail.scrollLeft / step);
    setActiveIndex(Math.max(0, Math.min(ACCESS_CARDS.length - 1, idx)));
  }

  return (
    <section id="highlights" className="bg-blush border-b border-crest-border">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12 stagger-container ${
          inView ? "is-visible" : ""
        }`}
      >
        <div className="space-y-2.5 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-plum font-semibold">
            03 / Verified Hospital Highlights
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
            Every Essential Detail Verified &amp; Accessible
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Clear contact pathways, exact Samratnagar coordinates, and honest reception guidance built
            for patients and families across Nanded.
          </p>
        </div>

        {/* 6 Verified Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {highlights.map((item, idx) => (
            <article
              key={item.id}
              style={{ "--stagger-idx": idx } as CSSProperties}
              className="stagger-item bg-paper border border-crest-border p-6 space-y-3 hover:border-plum transition-colors"
            >
              <div className="flex items-center justify-between border-b border-crest-border pb-2.5">
                <span className="font-mono text-xs font-semibold text-plum">0{idx + 1}</span>
                <span className="w-2 h-2 bg-amber-crest inline-block" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-bold text-ink">{item.title}</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>

        {/* Patient Visit Snap Rail (Scroll Snap + Fling + Rubber Banding) */}
        <div className="bg-paper border border-crest-border p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-plum font-semibold">
                Patient Visit Playbook
              </p>
              <h3 className="font-serif text-2xl font-bold text-ink">
                Four Smooth Steps From Home to Reception
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToCard(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous step card"
                className="w-10 h-10 inline-flex items-center justify-center border border-crest-border bg-white text-ink hover:border-plum disabled:opacity-40 transition-colors"
              >
                <span className="rotate-180 inline-flex">
                  <ArrowRightIcon className="w-4 h-4" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => scrollToCard(activeIndex + 1)}
                disabled={activeIndex === ACCESS_CARDS.length - 1}
                aria-label="Next step card"
                className="w-10 h-10 inline-flex items-center justify-center border border-crest-border bg-white text-ink hover:border-plum disabled:opacity-40 transition-colors"
              >
                <ArrowRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            onScroll={handleRailScroll}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onPointerLeave={finishDrag}
            style={{
              transform: rubberX !== 0 ? `translate3d(${rubberX.toFixed(1)}px, 0, 0)` : undefined,
              transition: rubberX === 0 ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)" : "none"
            }}
            className="snap-rail flex gap-4 overflow-x-auto pb-1 cursor-grab active:cursor-grabbing select-none"
          >
            {ACCESS_CARDS.map((card) => (
              <div
                key={card.code}
                className="snap-card shrink-0 w-[85%] sm:w-[46%] lg:w-[32%] bg-blush border border-crest-border p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-plum">{card.code}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-teal-care bg-white border border-crest-border px-2 py-0.5">
                    {card.tag}
                  </span>
                </div>
                <h4 className="font-serif text-xl font-bold text-ink">{card.title}</h4>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">{card.summary}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 pt-1" role="tablist" aria-label="Visit Steps">
            {ACCESS_CARDS.map((card, i) => (
              <button
                key={card.code}
                type="button"
                role="tab"
                aria-selected={activeIndex === i}
                aria-label={`Jump to ${card.title}`}
                onClick={() => scrollToCard(i)}
                className={`h-2 transition-all duration-200 ${
                  activeIndex === i ? "w-7 bg-plum" : "w-2.5 bg-crest-border hover:bg-plum/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
