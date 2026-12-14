import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CloseIcon } from "./Icons";
import { OriginButton } from "./MotionPrimitives";

interface CraftInspectorModalProps {
  open: boolean;
  onClose: () => void;
}

const UX_PRINCIPLES = [
  {
    id: 1,
    name: "Rolling number",
    route: "/",
    where: "Home Hero Est. 1987, 19 specialities, 35 doctors, Desk ms & RH receipt code"
  },
  {
    id: 2,
    name: "Staggering",
    route: "/doctors",
    where: "55ms cascade across Hero, Specialities grid, 35 Doctor portraits & mobile drawer"
  },
  {
    id: 3,
    name: "Exaggeration",
    route: "/make-appointment",
    where: "Architectural offset frame hover lift + oversized RECORDED editorial stamp on receipt"
  },
  {
    id: 4,
    name: "Shared element transition",
    route: "/gallery",
    where: "FLIP DOMRect flight from Campus & Facility Plate cards into the full Lightbox modal"
  },
  {
    id: 5,
    name: "Origin awareness",
    route: "/",
    where: "Pointer-anchored button ripples, directional nav underlines & modal transform-origin"
  },
  {
    id: 6,
    name: "Morph",
    route: "/contact-us",
    where: "SVG Hamburger <-> X, Copy <-> Checkmark, SpringGlider tab pill & compact scroll dock"
  },
  {
    id: 7,
    name: "Scroll snap",
    route: "/",
    where: "Horizontal Clinical Specialities rail with x-mandatory snap detents & dot pagination"
  },
  {
    id: 8,
    name: "Squash and stretch",
    route: "/contact-us",
    where: "Volume-preserving button press compression & schematic hospital pin drop bounce"
  },
  {
    id: 9,
    name: "Rubber banding",
    route: "/",
    where: "Logarithmic elastic resistance when dragging past the horizontal speciality rail edges"
  },
  {
    id: 10,
    name: "Labor illusion",
    route: "/make-appointment",
    where: "3-step transparent patient validation sequence + Verify Corridor check on Contact page"
  },
  {
    id: 11,
    name: "Doherty threshold",
    route: "/make-appointment",
    where: "Instant <100ms route transitions & real-time API latency readout in Top Ribbon & Receipt"
  },
  {
    id: 12,
    name: "Anticipation",
    route: "/specialities",
    where: "Directional -3px wind-up pullback on CTA arrows before launching into details"
  },
  {
    id: 13,
    name: "Skeleton screens",
    route: "/contact-us",
    where: "Solid sage structural skeletons during Street Map / Google iframe load & Track Reference"
  },
  {
    id: 14,
    name: "Fitts's law",
    route: "/",
    where: "Full-width 4-action mobile bottom dock (54px height), 44px+ close targets & large CTAs"
  },
  {
    id: 15,
    name: "Von Restorff effect",
    route: "/make-appointment",
    where: "24×7 Emergency & Priority Cardiac pathway isolated in Deep Pine + Sprout frame"
  },
  {
    id: 16,
    name: "Change blindness",
    route: "/doctors",
    where: "Cobalt border pulse, 'Doctor Synced' badge & top sweep bar when booking from a doctor card"
  },
  {
    id: 17,
    name: "Interruptible motion",
    route: "/about-us",
    where: "rAF damped spring engine redirecting mid-flight tab gliders, fling coasting & top scroll"
  },
  {
    id: 18,
    name: "Peak-end rule",
    route: "/make-appointment",
    where: "Gratifying RH Reference receipt card peak + calm centered Footer crest & spring return"
  },
  {
    id: 19,
    name: "Fling",
    route: "/",
    where: "Pointer velocity sampling & friction coasting physics across the Specialities snap rail"
  }
];

export function CraftInspectorModal({ open, onClose }: CraftInspectorModalProps) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="19 UX and Motion Principles Inspector"
      onClick={onClose}
    >
      <div
        className="bg-paper border-2 border-pine max-w-4xl w-full max-h-[86vh] flex flex-col editorial-frame"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-pine text-paper flex items-center justify-between gap-4 border-b border-botanical">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sprout">
              Interactive Engineering Audit
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold">
              All 19 UX &amp; Motion Principles Across Pages
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close craft inspector"
            className="w-11 h-11 inline-flex items-center justify-center bg-botanical hover:bg-crimson text-paper transition-colors squash-press shrink-0"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-3">
          {UX_PRINCIPLES.map((item) => (
            <div
              key={item.id}
              className="border border-sage-border bg-sage-wash p-4 flex items-start justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold bg-pine text-sprout px-2 py-0.5 tabular-nums">
                    {String(item.id).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-base font-semibold text-ink">{item.name}</h3>
                </div>
                <p className="text-xs text-slateink mt-1.5 leading-relaxed">{item.where}</p>
              </div>
              <OriginButton
                type="button"
                onClick={() => {
                  onClose();
                  navigate(item.route);
                }}
                className="shrink-0 bg-paper border border-botanical text-botanical hover:bg-botanical hover:text-paper text-[11px] font-semibold px-3 py-1.5 min-h-[36px]"
              >
                Open
              </OriginButton>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
