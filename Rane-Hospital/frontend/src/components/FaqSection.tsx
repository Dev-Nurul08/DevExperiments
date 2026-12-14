import { type CSSProperties, useState } from "react";
import type { FaqItem } from "../types/hospital";
import { ChevronDownIcon } from "./Icons";
import { useInView } from "../hooks/useInView";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(faqs[0]?.id || "appointment");
  const { ref: listRef, inView } = useInView(0.12);

  return (
    <section id="faq" ref={listRef} className="bg-sage-wash border-b border-sage-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="text-center space-y-3 mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-botanical font-semibold">
            05 / Patient &amp; Visitor Questions
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="bg-paper border border-sage-border divide-y divide-sage-border">
          {faqs.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                style={{ "--stagger-idx": idx } as CSSProperties}
                className={`stagger-item ${inView ? "is-visible" : ""}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-5 sm:px-7 py-5 flex items-center justify-between gap-4 hover:bg-sage-wash/70 transition-colors min-h-[56px] squash-press"
                >
                  <span className="font-serif text-lg sm:text-xl font-semibold text-ink">
                    {faq.question}
                  </span>
                  <ChevronDownIcon
                    className={`w-5 h-5 text-botanical shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-7 pb-5 text-sm sm:text-base text-slateink leading-relaxed border-t border-sage-border/50 pt-3">
                    {faq.answer}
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
