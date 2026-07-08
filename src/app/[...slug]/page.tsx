import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { Button } from "@/components/Button";
import { BlogBrowser, type BlogPost } from "@/components/BlogBrowser";
import { CareerApplicationForm } from "@/components/CareerApplicationForm";
import { DashboardServiceSummary } from "@/components/DashboardServiceSummary";
import { FaqSearch } from "@/components/FaqSearch";
import { PlanSelector } from "@/components/PlanSelector";
import { ContactForm } from "@/components/ContactForm";
import { ServiceLeadForm } from "@/components/ServiceLeadForm";
import { Section, SectionHeading } from "@/components/Section";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import {
  aboutCards,
  assistedPlans,
  faqItems,
  legalPages,
  paidServiceLandingSlugs,
  routes,
  serviceDetailContent,
  selfPlans,
  services,
  siteDescription,
  type LegalKey
} from "@/lib/content";

const blogTopics = [
  "All",
  "Income Tax",
  "Commercial",
  "Food Industry",
  "Sales",
  "Corporate",
  "Beneficial",
  "Laws",
  "GST",
  "Company Law",
  "U.S. Taxation",
  "Company Incorporation"
];

const blogCoverImages = {
  foreignAssets: "/blog-covers/foreign-assets-foreign-income.svg",
  itrAy2026: "/blog-covers/itr-ay-2026-27.svg"
} as const;

const blogPosts: BlogPost[] = [
  {
    category: "Income Tax",
    title: "Foreign Assets and Foreign Income: One Tax Filing Mistake I Often See Among MNC Employees",
    excerpt:
      "Many MNC employees receive RSUs, ESOPs or shares of their foreign parent company but are unaware of the additional tax reporting requirements in India. From foreign asset disclosure and overseas dividends to capital gains and Foreign Tax Credit (FTC), a simple salary return can quickly become complex. In this article, I share a common tax filing scenario and explain what corporate employees should check before filing their Income Tax Return.",
    author: "Amit Khaire",
    date: "7/3/2026",
    href: "/blog/foreign-assets-and-foreign-income-one-tax-filing-mistake-i-often-see-among-mnc-employees",
    image: blogCoverImages.foreignAssets,
    views: "238 views",
    body: [
      "Many MNC employees still treat their return as a simple salary filing even after RSUs, ESOPs, foreign shares, dividends, or share sales have entered their tax profile.",
      "A Form 16 may include the RSU perquisite, but it does not automatically complete every reporting requirement. Foreign asset disclosure, foreign dividend income, Foreign Tax Credit, and capital gains may still need a separate review.",
      "Taxblock reviews Form 16, employee stock statements, foreign broker reports, dividend details, foreign tax withholding, and sale transactions before preparing the return."
    ]
  },
  {
    category: "Income Tax",
    title: "Which ITR Form Should You Choose for AY 2026-27",
    excerpt:
      "Confused about ITR-1, ITR-2, ITR-3, or ITR-4? Learn which income tax return form applies to you for AY 2026-27 and avoid filing mistakes.",
    author: "Amit Khaire",
    date: "6/16/2026",
    href: "/blog/which-itr-form-should-you-choose-for-ay-2026-27-complete-guide",
    image: blogCoverImages.itrAy2026,
    views: "2006 views"
  },
  {
    category: "Income Tax",
    title: "How Your Decisions Will Shape Your Tax in 2026",
    author: "Taxblock Professional Services Pvt. Ltd.",
    date: "3/27/2026",
    href: "/blog/how-your-decisions-will-shape-your-tax-in-2026",
    views: "20 views"
  },
  {
    category: "Income Tax",
    title: "Income Tax Act 2025: What Will Actually Change for You from April 2026",
    author: "Taxblock Professional Services Pvt. Ltd.",
    date: "3/26/2026",
    href: "/blog/income-tax-act-2025-what-will-actually-change-for-you-from-april-2026",
    views: "17 views"
  },
  {
    category: "Sales",
    title: "Beware of these 3 Post-Student Loan Payoff Expenses!",
    author: "Taxblock India Pvt. Ltd.",
    date: "9/20/2023",
    href: "/blog/beware-of-these-3-post-student-loan-payoff-expenses"
  },
  {
    category: "Beneficial",
    title: "10 Tips on Creating a Stable Financial Future",
    author: "Taxblock India Pvt. Ltd.",
    date: "9/20/2023",
    href: "/blog/10-tips-on-creating-a-stable-financial-future"
  },
  {
    category: "Beneficial",
    title: "Bad Debt vs. Good Debt",
    author: "Taxblock",
    date: "9/20/2023",
    href: "/blog/bad-debt-vs-good-debt"
  },
  {
    category: "Income Tax",
    title: "TDS under Section 194J of the Income Tax Act",
    author: "Taxblock",
    date: "9/20/2023",
    href: "/blog/tds-under-section-194j-of-the-income-tax-act",
    views: "23 views"
  },
  {
    category: "Beneficial",
    title: "Choosing Between Individual and Family Health Insurance",
    author: "Taxblock India Pvt. Ltd.",
    date: "9/20/2023",
    href: "/blog/choosing-between-individual-and-family-health-insurance-2"
  },
  {
    category: "Beneficial",
    title: "Choosing Between Individual and Family Health Insurance",
    author: "Taxblock India Pvt. Ltd.",
    date: "9/20/2023",
    href: "/blog/choosing-between-individual-and-family-health-insurance"
  },
  {
    category: "Sales",
    title: "All about Sales Tax!",
    author: "Taxblock India Pvt. Ltd.",
    date: "9/20/2023",
    href: "/blog/all-about-sales-tax"
  },
  {
    category: "Income Tax",
    title: "Gifts and Taxation: What You Need to Know",
    author: "Taxblock India Pvt. Ltd.",
    date: "9/20/2023",
    href: "/blog/gifts-and-taxation-what-you-need-to-know"
  },
  {
    category: "Income Tax",
    title: "Freelancing and Taxation",
    author: "Taxblock India Pvt. Ltd.",
    date: "9/20/2023",
    href: "/blog/freelancing-and-taxation"
  }
];

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

