"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ServiceCard } from "./Cards";
import type { ServiceCardData } from "./Cards";

const categorySlugByLabel: Record<string, string> = {
  "Income Tax": "income-tax",
  "US Tax": "us-tax",
  "Business Compliance": "business-compliance",
  "International Tax": "international-tax"
};

type ServiceCatalogProps = {
  services: ServiceCardData[];
  compact?: boolean;
  categories?: string[];
  syncCategoryUrl?: boolean;
};

type ServiceCatalogContentProps = {
  active: string;
  categories: string[];
  compact: boolean;
  onCategoryChange: (category: string) => void;
  services: ServiceCardData[];
};

function getCategorySlug(category: string) {
  return categorySlugByLabel[category] ?? category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getCategoryFromSlug(slug: string | null, categories: string[]) {
  if (!slug) return categories[0];

  return categories.find((category) => getCategorySlug(category) === slug) ?? categories[0];
}

function useServiceCategories(services: ServiceCardData[], suppliedCategories?: string[]) {
  return useMemo(
    () => {
      const serviceCategories = services.map((service) => service.category);
      return Array.from(new Set([...(suppliedCategories ?? ["Popular Services"]), ...serviceCategories]));
    },
    [services, suppliedCategories]
  );
}

function ServiceCatalogContent({
  active,
  categories,
  compact,
  onCategoryChange,
  services
}: ServiceCatalogContentProps) {
  const visible = active === "Popular Services" ? (compact ? services.slice(0, 4) : services) : services.filter((service) => service.category === active);
  const resultLabel = `${visible.length} ${visible.length === 1 ? "service" : "services"}`;

  return (
    <div className={compact ? "service-catalog service-catalog-compact" : "service-catalog"}>
      <div
        aria-label="Filter services by category"
        className="service-category-strip reveal mb-6"
      >
        {categories.map((category) => (
          <button
            aria-pressed={active === category}
            className={`service-category-pill focus-ring ${
              active === category
                ? "service-category-pill-active shadow-glow motion-safe:sm:scale-[1.04]"
                : "border border-line bg-panel/40 text-tertiary hover:border-strongLine hover:bg-blue/10 hover:text-primary"
            }`}
            data-category={category}
            key={category}
            onClick={() => onCategoryChange(category)}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>
      <div className="reveal mb-5 flex min-h-8 flex-wrap items-center justify-between gap-3 text-sm text-muted sm:mb-6">
        <span>
          Showing <span className="font-semibold text-secondary">{resultLabel}</span>
        </span>
        <span className="rounded-full border border-line bg-panel px-3 py-1 text-xs text-cyan">
          {compact && active === "Popular Services" ? "Homepage preview" : active}
        </span>
      </div>
      <div
        className={`fade-in-content reveal-stagger grid gap-4 sm:gap-5 ${compact ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 xl:grid-cols-3"}`}
        key={active}
      >
        {visible.length ? (
          visible.map((service) => <ServiceCard key={service.title} service={service} />)
        ) : (
          <div className="reveal rounded-2xl border border-line bg-panel p-6 text-sm text-tertiary">
            No services available in this category yet.
          </div>
        )}
      </div>
    </div>
  );
}

function SyncedServiceCatalog({
  services,
  compact = false,
  categories: suppliedCategories
}: ServiceCatalogProps) {
  const categories = useServiceCategories(services, suppliedCategories);
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = getCategoryFromSlug(searchParams.get("category"), categories);

  function handleCategoryChange(category: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (category === "Popular Services") {
      params.delete("category");
    } else {
      params.set("category", getCategorySlug(category));
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return <ServiceCatalogContent active={active} categories={categories} compact={compact} onCategoryChange={handleCategoryChange} services={services} />;
}

function LocalServiceCatalog({
  services,
  compact = false,
  categories: suppliedCategories
}: ServiceCatalogProps) {
  const categories = useServiceCategories(services, suppliedCategories);
  const [active, setActive] = useState(categories[0]);

  return <ServiceCatalogContent active={active} categories={categories} compact={compact} onCategoryChange={setActive} services={services} />;
}

export function ServiceCatalog({ syncCategoryUrl = false, ...props }: ServiceCatalogProps) {
  return syncCategoryUrl ? <SyncedServiceCatalog {...props} /> : <LocalServiceCatalog {...props} />;
}
