import Link from "next/link";
import type { CSSProperties } from "react";
import { Button } from "./Button";

export type ServiceCardData = {
  title: string;
  category: string;
  description: string;
  price: string;
  href: string;
  proof?: string;
  turnaround?: string;
  features?: string[];
};

const categoryMetaByLabel: Record<string, { accent: string; label: string }> = {
  "Income Tax": { accent: "#00c3e3", label: "ITR" },
  GST: { accent: "#73bfdb", label: "GST" },
  "Business Compliance": { accent: "#537ef4", label: "BIZ" },
  "International Tax": { accent: "#8fb2ff", label: "INT" }
};

function getCategoryMeta(category: string) {
  return categoryMetaByLabel[category] ?? { accent: "#00c3e3", label: category.slice(0, 3).toUpperCase() };
}

export function ServiceCard({ service }: { service: ServiceCardData }) {
  const featurePreview = service.features?.slice(0, 2) ?? [];
  const categoryMeta = getCategoryMeta(service.category);

  return (
    <Link
      aria-label={`View ${service.title} plans`}
      className="service-card reveal reveal-pop focus-ring group flex h-full min-h-[19rem] flex-col overflow-hidden rounded-2xl border border-line p-6 shadow-card transition duration-300 hover:border-strongLine motion-safe:hover:-translate-y-1"
      href={service.href}
      style={{ "--service-accent": categoryMeta.accent } as CSSProperties}
    >
      <span className="service-card-accent" />
      <span className="flex items-start justify-between gap-3">
        <span className="flex min-w-0 items-center gap-3">
          <span className="service-card-icon" aria-hidden>
            {categoryMeta.label}
          </span>
          <span className="inline-flex min-w-0 rounded-full bg-blue/10 px-3 py-1 text-xs font-medium text-cyan">
            {service.category}
          </span>
        </span>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-ink/80 text-sm text-cyan transition duration-300 group-hover:border-cyan/45 group-hover:bg-blue/15 motion-safe:group-hover:translate-x-0.5">
          →
        </span>
      </span>
      <h3 className="mt-5 text-xl font-semibold leading-snug text-primary transition-colors duration-300 group-hover:text-cyan">
        {service.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-tertiary">{service.description}</p>
      {featurePreview.length ? (
        <ul className="mt-5 space-y-2 text-sm text-secondary">
          {featurePreview.map((feature) => (
            <li className="flex gap-2" key={feature}>
              <span className="mt-0.5 text-cyan">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <span className="mt-auto block pt-6">
        <span className="block rounded-xl border border-line bg-ink/70 px-4 py-3 transition duration-300 group-hover:border-blue/30 group-hover:bg-blue/10">
          <span className="block text-xs font-medium text-muted">Starting at</span>
          <span className="brand-text mt-1 block text-xl font-bold">{service.price}</span>
        </span>
        <span className="mt-4 flex items-center justify-between gap-3 text-sm font-medium text-cyan">
          <span>{service.turnaround ?? service.proof ?? "Plans, inclusions and checklist"}</span>
          <span className="transition-transform duration-300 motion-safe:group-hover:translate-x-1">View</span>
        </span>
      </span>
    </Link>
  );
}

export type Plan = {
  id?: string;
  name: string;
  description: string;
  price: string;
  cadence: string;
  features: string[];
  excludedFeatures?: string[];
  featured?: boolean;
};

export function PricingGrid({ plans }: { plans: Plan[] }) {
  return (
    <div className="reveal-stagger grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {plans.map((plan) => (
        <article
          className={`reveal reveal-scale rounded-2xl border p-5 transition duration-300 motion-safe:hover:-translate-y-1 ${
            plan.featured
              ? "border-blue/40 bg-blue/10 shadow-glow"
              : "border-line bg-panel hover:border-blue/35"
          }`}
          key={plan.name}
        >
          {plan.featured ? (
            <span className="mb-4 inline-flex rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-blue/20">
              Recommended
            </span>
          ) : null}
          <h3 className="text-lg font-semibold text-primary">{plan.name}</h3>
          <p className="mt-3 min-h-14 text-sm leading-6 text-tertiary">{plan.description}</p>
          <div className="mt-5 flex items-baseline gap-2">
            <span className={plan.featured ? "brand-text text-3xl font-bold" : "text-3xl font-bold text-primary"}>
              {plan.price}
            </span>
            <span className="text-sm text-muted">{plan.cadence}</span>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-secondary">
            {plan.features.map((feature) => (
              <li className="flex gap-2" key={feature}>
                <span className="mt-0.5 text-cyan">✓</span>
                <span>{feature}</span>
              </li>
            ))}
            {plan.excludedFeatures?.map((feature) => (
              <li className="flex gap-2 text-muted line-through" key={feature}>
                <span className="mt-0.5">×</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function OrderSummary({
  title,
  plan,
  subtotal,
  tax,
  total,
  note
}: {
  title: string;
  plan: string;
  subtotal: string;
  tax: string;
  total: string;
  note: string;
}) {
  return (
    <aside className="reveal reveal-scale glass sticky top-24 rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-primary">Order Summary</h3>
      <div className="mt-5 rounded-xl border border-line bg-blue/10 p-4">
        <p className="text-sm text-muted">{title}</p>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span>Plan</span>
          <span className="font-semibold text-primary">{plan}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span>Billing</span>
          <span className="text-secondary">one time</span>
        </div>
      </div>
      <Button className="mt-4 w-full" variant="secondary">
        Apply
      </Button>
      <div className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
        <div className="flex justify-between">
          <span className="text-muted">Subtotal</span>
          <span>{subtotal}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted">IGST (18%)</span>
          <span>{tax}</span>
        </div>
        <div className="flex justify-between text-lg font-bold text-primary">
          <span>Total</span>
          <span>{total}</span>
        </div>
      </div>
      <Button className="mt-6 w-full">Sign in & continue</Button>
      <p className="mt-4 text-sm leading-6 text-muted">{note}</p>
    </aside>
  );
}
