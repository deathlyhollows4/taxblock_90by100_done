"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { trackConversionEvent } from "@/lib/conversions";
import type { Plan } from "./Cards";

function rupeeToNumber(value: string) {
  return Number(value.replace(/[₹,]/g, "")) || 0;
}

export function PlanSelector({ plans }: { plans: Plan[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planFromUrl = searchParams.get("plan");
  const urlPlanIndex = plans.findIndex((plan) => plan.id === planFromUrl);
  const [active, setActive] = useState(0);
  const selectedIndex = urlPlanIndex >= 0 ? urlPlanIndex : active;
  const selected = plans[selectedIndex];
  const totals = useMemo(() => {
    const subtotal = rupeeToNumber(selected.price);
    const tax = Math.round(subtotal * 0.18);
    return { subtotal, tax, total: subtotal + tax };
  }, [selected.price]);
  const money = (value: number) => `₹${value.toLocaleString("en-IN")}`;
  const planUrl = (plan: Plan) => `/services/assisted-itr-filing?plan=${encodeURIComponent(plan.id ?? plan.name)}`;
  const selectedPlanUrl = planUrl(selected);
  const contactHref = `${selectedPlanUrl}#service-lead-form`;
  const whatsappHref = `https://wa.me/919890080008?text=${encodeURIComponent(`Hi Taxblock, I need help choosing the ${selected.name} plan for assisted ITR filing.`)}`;

  const handlePlanSelect = (index: number) => {
    const plan = plans[index];

    setActive(index);
    trackConversionEvent("plan_select", {
      service: "assisted_itr_filing",
      plan_id: plan.id ?? plan.name,
      plan_name: plan.name,
      plan_price: rupeeToNumber(plan.price)
    });
    router.push(planUrl(plan), { scroll: false });
  };

  return (
    <div className="grid w-full min-w-0 max-w-none gap-8 overflow-x-hidden">
      <div className="min-w-0 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-xl font-bold text-primary">Choose a Plan</h2>
          <p className="text-sm text-muted">{plans.length} filing options</p>
        </div>
        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 min-[1800px]:grid-cols-4">
          {plans.map((plan, index) => (
            <button
              aria-label={`Select ${plan.name} plan`}
              aria-pressed={index === selectedIndex}
              className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border p-4 text-left shadow-card transition-all duration-300 sm:min-h-[22rem] md:p-6 ${
                index === selectedIndex
                  ? "border-blue/50 bg-blue/10 shadow-glow"
                  : "border-line bg-panel hover:border-blue/35 hover:shadow-lg hover:shadow-blue/10"
              }`}
              data-plan-name={plan.name}
              key={plan.name}
              onClick={() => handlePlanSelect(index)}
              type="button"
            >
              <span
                className={`absolute inset-x-0 top-0 h-1 ${
                  index === selectedIndex ? "bg-brand" : "bg-line transition-colors duration-300 group-hover:bg-blue/40"
                }`}
              />
              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-snug text-primary [overflow-wrap:anywhere] md:text-lg">
                    {plan.name}
                  </h3>
                  {plan.featured ? (
                    <span className="mt-2 inline-flex rounded-full bg-brand px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg shadow-blue/20 md:px-3 md:text-xs">
                      Recommended
                    </span>
                  ) : null}
                </div>
                <span
                  className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border text-sm transition-colors ${
                    index === selectedIndex
                      ? "border-cyan/50 bg-cyan/15 text-cyan"
                      : "border-line bg-ink/70 text-muted group-hover:border-blue/40 group-hover:text-cyan"
                  }`}
                  aria-hidden
                >
                  {index === selectedIndex ? "✓" : "○"}
                </span>
              </div>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-cyan md:mt-4 md:text-xs">
                Ideal for
              </p>
              <p className="mt-1.5 text-[13px] leading-5 text-tertiary [overflow-wrap:anywhere] md:mt-2 md:text-sm md:leading-6">
                {plan.description}
              </p>
              <div className="mt-4 rounded-xl border border-line bg-ink/70 px-3.5 py-2.5 md:mt-5 md:px-4 md:py-3">
                <span className="flex min-w-0 flex-wrap items-baseline gap-x-1 gap-y-0.5">
                  <span className="brand-text text-2xl font-bold leading-none md:text-3xl">{plan.price}</span>
                  <span className="text-sm font-normal text-muted">{plan.cadence}</span>
                </span>
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-muted md:mt-5 md:text-xs">
                Includes
              </p>
              <ul className="mt-2 space-y-1.5 text-[13px] leading-5 text-secondary md:mt-3 md:space-y-2 md:text-sm md:leading-6">
                {plan.features.map((feature) => (
                  <li className="flex gap-2" key={feature}>
                    <span className="mt-0.5 shrink-0 text-cyan">✓</span>
                    <span className="min-w-0 [overflow-wrap:anywhere]">{feature}</span>
                  </li>
                ))}
              </ul>
              {plan.excludedFeatures?.length ? (
                <div className="mt-auto pt-4 md:pt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted md:text-xs">Not included</p>
                  <p className="mt-1.5 text-xs leading-5 text-muted line-through decoration-muted/70 [overflow-wrap:anywhere] md:text-sm md:leading-6">
                    {plan.excludedFeatures.join(", ")}
                  </p>
                </div>
              ) : null}
            </button>
          ))}
        </div>
      </div>
      <aside className="glass w-full min-w-0 self-start rounded-2xl p-5 md:p-6">
        <h3 className="text-lg font-semibold text-primary">Order Summary</h3>
        <div className="mt-5 grid gap-4 text-sm md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.7fr)]">
          <div className="space-y-3">
            <p className="text-muted">Assisted ITR Filing</p>
            <div className="flex min-w-0 items-center justify-between gap-4 border-t border-line pt-3">
              <span>Plan</span>
              <span className="min-w-0 text-right font-semibold text-primary [overflow-wrap:anywhere]">{selected.name}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Billing</span>
              <span className="text-secondary">one time</span>
            </div>
          </div>
          <div className="space-y-4">
            <label className="block text-sm text-secondary">
              Coupon code
              <div className="mt-2 flex min-w-0 gap-2">
                <input
                  className="min-w-0 flex-1 rounded-lg border border-line bg-ink px-3 py-2 text-primary outline-none focus:border-cyan"
                  placeholder="Coupon code"
                />
                <button
                  className="shrink-0 rounded-lg border border-line bg-blue/10 px-4 text-sm font-semibold text-cyan disabled:opacity-60"
                  disabled
                  type="button"
                >
                  Apply
                </button>
              </div>
            </label>
            <div className="space-y-3 border-t border-line pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-muted">Subtotal</span>
                <span>{money(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted">IGST (18%)</span>
                <span>{money(totals.tax)}</span>
              </div>
              <div className="flex justify-between gap-4 text-lg font-bold text-primary">
                <span>Total</span>
                <span>{money(totals.total)}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 space-y-3 border-t border-line pt-5">
          <Link
            className="focus-ring inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-2.5 text-center text-sm font-semibold text-white shadow-lg shadow-blue/20 transition-all duration-300 hover:scale-[1.03] hover:shadow-glow active:scale-[0.98]"
            href={contactHref}
          >
            Request review for this plan
          </Link>
          <Link
            className="focus-ring inline-flex w-full items-center justify-center rounded-full border border-line bg-panel px-5 py-2.5 text-center text-sm font-semibold text-secondary transition-all duration-300 hover:border-blue/50 hover:bg-blue/10 hover:text-cyan"
            href="tel:+919890080008"
          >
            Call +91-9890080008
          </Link>
          <Link
            className="focus-ring inline-flex w-full items-center justify-center rounded-full border border-line bg-panel px-5 py-2.5 text-center text-sm font-semibold text-secondary transition-all duration-300 hover:border-blue/50 hover:bg-blue/10 hover:text-cyan"
            href={whatsappHref}
          >
            WhatsApp plan help
          </Link>
        </div>
        <div className="mt-4 border-t border-line pt-4 text-sm leading-6 text-muted">
          <p>Scope confirmation happens before account access or payment is activated for this plan.</p>
        </div>
      </aside>
    </div>
  );
}
