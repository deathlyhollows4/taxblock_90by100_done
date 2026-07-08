"use client";

import { useState } from "react";

export type FaqItem = {
  question: string;
  answer: string;
  category?: string;
};

export type AccordionProps = {
  items: FaqItem[];
  itemProps?: Record<string, string>;
};

export function Accordion({ items, itemProps }: AccordionProps) {
  const [open, setOpen] = useState(-1);

  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <div
          className="overflow-hidden rounded-xl border border-line bg-panel transition hover:border-strongLine"
          key={item.question}
          {...itemProps}
        >
          <button
            aria-expanded={open === index}
            className="focus-ring flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            onClick={() => setOpen(open === index ? -1 : index)}
            type="button"
          >
            <span className="pr-4 text-sm font-medium text-primary">{item.question}</span>
            <span className={`grid h-5 w-5 shrink-0 place-items-center text-muted transition-transform ${open === index ? "rotate-180" : ""}`}>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
          {open === index ? <div className="border-t border-line px-5 pb-5 pt-4 text-sm leading-7 text-tertiary">{item.answer}</div> : null}
        </div>
      ))}
    </div>
  );
}
