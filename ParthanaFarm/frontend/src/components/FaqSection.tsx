import { useState } from "react";
import type { FaqItem } from "../types/farm";
import { MorphPlusMinusIcon } from "./Icons";

interface FaqSectionProps {
  faqs: FaqItem[];
}

/**
 * Principles #6 (Morph), #11 (Doherty Threshold), #14 (Fitts's Law):
 * Full-width clickable accordion rows with morphing +/− icon and smooth grid-row expansion.
 */
export function FaqSection({ faqs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  return (
    <section id="faq" className="bg-parchment border-b border-hairline py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-canopy font-semibold">
            05 · Guest &amp; Planner Questions
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-midnight mt-1">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-hairline border border-hairline bg-card-ivory">
          {faqs.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[60px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-parchment/60 transition-colors"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-canopy font-semibold shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-lg sm:text-xl font-semibold text-midnight">
                      {item.question}
                    </span>
                  </div>
                  <span className="w-9 h-9 shrink-0 border border-hairline bg-paper inline-flex items-center justify-center text-midnight">
                    <MorphPlusMinusIcon open={isOpen} className="w-4 h-4" />
                  </span>
                </button>

                <div
                  className="grid transition-[grid-template-rows] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 pl-12 sm:pl-14 text-sm sm:text-base text-ink-muted leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
