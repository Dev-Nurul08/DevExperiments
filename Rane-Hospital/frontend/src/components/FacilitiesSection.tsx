import type { CSSProperties } from "react";
import type { HospitalHighlight } from "../types/hospital";
import { useInView } from "../hooks/useInView";

interface FacilitiesSectionProps {
  highlights: HospitalHighlight[];
}

export function FacilitiesSection({ highlights }: FacilitiesSectionProps) {
  const { ref: gridRef, inView } = useInView(0.12);

  return (
    <section id="highlights" ref={gridRef} className="bg-sage-wash border-b border-sage-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
              03 / Verified Campus &amp; Highlights
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
              Essential Information Before You Visit
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-wider text-slateink">
            Chembur West &middot; PIN 400089 &middot; Direct Desk
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-sage-border bg-paper">
          {highlights.map((item, idx) => (
            <div
              key={item.id}
              style={{ "--stagger-idx": idx } as CSSProperties}
              className={`stagger-item group p-6 sm:p-7 border-r border-b border-sage-border hover:bg-sage-wash transition-colors ${
                inView ? "is-visible" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-botanical font-semibold">
                  0{idx + 1}
                </span>
                <span className="w-2 h-2 bg-sprout group-hover:bg-cobalt transition-colors" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink mb-2">{item.title}</h3>
              <p className="text-sm text-slateink leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
