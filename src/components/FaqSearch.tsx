"use client";

import { useMemo, useState } from "react";
import { Accordion, type FaqItem } from "./Accordion";

export function FaqSearch({ items }: { items: FaqItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(items.map((item) => item.category ?? "General")))], [items]);
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const categoryMatch = category === "All" || (item.category ?? "General") === category;
      const textMatch =
        !needle ||
        item.question.toLowerCase().includes(needle) ||
        item.answer.toLowerCase().includes(needle);
      return categoryMatch && textMatch;
    });
  }, [category, items, query]);
  const curatedDefault = filtered.slice(0, category === "All" && !query.trim() ? 12 : filtered.length);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <form className="flex max-w-full gap-2" onSubmit={(event) => event.preventDefault()}>
          <label className="sr-only" htmlFor="faq-search">
            Search
          </label>
          <input
            className="w-64 max-w-[calc(100vw-7.5rem)] rounded-lg border border-line bg-panel px-4 py-2 text-sm text-primary outline-none transition placeholder:text-muted focus:border-blue"
            id="faq-search"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search questions..."
            value={query}
          />
          <button className="rounded-lg bg-blue px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan" type="submit">
            Search
          </button>
        </form>
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              aria-pressed={item === category}
              className={`rounded-full px-3 py-1 text-sm font-medium transition ${
                item === category ? "bg-blue text-white" : "border border-line text-tertiary hover:text-primary"
              }`}
              key={item}
              onClick={() => setCategory(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="mb-6 rounded-2xl border border-line bg-panel/70 p-4 text-sm leading-6 text-tertiary">
        Search terms that work well here: <span className="text-primary">privacy</span>, <span className="text-primary">refund</span>,{" "}
        <span className="text-primary">documents</span>, <span className="text-primary">pricing</span>,{" "}
        <span className="text-primary">GST</span>, <span className="text-primary">bookkeeping</span>,{" "}
        <span className="text-primary">notice</span>, and <span className="text-primary">foreign asset</span>.
      </div>
      <h2 className="mb-4 text-xl font-bold text-primary">{category === "All" ? "General" : category}</h2>
      <Accordion
        itemProps={{ "data-faq-result": "true" }}
        items={curatedDefault.length ? curatedDefault : [{ question: "No results found", answer: "Try another search term." }]}
      />
    </>
  );
}
