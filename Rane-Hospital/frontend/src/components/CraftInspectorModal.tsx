import { useEffect } from "react";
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
    target: "#overview",
    where: "Hero PIN 400089, 99.5% GPS confidence, coordinates, section index & receipt RH code"
  },
  {
    id: 2,
    name: "Staggering",
    target: "#highlights",
    where: "55ms cascade across Hero, Care Standards rail, Highlights 6-card grid, FAQs & mobile drawer"
  },
  {
    id: 3,
    name: "Exaggeration",
    target: "#contact",
    where: "Architectural offset frame hover lift + oversized RECORDED editorial stamp on inquiry receipt"
  },
  {
    id: 4,
    name: "Shared element transition",
    target: "#overview",
    where: "FLIP DOMRect flight from Hospital Crest plate into the centered Lightbox modal"
  },
  {
    id: 5,
    name: "Origin awareness",
    target: "#overview",
    where: "Pointer-anchored ripples, directional nav underlines & modal transform-origin at click center"
  },
  {
    id: 6,
    name: "Morph",
    target: "#location",
    where: "SVG Hamburger <-> X, Copy <-> Checkmark, SpringGlider tab pill & compact scroll dock"
  },
  {
    id: 7,
    name: "Scroll snap",
    target: "#standards",
    where: "Horizontal Patient Care Standards rail with x-mandatory snap detents & dot pagination"
  },
  {
    id: 8,
    name: "Squash and stretch",
    target: "#location",
    where: "Volume-preserving button press compression & schematic hospital pin drop bounce"
  },
  {
    id: 9,
    name: "Rubber banding",
    target: "#standards",
    where: "Logarithmic elastic resistance when dragging past the horizontal rail edges"
  },
  {
    id: 10,
    name: "Labor illusion",
    target: "#contact",
    where: "3-step transparent patient validation sequence + Verify Corridor check in Location"
  },
  {
    id: 11,
    name: "Doherty threshold",
    target: "#contact",
    where: "Instant <100ms UI reaction & real-time API latency readout (<400ms) in Top Ribbon & Receipt"
  },
  {
    id: 12,
    name: "Anticipation",
    target: "#care-pathways",
    where: "Directional -3px wind-up pullback on CTA arrows before launching forward"
  },
  {
    id: 13,
    name: "Skeleton screens",
    target: "#location",
    where: "Solid sage structural skeletons during Street Map / Google iframe load & Track Reference"
  },
  {
    id: 14,
    name: "Fitts's law",
    target: "#overview",
    where: "Full-width mobile bottom dock (54px height), 44px+ close targets & generous CTAs"
  },
  {
    id: 15,
    name: "Von Restorff effect",
    target: "#care-pathways",
    where: "Pathway 02 Priority Desk isolated in solid Deep Pine + Sprout frame against calm paper cards"
  },
  {
    id: 16,
    name: "Change blindness",
    target: "#contact",
    where: "Cobalt border pulse, 'Pathway Synced' badge & top sweep bar when updating Desk subject"
  },
  {
    id: 17,
    name: "Interruptible motion",
    target: "#care-pathways",
    where: "rAF damped spring engine redirecting mid-flight tab gliders, fling coasting & scroll-to-top"
  },
  {
    id: 18,
    name: "Peak-end rule",
    target: "#contact",
    where: "Gratifying RH Reference receipt card peak + calm centered Footer crest & spring top return"
  },
  {
    id: 19,
    name: "Fling",
    target: "#standards",
    where: "Pointer velocity sampling & friction coasting physics across horizontal care highlight cards"
  }
];

export function CraftInspectorModal({ open, onClose }: CraftInspectorModalProps) {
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
      role="dialog"
      aria-modal="true"
      aria-label="19 UX and Motion Craft Specifications"
      className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-paper border-2 border-botanical max-w-4xl w-full max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-sage-border bg-sage-wash">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-botanical font-semibold">
              Site Blitz Motion &amp; UX Craft Audit
            </span>
            <h3 className="font-serif text-2xl font-semibold text-ink">
              All 19 Principles Live in Rane Hospital Multispeciality
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 inline-flex items-center justify-center border border-sage-border bg-paper text-ink hover:border-botanical squash-press"
            aria-label="Close specifications modal"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {UX_PRINCIPLES.map((item) => (
            <div
              key={item.id}
              className="bg-sage-wash border border-sage-border p-4 flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-xs font-semibold text-botanical">
                    {String(item.id).padStart(2, "0")}. {item.name}
                  </span>
                </div>
                <p className="text-xs text-slateink leading-relaxed">{item.where}</p>
              </div>
              <OriginButton
                type="button"
                rippleColor="rgba(18, 77, 165, 0.2)"
                onClick={() => {
                  onClose();
                  document.querySelector(item.target)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="!w-auto self-start text-[11px] font-mono uppercase tracking-wider text-cobalt border border-sage-border bg-paper hover:border-cobalt px-2.5 py-1.5"
              >
                <span>Jump to Section &rarr;</span>
              </OriginButton>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
