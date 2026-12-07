"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/config/faq";
import { cn } from "@/lib/cn";

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-section bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-semibold text-charcoal sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </Reveal>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={item.question} delay={index * 0.04}>
                <div>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span className="font-medium text-charcoal">{item.question}</span>
                    <Plus
                      className={cn(
                        "h-5 w-5 shrink-0 text-orange transition-transform duration-300",
                        isOpen && "rotate-45",
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <p className="overflow-hidden pb-0 text-sm leading-6 text-muted">
                      <span className={cn("block", isOpen ? "pb-5" : "pb-0")}>
                        {item.answer}
                      </span>
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
