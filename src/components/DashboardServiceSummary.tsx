"use client";

import { useSearchParams } from "next/navigation";

function humanizeService(value?: string | null) {
  if (value === "assisted-itr-filing") return "Assisted ITR Filing";
  if (value === "self-itr-filing") return "Self ITR Filing";
  return value ? humanizeValue(value) : undefined;
}

function humanizeValue(value: string) {
  return value
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function DashboardServiceSummary() {
  const searchParams = useSearchParams();
  const serviceName = humanizeService(searchParams.get("service"));
  const plan = searchParams.get("plan");
  const planName = plan ? humanizeValue(plan) : undefined;

  if (!serviceName && !planName) return null;

  return (
    <div className="reveal reveal-scale glass mb-6 rounded-2xl p-6">
      <p className="text-sm font-medium text-cyan">Preview selection</p>
      <h2 className="mt-2 text-2xl font-bold text-primary">{serviceName ?? "Selected Taxblock Service"}</h2>
      <p className="mt-3 text-sm leading-7 text-tertiary">
        {planName
          ? `This static dashboard preview received the ${planName} plan from the return URL.`
          : "This static dashboard preview received the selected service from the return URL."}
      </p>
      <div className="mt-5 flex flex-wrap gap-3 text-sm">
        {planName ? <span className="rounded-full border border-line px-3 py-1 text-secondary">Plan: {planName}</span> : null}
        <span className="rounded-full border border-line px-3 py-1 text-secondary">No order created</span>
        <span className="rounded-full border border-line px-3 py-1 text-secondary">No document workspace is live</span>
      </div>
    </div>
  );
}
