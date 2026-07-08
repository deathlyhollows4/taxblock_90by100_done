"use client";

import { useState } from "react";
import { Button } from "./Button";

export type Audience = {
  label: string;
  title: string;
  body: string;
};

export function AudienceTabs({ items }: { items: Audience[] }) {
  const [active, setActive] = useState(0);
  const selected = items[active];

  return (
    <>
      <div className="reveal mx-auto mb-10 flex max-w-xl justify-center gap-3 overflow-x-auto pb-1">
        {items.map((item, index) => (
          <button
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
              index === active
                ? "scale-105 bg-brand text-white shadow-lg shadow-blue/20"
                : "border border-line text-tertiary hover:border-strongLine hover:text-primary"
            }`}
            key={item.label}
            onClick={() => setActive(index)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="reveal reveal-scale glass group relative mx-auto max-w-3xl overflow-hidden rounded-2xl p-6 text-left sm:p-8 md:p-12">
        <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/5" />
        <h3 className="text-2xl font-semibold text-primary">{selected.title}</h3>
        <p className="mt-4 max-w-2xl text-base leading-7 text-tertiary">{selected.body}</p>
        <Button className="mt-8" href="/services">
          Get Started →
        </Button>
      </div>
    </>
  );
}
