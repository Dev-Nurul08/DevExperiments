import { useState, type CSSProperties } from "react";
import type { FaqItem } from "../types/hospital";
import { useInView } from "../hooks/useInView";
import { MorphPlusMinusIcon } from "./Icons";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(faqs[0]?.id || "");
  const { ref, inView } = useInView(0.1);

  return (
    <section id="faq" className="bg-blush border-b border-crest-border">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8 stagger-container ${
          inView ? "is-visible" : ""
        }`}
      >
        <div className="space-y-2.5 text-center sm:text-left">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-plum font-semibold">
            05 / Patient &amp; Visitor Questions
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-muted">
            Straightforward answers on reaching Samratnagar, confirming live timings, and tracking inquiries.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                style={{ "--stagger-idx": idx } as CSSProperties}
                className={`stagger-item bg-paper border transition-colors ${
                  isOpen ? "border-plum" : "border-crest-border hover:border-plum/60"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left min-h-[56px]"
                >
                  <span className="font-serif text-lg sm:text-xl font-bold text-ink">{item.question}</span>
                  <span className="shrink-0 w-8 h-8 inline-flex items-center justify-center border border-crest-border bg-blush text-plum">
                    <MorphPlusMinusIcon open={isOpen} className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm text-muted leading-relaxed border-t border-crest-border/60"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