const blogRoutes = blogPosts
  .map((post) => post.href)
  .filter((href): href is string => Boolean(href?.startsWith("/blog/")));

const routeAliases = ["/about-us", "/contact-us"];
const serviceDetails = Object.values(serviceDetailContent);
const serviceDetailRoutes = serviceDetails.map((service) => `/services/${service.slug}`);
const serviceCards = services.map((service) => {
  const detail = serviceDetails.find((item) => item.title === service.title);

  return detail
    ? {
        ...service,
        href: `/services/${detail.slug}`,
        proof: detail.proofPoints[0],
        features: detail.inclusions.slice(0, 2)
      }
    : service;
});
const staticRoutes = Array.from(new Set([...routes, ...routeAliases, ...serviceDetailRoutes, ...blogRoutes]));

type ServiceDetail = (typeof serviceDetails)[number];
type EnhancedServiceDetail = ServiceDetail & {
  conciseInclusions?: string[];
  nextSteps?: string[];
  supportProof?: string[];
  decisionPoints?: string[];
};

const servicePathways = [
  {
    title: "File or revise an income tax return",
    documents: "Form 16, AIS, capital gains statements, prior ITR details, and any notice or mismatch context.",
    signal: "Go here if you need assisted filing, self filing, or correction support before or after submission.",
    href: "/services/assisted-itr-filing",
    links: [
      ["Assisted ITR Filing", "/services/assisted-itr-filing"],
      ["Self ITR Filing", "/services/self-itr-filing"],
      ["Notice & Return Revision", "/services/notice-revision"]
    ]
  },
  {
    title: "Keep business compliance moving",
    documents: "GST sales and purchase data, books, bank reconciliations, expense records, and audit-period ledgers.",
    signal: "Go here if monthly filing, cleanup, reconciliations, or audit-readiness work is blocking the next return cycle.",
    href: "/services/gst-return-filing",
    links: [
      ["GST Return Filing", "/services/gst-return-filing"],
      ["Bookkeeping & Accounting", "/services/bookkeeping-accounting"],
      ["Tax Audit & Business Audit", "/services/tax-audit-business-audit"]
    ]
  },
  {
    title: "Handle foreign asset or NRI complexity",
    documents: "Foreign salary details, overseas account or broker statements, dividend records, RSU or ESOP statements, and FTC support.",
    signal: "Go here if residency, foreign assets, overseas income, or India-US coordination affects the filing path.",
    href: "/services/nri-foreign-asset-us-tax",
    links: [["NRI, Foreign Asset & US Tax", "/services/nri-foreign-asset-us-tax"]]
  }
];

const serviceDecisionPoints = [
  "Choose by the tax event first: return filing, GST period, books cleanup, audit support, notice response, or cross-border disclosure.",
  "Use assisted support when portal records, AIS, GST data, or foreign asset documents do not match your own records.",
  "Start from the checklist on each service page so scope, pricing, and next steps are confirmed against actual documents."
];

function serviceBySlug(slug: string) {
  return serviceDetails.find((service) => service.slug === slug);
}

function getConciseInclusions(service: ServiceDetail) {
  const enhanced = service as EnhancedServiceDetail;
  return enhanced.conciseInclusions?.length ? enhanced.conciseInclusions : service.inclusions.slice(0, 4);
}

function getServiceNextSteps(service: ServiceDetail) {
  if (service.timeline.length >= 3) {
    return service.timeline.slice(0, 3).map((step) => `${step.title}: ${step.body}`);
  }

  return service.processSteps.slice(0, 3).map((step) => `${step.title}: ${step.body}`);
}

function getSupportProof(service: ServiceDetail) {
  const enhanced = service as EnhancedServiceDetail;
  return enhanced.supportProof?.length ? enhanced.supportProof : service.proofPoints.slice(0, 3);
}

const serviceIndexFaqs = serviceDetails
  .flatMap((service) => service.faqs.slice(0, 1).map((faq) => ({ ...faq, serviceTitle: service.title })))
  .slice(0, 4);

const serviceMetadata: Record<string, { title: string; description: string }> = {
  "/services/assisted-itr-filing": {
    title: "Assisted ITR Filing | Taxblock",
    description: "Expert-assisted ITR filing with document review, regime comparison, return preparation support, checklist, pricing and FAQs."
  },
  "/services/self-itr-filing": {
    title: "Self ITR Filing | Taxblock",
    description: "Guided self-service ITR filing with structured inputs, tax computation support, clear scope, checklist, pricing and FAQs."
  },
  "/services/gst-return-filing": {
    title: "GST Return Filing | Taxblock",
    description: "GST return filing support with invoice review, ITC reconciliation, liability checks, document checklist, pricing and FAQs."
  },
  "/services/bookkeeping-accounting": {
    title: "Bookkeeping & Accounting | Taxblock",
    description: "Monthly bookkeeping and accounting support for clean books, reconciliations, GST-ready records, pricing and document checklist."
  },
  "/services/tax-audit-business-audit": {
    title: "Tax Audit & Business Audit | Taxblock",
    description: "Tax audit and business audit support with books review, reconciliations, Form 3CD inputs, checklist, pricing and FAQs."
  },
  "/services/notice-revision": {
    title: "Notice & Return Revision | Taxblock",
    description: "Income-tax notice and return revision support with issue review, AIS and TDS checks, response scope, pricing and FAQs."
  },
  "/services/nri-foreign-asset-us-tax": {
    title: "NRI, Foreign Asset & US Tax | Taxblock",
    description: "Cross-border tax support for NRIs, foreign assets, RSUs, FTC and US tax coordination with checklist, pricing and FAQs."
  }
};

export const dynamicParams = false;

export function generateStaticParams() {
  return staticRoutes
    .filter((route) => route !== "/")
    .map((route) => ({ slug: route.replace(/^\//, "").split("/") }));
}

function slugToPath(slug: string[]) {
  return `/${slug.join("/")}`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const path = slugToPath((await params).slug);
  const blogPost = blogPosts.find((post) => post.href === path);
  if (path === "/tools") {
    return {
      title: "Tax Tools Preview | Taxblock",
      description: "Taxblock tools preview. Use service pages or contact Taxblock for current filing and compliance support.",
      robots: { index: false, follow: true },
      alternates: { canonical: "https://taxblock.in/tools" }
    };
  }
  const titleMap: Record<string, string> = {
    "/services": "Our Services | Taxblock",
    "/about": "About Us | Taxblock",
    "/about-us": "About Us | Taxblock",
    "/contact": "Contact Us | Taxblock",
    "/contact-us": "Contact Us | Taxblock",
    "/faq": "Frequently Asked Questions | Taxblock",
    "/blogs": "Blogs | Taxblock",
    "/careers": "Careers | Taxblock",
    "/privacy": "Privacy Policy | Taxblock",
    "/terms": "Terms and Conditions | Taxblock",
    "/refund-policy": "Refund & Cancellation Policy | Taxblock",
    "/login": "Login | Taxblock",
    "/register": "Create Account | Taxblock",
    "/dashboard": "Dashboard | Taxblock"
  };
  const title = blogPost ? `${blogPost.title} | Taxblock Blog` : serviceMetadata[path]?.title ?? titleMap[path] ?? "Taxblock";
  const description = blogPost?.excerpt ?? serviceMetadata[path]?.description ?? siteDescription;
  const isPreviewPath = path === "/login" || path === "/register" || path === "/dashboard";

  return {
    title,
    description,
    alternates: {
      canonical: `https://taxblock.in${path}`
    },
    robots: isPreviewPath
      ? {
          index: false,
          follow: false
        }
      : {
          index: true,
          follow: true
        },
    openGraph: {
      title,
      description,
      url: `https://taxblock.in${path}`,
      images: [blogPost?.image ?? "/taxblock-logo.png"]
    }
  };
}

export default async function DynamicPage({ params }: PageProps) {
  const path = slugToPath((await params).slug);
  const serviceDetail = serviceDetails.find((service) => `/services/${service.slug}` === path);

  if (path === "/services") return <ServicesPage />;
  if (serviceDetail) return <ServiceDetailPage service={serviceDetail} />;
  if (path === "/about" || path === "/about-us") return <AboutPage />;
  if (path === "/contact" || path === "/contact-us") return <ContactPage />;
  if (path === "/faq") return <FaqPage />;
  if (path === "/tools") return <ToolsPage />;
  if (path === "/blogs") return <BlogsPage />;
  if (path.startsWith("/blog/")) {
    const post = blogPosts.find((item) => item.href === path);
    if (post) return <BlogDetailPage post={post} />;
  }
  if (path === "/careers") return <CareersPage />;
  if (path === "/privacy") return <LegalPage pageKey="privacy" />;
  if (path === "/terms") return <LegalPage pageKey="terms" />;
  if (path === "/refund-policy") return <LegalPage pageKey="refund" />;
  if (path === "/login") return <AuthPage mode="login" />;
  if (path === "/register") return <AuthPage mode="register" />;
  if (path === "/dashboard") return <DashboardPage />;

  notFound();
}

function PageHero({
  eyebrow,
  title,
  body,
  variant = "default",
  align = "center",
  badge
}: {
  eyebrow?: string;
  title: string;
  body: string;
  variant?: "default" | "orb" | "faq" | "plain" | "compact";
  align?: "center" | "left";
  badge?: { icon: string; title: string; body: string; side?: "left" | "right" };
}) {
  const isLeft = align === "left" || variant === "faq" || variant === "plain" || variant === "compact";
  const isAnimated = variant === "default" || variant === "orb";
  const sectionClass = variant === "default" ? "bg-soft" : "bg-ink";
  const spacingClass =
    variant === "faq"
      ? "pb-8 pt-32"
      : variant === "plain"
        ? "pb-24 pt-32"
        : variant === "compact"
          ? "pb-0 pt-14"
        : variant === "orb"
          ? "pb-12 pt-24 sm:pt-32"
          : "py-16 sm:py-20";

  return (
    <section className={`relative overflow-hidden ${sectionClass}`}>
      {variant === "orb" ? (
        <div className="inner-hero-aurora" aria-hidden="true">
          <span className="inner-hero-orb-a" />
          <span className="inner-hero-orb-b" />
        </div>
      ) : variant === "default" ? (
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0)_0%,#0a0a0a_115%)]" />
      ) : null}
      {badge ? (
        <div
          className={`float-badge pointer-events-none absolute top-32 hidden rounded-2xl border border-line bg-panel px-5 py-4 shadow-card lg:block ${
            badge.side === "left" ? "left-8" : "right-8"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue/15 text-lg">{badge.icon}</span>
            <div>
              <p className="text-sm font-semibold text-primary">{badge.title}</p>
              <p className="text-xs text-tertiary">{badge.body}</p>
            </div>
          </div>
        </div>
      ) : null}
      <div className={`relative mx-auto max-w-7xl px-4 ${spacingClass} sm:px-6 lg:px-8 ${isLeft ? "text-left" : "text-center"}`}>
        {eyebrow ? (
          <p className={`${isAnimated ? "reveal" : ""} mb-4 inline-flex rounded-full border border-line bg-panel px-4 py-2 text-sm font-medium text-cyan`}>
            {eyebrow}
          </p>
        ) : null}
        <h1 className={`${isAnimated ? "reveal reveal-delay-1" : ""} text-4xl font-extrabold leading-tight text-primary sm:text-5xl`}>
          {variant === "faq" ? (
            <>
              Frequently Asked <span className="brand-text">Questions</span>
            </>
          ) : variant === "orb" && title === "Our Services" ? (
            <>
              Our <span className="brand-text text-gradient-shimmer">Services</span>
            </>
          ) : variant === "orb" && title === "Making tax compliance simple" ? (
            <>
              Making tax compliance <span className="brand-text text-gradient-shimmer">simple</span>
            </>
          ) : (
            title
          )}
        </h1>
        <p className={`${isAnimated ? "reveal reveal-delay-2" : ""} mt-5 max-w-2xl text-base leading-7 text-tertiary sm:text-lg ${isLeft ? "" : "mx-auto"}`}>{body}</p>
      </div>
    </section>
  );
}

function ServicesPage() {
  const featuredProofServices = ["assisted-itr-filing", "gst-return-filing", "nri-foreign-asset-us-tax"]
    .map(serviceBySlug)
    .filter((service): service is ServiceDetail => Boolean(service));

  return (
    <main>
      <PageHero
        eyebrow="Tax & Compliance Services"
        title="Our Services"
        body="Choose the tax, GST, accounting, audit, notice, or cross-border support path that matches your documents and next filing decision."
        variant="compact"
        align="left"
      />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]" data-testid="services-pathway-chooser">
          <div>
            <span className="inline-block rounded-full bg-cyan/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan">
              Start with the outcome
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-primary md:text-4xl">
              High-intent service pathways for common tax decisions.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-tertiary sm:text-base">
              Each path leads to a focused service page with scope, document requirements, pricing notes, proof points, and FAQs before you start.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {servicePathways.map((pathway) => (
                <article className="rounded-2xl border border-line bg-panel p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-strongLine" key={pathway.title}>
                  <h3 className="text-lg font-semibold text-primary">{pathway.title}</h3>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-cyan">Documents needed</p>
                  <p className="mt-1 text-sm leading-6 text-tertiary">{pathway.documents}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-cyan">Go here if</p>
                  <p className="mt-1 text-sm leading-6 text-tertiary">{pathway.signal}</p>
                  <div className="mt-5 space-y-2">
                    {pathway.links.map(([label, href]) => (
                      <Link className="block text-sm font-semibold text-cyan transition-colors hover:text-primary" href={href} key={href}>
                        {label}
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-2xl border border-blue/25 bg-blue/10 p-6">
            <h2 className="text-xl font-bold text-primary">How to choose faster</h2>
            <ol className="mt-5 space-y-4 text-sm leading-6 text-secondary">
              {serviceDecisionPoints.map((point, index) => (
                <li className="flex gap-3" key={point}>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan/15 text-xs font-bold text-cyan">{index + 1}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
            <Button className="mt-6 w-full" href="/contact" variant="secondary">
              Ask which service fits
            </Button>
          </aside>
        </div>
        <div className="mt-10" data-testid="services-catalog-section">
          <SectionHeading
            align="left"
            title="Browse Taxblock services"
            body="Filter the catalog by category, then open the service page for detailed scope, inclusions, documents, and next steps."
          />
          <Suspense fallback={<div className="rounded-2xl border border-line bg-panel p-6 text-sm text-tertiary">Loading services...</div>}>
            <ServiceCatalog
              categories={["Popular Services", "Income Tax", "GST", "Business Compliance", "International Tax"]}
              services={serviceCards}
              syncCategoryUrl
            />
          </Suspense>
        </div>
      </Section>
      <Section tinted>
        <SectionHeading
          title="Document-led support, not generic advice"
          body="Service pages show what is reviewed, what you need to share, and where the limits of the scope sit."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {featuredProofServices.map((service) => (
            <article className="rounded-2xl border border-cyan/25 bg-ink p-6" key={service.slug}>
              <span className="text-xs font-semibold uppercase tracking-wide text-cyan">{service.category}</span>
              <h3 className="mt-3 text-lg font-semibold text-primary">{service.title}</h3>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-secondary">
                {getSupportProof(service).slice(0, 2).map((point) => (
                  <li className="flex gap-3" key={point}>
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link className="mt-5 inline-flex text-sm font-semibold text-cyan transition-colors hover:text-primary" href={`/services/${service.slug}`}>
                Review scope
              </Link>
            </article>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading
          title="Service questions clients ask first"
          body="Quick answers from the detailed service pages before you choose a filing or compliance path."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {serviceIndexFaqs.map((faq) => (
            <article className="rounded-2xl border border-line bg-panel p-6" key={`${faq.serviceTitle}-${faq.question}`}>
              <p className="text-xs font-semibold uppercase tracking-wide text-cyan">{faq.serviceTitle}</p>
              <h3 className="mt-3 text-base font-semibold text-primary">{faq.question}</h3>
              <p className="mt-3 text-sm leading-7 text-tertiary">{faq.answer}</p>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}

function ServiceDetailPage({ service }: { service: (typeof serviceDetails)[number] }) {
  const isAssistedItr = service.slug === serviceDetailContent.assistedItr.slug;
  const isSelfItr = service.slug === serviceDetailContent.selfItr.slug;
  const hasPlanSelection = isAssistedItr || isSelfItr;
  const isPaidLanding = paidServiceLandingSlugs.includes(service.slug as (typeof paidServiceLandingSlugs)[number]);
  const relatedServices = serviceDetails.filter((item) => item.slug !== service.slug).slice(0, 3);
  const authHref = `/login?returnUrl=${encodeURIComponent(`/services/${service.slug}`)}`;
  const registerHref = `/register?returnUrl=${encodeURIComponent(`/services/${service.slug}`)}`;
  const fallbackLeadHref = `/contact?service=${encodeURIComponent(service.slug)}`;
  const planReviewHref = isPaidLanding ? "#service-lead-form" : fallbackLeadHref;
  const callHref = "tel:+919890080008";
  const whatsappHref = `https://wa.me/919890080008?text=${encodeURIComponent(`Hi Taxblock, I need help with ${service.title}.`)}`;
  const conciseInclusions = getConciseInclusions(service);
  const nextSteps = getServiceNextSteps(service);
  const supportProof = getSupportProof(service);
  const paidPageBottomPadding = isPaidLanding
    ? "pb-[calc(6.25rem+env(safe-area-inset-bottom))] md:pb-0"
    : "";

  return (
    <main className={paidPageBottomPadding}>
      <section className="pb-10 pt-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-8">
          <div>
            <span className="inline-block rounded-full bg-blue/10 px-3 py-1 text-xs font-medium text-cyan">{service.category}</span>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight text-primary sm:text-5xl">{service.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-tertiary">{service.summary}</p>
            {isPaidLanding ? (
              <>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="#service-lead-form" size="lg">
                    {service.primaryCta}
                  </Button>
                  <Button href={callHref} size="lg" variant="secondary">
                    {service.secondaryCta}
                  </Button>
                </div>
                <div className="service-evidence-card mt-5 rounded-2xl p-4 text-sm" data-testid="service-prep-card">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-2">
                      <p className="service-card-heading font-semibold">Before you share documents</p>
                      <ul className="service-card-copy space-y-2">
                        {service.proofPoints.slice(0, 2).map((point) => (
                          <li className="flex gap-2" key={point}>
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="service-card-muted max-w-sm text-xs leading-6">{service.disclaimers[0]}</p>
                  </div>
                </div>
                {hasPlanSelection ? (
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                    <Link className="font-semibold text-cyan transition-colors hover:text-primary" href="#plans">
                      Review plans and scope
                    </Link>
                    <span className="text-muted">Pricing depends on documents and filing needs.</span>
                  </div>
                ) : null}
              </>
            ) : hasPlanSelection ? (
              <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
                <Link className="font-semibold text-cyan transition-colors hover:text-primary" href="#plans">
                  Review plans and scope
                </Link>
                <span className="text-muted">Pricing depends on documents and filing needs.</span>
              </div>
            ) : (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={fallbackLeadHref} size="lg">
                  {service.primaryCta}
                </Button>
                <Button href={callHref} size="lg" variant="secondary">
                  {service.secondaryCta}
                </Button>
              </div>
            )}
          </div>
          <aside className="glass h-fit rounded-2xl p-6 lg:sticky lg:top-24">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold uppercase tracking-wide text-cyan">Starting at</p>
                <p
                  className="brand-text service-price-token text-gradient-shimmer mt-2 font-extrabold"
                  data-testid="service-starting-price"
                >
                  {service.startingPrice}
                </p>
              </div>
              <span className="service-category-pill shrink-0 rounded-full border border-line bg-ink px-3 py-1 text-xs font-medium leading-5 text-tertiary">
                {service.category}
              </span>
            </div>
            <p className="mt-4 text-sm leading-7 text-tertiary">{service.pricingNote}</p>
            <div className="mt-6 border-t border-line pt-5">
              <h2 className="text-sm font-semibold text-primary">Included in this scope</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-secondary">
                {conciseInclusions.map((item) => (
                  <li className="flex gap-2" key={item}>
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <h2 className="text-sm font-semibold text-primary">What happens next</h2>
              <ol className="mt-3 space-y-3 text-sm leading-6 text-secondary">
                {nextSteps.map((step, index) => (
                  <li className="flex gap-3" key={step}>
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cyan/15 text-[11px] font-bold text-cyan">{index + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5">
              {isPaidLanding ? (
                <>
                  <p className="rounded-2xl border border-line bg-ink/50 p-4 text-sm leading-6 text-muted">{service.ctaMicrocopy}</p>
                  <ServiceLeadForm
                    compact
                    formName={`${service.slug}_lead`}
                    service={service.slug}
                    title={`Talk to Taxblock about ${service.title}`}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Button className="w-full" href={callHref} variant="secondary">
                      Call
                    </Button>
                    <Button className="w-full" href={whatsappHref} variant="secondary">
                      WhatsApp
                    </Button>
                  </div>
                  <div className="rounded-2xl border border-line bg-ink/50 p-4 text-sm leading-6 text-muted">
                    Already using Taxblock?{" "}
                    <Link className="font-semibold text-cyan transition-colors hover:text-primary" href={authHref}>
                      Sign in
                    </Link>{" "}
                    or{" "}
                    <Link className="font-semibold text-cyan transition-colors hover:text-primary" href={registerHref}>
                      create an account
                    </Link>
                    .
                  </div>
                </>
              ) : hasPlanSelection ? (
                <Button className="w-full" href="#plans" variant="secondary">
                  Compare plans below
                </Button>
              ) : (
                <Button className="w-full" href={fallbackLeadHref}>
                  {service.primaryCta}
                </Button>
              )}
              {isPaidLanding ? null : (
                <>
                  <Button className="w-full" href="/contact" variant={hasPlanSelection ? "ghost" : "secondary"}>
                    {service.secondaryCta}
                  </Button>
                  {hasPlanSelection ? (
                    <Link className="text-center text-sm font-semibold text-cyan transition-colors hover:text-primary" href={authHref}>
                      Start service request
                    </Link>
                  ) : null}
                  <Link className="text-center text-sm font-semibold text-cyan transition-colors hover:text-primary" href="/services">
                    Compare all services
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      </section>
      {isPaidLanding ? (
        <div
          aria-label="Current service"
          className="sticky top-16 z-20 border-y border-line bg-ink/95 px-4 py-3 backdrop-blur lg:hidden"
          role="region"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-primary">{service.title}</p>
              <p className="truncate text-xs text-tertiary">{service.category} | starts at {service.startingPrice}</p>
            </div>
            <a className="shrink-0 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white" href="#service-lead-form">
              Request review
            </a>
          </div>
        </div>
      ) : null}
      {hasPlanSelection ? (
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[96rem]">
            <section className="rounded-2xl border border-line bg-panel p-5 sm:p-6" id="plans">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-primary">Plans available</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-tertiary">
                    Plan names and prices are shown for orientation. Final scope should be confirmed against your documents and filing needs.
                  </p>
                </div>
                <Link className="text-sm font-semibold text-cyan transition-colors hover:text-primary" href={planReviewHref}>
                  Ask Taxblock to choose the right scope
                </Link>
              </div>
              <div className="mt-6 min-w-0">
                <div className={isAssistedItr ? "min-w-0 xl:[&>div]:grid-cols-1" : "min-w-0"}>
                  {isAssistedItr ? (
                    <Suspense fallback={<div className="rounded-2xl border border-line bg-ink p-6 text-sm text-tertiary">Loading plans...</div>}>
                      <PlanSelector plans={assistedPlans} />
                    </Suspense>
                  ) : (
                    <ServicePlanList />
                  )}
                </div>
              </div>
            </section>
          </div>
        </section>
      ) : null}
      <Section>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.72fr)]">
          <div className="space-y-8">
            <section className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="text-2xl font-bold text-primary">Full scope and inclusions</h2>
              <p className="mt-3 text-sm leading-7 text-tertiary">
                The action card highlights the short version. This full list shows the working areas usually reviewed for this service.
              </p>
              <ul className="mt-5 grid gap-3 text-sm leading-6 text-secondary sm:grid-cols-2">
                {service.inclusions.map((item) => (
                  <li className="flex gap-3" key={item}>
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="text-2xl font-bold text-primary">Document checklist</h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-secondary">
                {service.documentChecklist.map((item) => (
                  <li className="flex gap-3" key={item}>
                    <span className="mt-0.5 font-semibold text-cyan">-</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="text-2xl font-bold text-primary">FAQs</h2>
              <div className="mt-5 space-y-5">
                {service.faqs.map((faq) => (
                  <article key={faq.question}>
                    <h3 className="text-base font-semibold text-primary">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-7 text-tertiary">{faq.answer}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
          <div className="space-y-6">
            <section className="service-proof-card rounded-2xl p-6" data-testid="service-proof-card">
              <span className="text-xs font-semibold uppercase tracking-wide text-cyan">Support proof</span>
              <h2 className="service-card-heading mt-3 text-xl font-bold">Why this service is document-led</h2>
              <ul className="service-card-copy mt-5 space-y-4 text-sm leading-6">
                {supportProof.map((point) => (
                  <li className="flex gap-3" key={point}>
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan/15 text-xs font-bold text-cyan">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="service-scope-notes-card rounded-2xl p-5" data-testid="service-scope-notes-card">
              <h2 className="service-card-heading text-sm font-semibold uppercase tracking-wide">Important scope notes</h2>
              <ul className="service-card-muted mt-4 space-y-3 text-xs leading-6">
                {service.disclaimers.map((disclaimer) => (
                  <li className="flex gap-3" key={disclaimer}>
                    <span className="mt-0.5">-</span>
                    <span>{disclaimer}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </Section>
      <Section>
        <section className="service-related-card rounded-2xl p-6" data-testid="service-related-card">
          <h2 className="text-xl font-bold text-primary">Still comparing services?</h2>
          <div className="mt-5 space-y-3">
            {relatedServices.map((item) => (
              <Button className="w-full justify-between" href={`/services/${item.slug}`} key={item.slug} variant="secondary">
                {item.title}
              </Button>
            ))}
          </div>
          <Button className="mt-5" href="/blogs" variant="ghost">
            Read tax guides
          </Button>
        </section>
      </Section>
      {isPaidLanding ? <StickyMobileCta service={service.title} callHref={callHref} whatsappHref={whatsappHref} /> : null}
    </main>
  );
}

function ServicePlanList() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {selfPlans.map((plan) => (
        <article className="relative flex flex-col rounded-2xl border border-line bg-ink p-5 text-left transition-all duration-300 hover:border-strongLine" key={plan.name}>
          <h3 className="truncate text-lg font-semibold text-primary">{plan.name}</h3>
          <p className="mt-2 min-h-10 text-sm leading-5 text-tertiary">{plan.description}</p>
          <div className="mt-4">
            <span className="brand-text text-2xl font-bold">{plan.price}</span>
            <span className="text-sm font-normal text-muted">{plan.cadence}</span>
          </div>
          <ul className="mt-4 space-y-1.5 text-sm text-secondary">
            {plan.features.map((feature) => (
              <li className="flex gap-2" key={feature}>
                <span className="mt-0.5 text-cyan">+</span>
                <span>{feature}</span>
              </li>
            ))}
            {plan.excludedFeatures?.map((feature) => (
              <li className="flex gap-2 text-muted line-through" key={feature}>
                <span className="mt-0.5">-</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <Button
            className="mt-5 w-full"
            href={`/contact?service=self-itr-filing&plan=${encodeURIComponent(plan.id ?? plan.name)}`}
            variant="secondary"
          >
            Request review for this plan
          </Button>
        </article>
      ))}
    </div>
  );
}

function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="Taxblock Professional Services"
        title="Making tax compliance simple"
        body="A team of chartered accountants and technologists building India's financial compliance ecosystem."
        variant="orb"
      />
      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.78fr)]">
          <div className="reveal reveal-left max-w-3xl">
            <span className="inline-block rounded-full bg-cyan/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan">
              Who we are
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-primary md:text-4xl">
              Compliance expertise backed by practical tax technology.
            </h2>
            <div className="mt-5 space-y-5 text-base leading-8 text-tertiary">
              <p>
                Taxblock Professional Services Private Limited was instituted in 2019 by a team of eminent chartered accountants.
                Located in Pune, Maharashtra, the team combines tax practice, compliance workflows, and practical product thinking.
              </p>
              <p>
                Our in-house technology and tax experts work together to create a &quot;Financial Compliance Ecosystem&quot; for
                individuals and corporations, combining professional review, guided workflows, and dependable support.
              </p>
            </div>
          </div>
          <div className="grid gap-4">
            {aboutCards.map((card) => (
              <article className="reveal reveal-pop glass rounded-2xl p-6" key={card.title}>
                <h3 className="text-lg font-semibold text-primary">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-tertiary">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <Section tinted>
        <SectionHeading
          title="Our Philosophy"
          body="At Taxblock, we believe in transparency, integrity, and empowering our customers. We provide clear, honest, and affordable tax services to help you make informed decisions."
        />
        <div className="grid gap-4 md:grid-cols-4">
          {[
            ["🔍", "Transparency", "No hidden fees or surprises."],
            ["🤝", "Integrity", "Honest and ethical service you can trust."],
            ["💡", "Knowledge, Technology & Innovation", "We prioritize these to provide the best service."],
            ["🚀", "Embracing Change", "Constantly seeking new ways to grow and innovate."]
          ].map(([icon, title, body]) => (
            <div className="reveal reveal-pop glass rounded-2xl p-5 text-center" key={title}>
              <div className="text-2xl">{icon}</div>
              <h3 className="mt-3 text-sm font-semibold text-secondary">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-tertiary">{body}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading
          title="Our Mission"
          body="At Taxblock, our mission is to make tax preparation easier to understand and manage. We help individuals and businesses review eligible tax positions and stay aligned with compliance requirements."
        />
        <div className="grid gap-4 md:grid-cols-4">
          {[
            ["🔒", "Security", "Sensitive tax and financial data is handled through controlled workflows."],
            ["🎓", "Expert Knowledge", "Our team of experienced professionals ensures accuracy and compliance."],
            ["⚙️", "Easy-to-Use Tools", "Simplify tax filing with step-by-step guidance."],
            ["💬", "Friendly Support", "We're here to help whenever you need it."]
          ].map(([icon, title, body]) => (
            <div className="reveal reveal-pop glass rounded-2xl p-5 text-center" key={title}>
              <div className="text-2xl">{icon}</div>
              <h3 className="mt-3 text-sm font-semibold text-secondary">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-tertiary">{body}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tinted>
        <SectionHeading
          title="Our Vision"
          body="Our vision is to spread tax literacy by extending the reach of our services to everyone, everywhere with the power of Automation & AI technology. We aim to make tax season something you look forward to, with seamless and reliable solutions."
        />
      </Section>
      <Section>
        <SectionHeading
          title="Our Leadership"
          body="Meet the directors and senior professionals driving our vision forward."
        />
        <article className="reveal reveal-pop glass mx-auto max-w-xl rounded-2xl p-6 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-xl font-bold text-white">
            VU
          </div>
          <h3 className="mt-5 text-lg font-semibold text-primary">Vinit Ugale</h3>
          <p className="text-sm text-cyan">Founder &amp; Director</p>
          <p className="mt-4 text-sm leading-7 text-tertiary">
            Simple, hardworking, and down-to-earth. A keen observer with a keen eye for detail. His diverse work experience sparked some creative ideas.
          </p>
          <a className="mt-5 inline-flex text-sm font-semibold text-cyan hover:text-primary" href="https://www.linkedin.com/">
            LinkedIn
          </a>
        </article>
      </Section>
    </main>
  );
}

function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        body="We are here to assist you! Please fill out the form below or reach us directly."
        variant="orb"
        badge={{ icon: "💬", title: "Quick Response", body: "Within 24 hours", side: "left" }}
      />
      <div className="sticky top-16 z-20 border-b border-line bg-ink/95 px-4 py-3 backdrop-blur md:hidden">
        <a className="focus-ring inline-flex w-full justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white" href="#contact-form">
          Send enquiry
        </a>
      </div>
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            {[
              ["☎", "Phone", "Help Desk: +91-9890080008"],
              ["✉", "E-Mail", "support@taxblock.in\nincometax@taxblock.in\nbusiness.services@taxblock.in"],
              [
                "⌖",
                "Address",
                "Taxblock Professional Services Private Limited. 3rd Floor Bloom Square, Gat No. 519/1, Thorave Wasti, Alandi-Markal Road, Charholi Khurd, Pune - 412105."
              ]
            ].map(([icon, title, body]) => (
              <div className="reveal reveal-left glass rounded-2xl p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-strongLine" key={title}>
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-blue/10 text-cyan">{icon}</div>
                  <h3 className="text-lg font-semibold text-primary">{title}</h3>
                </div>
                {title === "Phone" ? (
                  <p className="mt-3 text-sm leading-7 text-tertiary">
                    Help Desk:{" "}
                    <a className="text-cyan transition-colors hover:underline" href="tel:+919890080008">
                      +91-9890080008
                    </a>
                  </p>
                ) : title === "E-Mail" ? (
                  <div className="mt-3 space-y-1 text-sm leading-7 text-tertiary">
                    {["support@taxblock.in", "incometax@taxblock.in", "business.services@taxblock.in"].map((email) => (
                      <p key={email}>
                        <a className="text-cyan transition-colors hover:underline" href={`mailto:${email}`}>
                          {email}
                        </a>
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 whitespace-pre-line text-sm leading-7 text-tertiary">{body}</p>
                )}
              </div>
            ))}
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}

function FaqPage() {
  return (
    <main>
      <PageHero
        title="Frequently Asked Questions"
        body="Find answers to common questions about our tax and compliance services."
        variant="faq"
      />
      <Section>
        <FaqSearch items={faqItems} />
      </Section>
    </main>
  );
}

function ToolsPage() {
  return (
    <main>
      <PageHero title="Tax Tools" body="Free calculators and utilities to help you manage your taxes." variant="plain" />
      <section className="pb-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["Income Tax Calculator", "Estimate tax with document-led ITR support instead.", "/services/assisted-itr-filing", "Review ITR support"],
              ["ITR Status Checker", "Ask support before sharing PAN or login details.", "/contact?service=itr-status", "Contact support"],
              ["GST Calculator", "Confirm GST filing and reconciliation scope first.", "/services/gst-return-filing", "Review GST support"]
            ].map(([title, body, href, cta]) => (
              <article className="surface-card rounded-2xl p-6 text-center transition-all duration-300 hover:border-strongLine" key={title}>
                <h3 className="text-lg font-semibold text-primary">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-tertiary">{body}</p>
                <Link className="mt-5 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white" href={href}>
                  {cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function BlogsPage() {
  return (
    <main>
      <PageHero
        title="Our Blog"
        body="Insights on tax, compliance, and financial planning."
        variant="compact"
        align="left"
      />
      <section>
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
          <Suspense fallback={<div className="rounded-2xl border border-line bg-panel p-6 text-sm text-tertiary">Loading blogs...</div>}>
            <BlogBrowser posts={blogPosts} topics={blogTopics} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}

function BlogDetailPage({ post }: { post: BlogPost }) {
  return (
    <main>
      <section className="pb-24 pt-32">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Button href="/blogs" variant="ghost">
            ← Back to blogs
          </Button>
          <div className="mt-8">
            <span className="inline-block rounded-full bg-blue/10 px-3 py-1 text-xs font-medium text-cyan">
              {post.category}
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-primary sm:text-5xl">{post.title}</h1>
            <div className="mt-5 flex flex-wrap gap-3 text-sm text-muted">
              <span>By {post.author}</span>
              <span>•</span>
              <span>{post.date}</span>
            </div>
          </div>
          {post.image ? (
            <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-panel">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt={post.title} className="h-auto w-full object-cover" src={post.image} />
            </div>
          ) : null}
          <div className="legal-copy mt-10 rounded-2xl border border-line bg-panel p-6 text-sm leading-7 text-tertiary sm:p-8">
            {(post.body ?? [
              post.excerpt ??
                "Taxblock shares practical guidance on tax, compliance, and financial planning to help readers make informed decisions.",
              "Tax planning and compliance decisions should be reviewed with the right documents, current rules, and your specific facts. Taxblock helps individuals and businesses understand the next step with practical expert support.",
              "For filing support or personalized guidance, use the Taxblock service pages or contact the team before taking action."
            ]).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}

function CareersPage() {
  return (
    <main>
      <PageHero
        eyebrow="We're Hiring"
        title="Join the Taxblock Team"
        body="Be part of a mission to simplify tax compliance for individuals, professionals, and businesses. We're looking for people who want to make a difference."
        variant="orb"
      />
      <div className="sticky top-16 z-20 border-b border-line bg-ink/95 px-4 py-3 backdrop-blur md:hidden">
        <a className="focus-ring inline-flex w-full justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white" href="#career-form">
          Apply now
        </a>
      </div>
      <Section>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Growth", "Fast-growing fintech with real impact on lives of individuals and businesses."],
                ["Innovation", "Work with AI, automation, and modern tech stack to solve real-world problems."],
                ["Culture", "Collaborative, transparent, and supportive environment that values every voice."],
                ["Learning", "Continuous learning opportunities with exposure to tax, finance, and technology."]
              ].map(([title, body]) => (
                <article className="reveal reveal-pop glass rounded-2xl p-6" key={title}>
                  <h2 className="text-lg font-semibold text-primary">{title}</h2>
                  <p className="mt-3 text-sm leading-7 text-tertiary">{body}</p>
                </article>
              ))}
            </div>
          </div>
          <CareerApplicationForm />
        </div>
      </Section>
    </main>
  );
}

function AuthPage({ mode }: { mode: "login" | "register" }) {
  const isLogin = mode === "login";

  return (
    <main>
      <section className="relative min-h-screen overflow-hidden bg-ink px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <div className="inner-hero-aurora" aria-hidden="true">
          <span className="inner-hero-orb-a" />
          <span className="inner-hero-orb-b" />
        </div>
        <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.82fr]">
          <div className="max-w-xl">
            <p className="mb-5 inline-flex rounded-full border border-line bg-panel px-4 py-2 text-sm font-medium text-cyan">
              {isLogin ? "New to Taxblock?" : "Already have an account?"}
            </p>
            <h1 className="text-4xl font-extrabold leading-tight text-primary sm:text-5xl lg:text-6xl">
              Master your taxes{" "}
              <span className="brand-text block">with total confidence.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-tertiary sm:text-lg">
              Use Taxblock&apos;s guided workflows and expert support to manage tax and compliance tasks with more clarity.
            </p>
            <div className="mt-8 inline-flex rounded-full border border-line bg-panel px-4 py-2 text-sm text-secondary">
              Trusted by modern professionals
            </div>
          </div>
          <Suspense fallback={<div className="glass mx-auto w-full max-w-md rounded-2xl p-6 text-sm text-tertiary">Loading...</div>}>
            <AuthForm mode={mode} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}

function DashboardPage() {
  return (
    <main>
      <PageHero
        title="Dashboard"
        body="Preview the Taxblock dashboard surface for selected services, orders, documents, and support."
        variant="orb"
      />
      <Section>
        <div className="warning-copy mb-6 rounded-2xl p-5 text-sm leading-6">
          Static preview: no account, order, payment, upload, or document workspace is live here yet.
        </div>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/services" variant="primary">
            Compare services
          </Button>
          <Button href="/contact" variant="secondary">
            Contact support
          </Button>
        </div>
        <Suspense fallback={null}>
          <DashboardServiceSummary />
        </Suspense>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["My Orders", "Preview where service orders and filing progress would appear."],
            ["Documents", "Preview where tax documents and pending requirements would appear."],
            ["Support", "Preview where support conversations with the Taxblock team would appear."]
          ].map(([title, body]) => (
            <article className="reveal reveal-scale glass rounded-2xl p-6" key={title}>
              <h2 className="text-lg font-semibold text-primary">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-tertiary">{body}</p>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}

function LegalPage({ pageKey }: { pageKey: LegalKey }) {
  const page = legalPages[pageKey];
  const getSectionId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <main>
      <section className="pb-24 pt-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-primary">
            <span className="brand-text">{page.title}</span>
          </h1>
          <p className="mt-4 text-sm text-muted">{page.subtitle}</p>
          <div className="surface-card mt-6 grid gap-3 rounded-2xl p-4 text-sm sm:grid-cols-2">
            <p>
              <span className="font-semibold text-primary">Effective date:</span> {page.effectiveDate}
            </p>
            <p>
              <span className="font-semibold text-primary">Last updated:</span> {page.lastUpdated}
            </p>
            <p>
              <span className="font-semibold text-primary">Owner:</span> {page.owner}
            </p>
            <p>
              <span className="font-semibold text-primary">Contact / grievance:</span>{" "}
              <a className="text-cyan hover:text-primary" href={`mailto:${page.contact}`}>
                {page.contact}
              </a>
            </p>
          </div>
          <nav aria-label="Legal sections" className="mt-6 flex flex-wrap gap-2">
            {page.sections.map((section) => (
              <a
                className="rounded-full border border-line px-3 py-1.5 text-sm text-secondary hover:border-cyan/45 hover:text-cyan"
                href={`#${getSectionId(section.heading)}`}
                key={section.heading}
              >
                {section.heading}
              </a>
            ))}
          </nav>
          <div className="legal-copy mt-12 space-y-8 text-sm leading-relaxed text-tertiary">
            {page.sections.map((section) => (
              <section id={getSectionId(section.heading)} key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {section.table ? (
                  <div className="overflow-x-auto">
                    <table>
                      <thead>
                        <tr>
                          {section.table.columns.map((column) => (
                            <th key={column}>{column}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join("-")}>
                            {row.map((cell) => (
                              <td key={cell}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
