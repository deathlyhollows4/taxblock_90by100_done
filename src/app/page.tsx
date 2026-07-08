import { Accordion } from "@/components/Accordion";
import { AudienceTabs } from "@/components/AudienceTabs";
import { Button } from "@/components/Button";
import { HeroScene } from "@/components/HeroScene";
import { Eyebrow, Section, SectionHeading } from "@/components/Section";
import { ServiceCatalog } from "@/components/ServiceCatalog";
import { homeFaqs, services } from "@/lib/content";
import Link from "next/link";

const audience = [
  {
    label: "Startups",
    title: "Focus on building your dream — we'll handle the compliance.",
    body: "From GST registration to bookkeeping, payroll, and tax filings, our end-to-end solutions support your startup at every stage of growth."
  },
  {
    label: "Individual",
    title: "Expert help for every personal tax situation.",
    body: "Salary, capital gains, foreign assets, property income, notices, and refund support handled by tax professionals."
  },
  {
    label: "Corporate",
    title: "Reliable compliance systems for growing teams.",
    body: "Accounting, audit support, GST, ROC, and ongoing advisory workflows built for repeatable business operations."
  }
];

const marquee = ["Income Tax", "US Tax", "GST", "Accounting", "Automation", "Business Compliance", "Tax Planning"];

const heroTrust = [
  "Document-led review",
  "Clear plan scope before payment",
  "Support through filing steps"
];

const situationPaths = [
  {
    title: "File my ITR",
    bestFor: "Salaried taxpayers, investors, freelancers, NRIs, or foreign asset cases.",
    useThisIf: "Use this if AIS, Form 16, capital gains, business income, or foreign disclosures need review.",
    notFor: "Do not use this for GST returns or bookkeeping cleanup.",
    href: "/services/assisted-itr-filing",
    cta: "View ITR support"
  },
  {
    title: "Run business compliance",
    bestFor: "Founders, SMEs, consultants, and businesses with recurring records.",
    useThisIf: "Use this if GST returns, books, payroll-ready data, or monthly reconciliations are needed.",
    notFor: "Do not use this for one-off income-tax notices.",
    href: "/services/bookkeeping-accounting",
    cta: "See business services"
  },
  {
    title: "Fix a tax issue",
    bestFor: "Taxpayers with notices, defective returns, mismatches, or audit-readiness issues.",
    useThisIf: "Use this if the next step depends on department context or prior return correction.",
    notFor: "Do not use this for routine simple filing.",
    href: "/services/notice-revision",
    cta: "Get issue support"
  }
];

const nextSteps = [
  {
    title: "Choose the service",
    body: "Pick the service page that matches your income, compliance, notice, audit, or cross-border tax situation."
  },
  {
    title: "Share documents",
    body: "Use the plan checklist to share Form 16, AIS, GST records, books, notices, or foreign income documents."
  },
  {
    title: "Review before action",
    body: "Confirm the prepared summary, filing scope, response path, or compliance next step before continuing."
  }
];

const serviceQuickLinks = services.filter((service) =>
  [
    "/services/assisted-itr-filing",
    "/services/self-itr-filing",
    "/services/gst-return-filing",
    "/services/bookkeeping-accounting",
    "/services/tax-audit-business-audit",
    "/services/notice-revision",
    "/services/nri-foreign-asset-us-tax"
  ].includes(service.href)
);

const conversionProof = [
  {
    title: "Scope first",
    body: "Plans explain inclusions, document needs, and support limits before you move ahead."
  },
  {
    title: "Complexity routed",
    body: "Capital gains, foreign assets, business income, GST, audit, and notice work can move into assisted review."
  },
  {
    title: "Compliant expectations",
    body: "Refunds, timelines, deductions, and department outcomes are treated as case-dependent."
  }
];

const testimonials = [
  {
    quote: "Had a great experience using Taxblock services! Great service and cooperative staff, definitely makes life easier.",
    name: "Narendar Singh"
  },
  {
    quote:
      "This year, I had a very pleasant experience filling out my return. Taxblock's team is extremely professional.",
    name: "Ghule Rahul"
  },
  {
    quote:
      "Taxblock provided very well assisted service for my ITR and helped me understand the entire filing process.",
    name: "Client Review"
  }
];

export default function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-soft">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(0,195,227,0.11),transparent_34rem),linear-gradient(180deg,rgba(10,10,10,0)_0%,#0a0a0a_96%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-20 sm:px-6 sm:pb-14 sm:pt-24 lg:min-h-[720px] lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,0.82fr)] lg:px-8 lg:pt-24 xl:gap-14">
          <div className="max-w-3xl text-center lg:text-left">
            <Eyebrow>Tax, GST & Accounting Support</Eyebrow>
            <h1 className="reveal reveal-delay-1 mx-auto max-w-4xl text-[2rem] font-extrabold leading-tight text-primary sm:text-6xl lg:mx-0 lg:text-5xl xl:text-6xl">
              Tax help for individuals, NRIs, startups and <span className="brand-text text-gradient-shimmer">growing businesses</span>
            </h1>
            <p className="reveal reveal-delay-2 mx-auto mt-6 max-w-2xl text-base leading-7 text-tertiary sm:text-lg lg:mx-0">
              Get guided support for ITR filing, GST returns, bookkeeping, audit readiness, notices, foreign asset disclosures, and US tax coordination with clear scope before you proceed.
            </p>
            <div className="reveal reveal-delay-3 mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Button href="/services/assisted-itr-filing" size="lg">
                Get assisted filing →
              </Button>
              <Button href="tel:+919890080008" size="lg" variant="secondary">
                Call +91-9890080008
              </Button>
            </div>
            <div className="reveal reveal-delay-2 mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              {heroTrust.map((item) => (
                <span className="rounded-full border border-line bg-panel px-4 py-2 text-sm text-secondary" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <p className="reveal reveal-delay-3 mt-4 text-xs leading-5 text-muted">
              Prefer to compare first? Browse service plans below, then choose the right filing or compliance path.
            </p>
          </div>
          <div className="reveal reveal-delay-2 hidden lg:block">
            <HeroScene />
          </div>
          <div className="reveal reveal-delay-3 overflow-hidden rounded-full border border-line bg-ink/80 py-2 text-sm text-secondary shadow-card lg:col-span-2">
            <div className="marquee-track">
              {[...marquee, ...marquee].map((item, index) => (
                <span className="mx-4 inline-flex items-center gap-2" key={`${item}-${index}`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section tinted className="relative z-10 scroll-mt-28 [&>div]:py-20 sm:[&>div]:py-24 lg:[&>div]:py-28">
        <div className="reveal mb-12 rounded-3xl border border-line bg-ink/60 p-4 shadow-card sm:p-5 lg:p-6">
          <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="px-2 py-2 text-left sm:px-3">
              <p className="text-sm font-semibold uppercase tracking-wide text-cyan">Start with your situation</p>
              <h2 className="mt-3 text-2xl font-bold leading-tight text-primary sm:text-3xl">
                Find the right tax path before comparing plans.
              </h2>
              <p className="mt-3 text-sm leading-6 text-tertiary">
                Route yourself by outcome first, then use the catalog for exact pricing, inclusions, FAQs, and next steps.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {situationPaths.map((path) => (
                <Link
                  className="focus-ring group rounded-2xl border border-line bg-panel/70 p-4 text-left transition duration-300 hover:border-cyan/45 hover:bg-blue/10"
                  href={path.href}
                  key={path.title}
                >
                  <h3 className="text-base font-semibold text-primary transition-colors duration-300 group-hover:text-cyan">
                    {path.title}
                  </h3>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-cyan">Best for</p>
                  <p className="mt-1 text-sm leading-6 text-tertiary">{path.bestFor}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-cyan">Use this if</p>
                  <p className="mt-1 text-sm leading-6 text-tertiary">{path.useThisIf}</p>
                  <p className="mt-3 text-xs leading-5 text-muted">{path.notFor}</p>
                  <span className="mt-4 inline-flex text-sm font-semibold text-cyan">
                    {path.cta} <span className="ml-1 transition-transform duration-300 motion-safe:group-hover:translate-x-1">-&gt;</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <SectionHeading
          title="Our Popular Services"
          body="Start with the exact service you need, then review pricing, inclusions, documents, FAQs, and support limits before you act."
        />
        <ServiceCatalog compact services={services} />
        <div className="reveal mt-8 flex flex-wrap justify-center gap-3">
          {serviceQuickLinks.map((service) => (
            <Link
              className="focus-ring rounded-full border border-line bg-ink/70 px-4 py-2 text-sm font-medium text-secondary transition hover:border-cyan/45 hover:bg-blue/10 hover:text-cyan"
              href={service.href}
              key={service.href}
            >
              {service.title}
            </Link>
          ))}
        </div>
      </Section>

      <Section className="[&>div]:py-20 sm:[&>div]:py-24 lg:[&>div]:py-28">
        <SectionHeading
          title="Choose support for your situation"
          body="Taxblock is structured for taxpayers and businesses that want document-led review, clear plan boundaries, and guided next steps instead of vague filing promises."
        />
        <AudienceTabs items={audience} />
      </Section>

      <Section tinted className="[&>div]:py-20 sm:[&>div]:py-24 lg:[&>div]:py-28">
        <SectionHeading
          title="What happens next"
          body="The homepage path now mirrors the buying decision: select a service, share documents, review the prepared outcome, and continue only when the scope fits."
        />
        <div className="reveal relative mx-auto max-w-5xl">
          <div className="absolute left-5 top-5 hidden h-px w-[calc(100%-2.5rem)] bg-line md:block" />
          <div className="grid gap-5 md:grid-cols-3">
            {nextSteps.map((item, index) => (
              <div className="relative" key={item.title}>
                <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full border border-cyan/35 bg-ink text-sm font-bold text-cyan shadow-glow">
                  {index + 1}
                </span>
                <div className="mt-5 rounded-2xl border border-line bg-ink/45 p-5">
                  <h3 className="text-xl font-semibold text-primary">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-tertiary">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="[&>div]:py-20 sm:[&>div]:py-24 lg:[&>div]:py-32">
        <div className="reveal grid gap-8 rounded-3xl border border-line bg-panel/55 p-6 shadow-card sm:p-8 lg:grid-cols-[1fr_0.78fr] lg:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan">Proof beside action</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-primary sm:text-4xl">
              Trust is framed around process, not guaranteed outcomes.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-tertiary">
              Use the service page to confirm scope, documents, pricing notes, and the review path before choosing assisted filing, audit support, or notice help.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {conversionProof.map((item) => (
                <div className="border-l border-cyan/35 pl-4" key={item.title}>
                  <h3 className="font-semibold text-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-tertiary">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="rounded-2xl border border-blue/25 bg-ink/70 p-6">
            <p className="text-sm font-semibold text-cyan">Need a higher-risk review?</p>
            <h3 className="mt-3 text-2xl font-bold text-primary">Audit, notice, and mismatch cases should start with context.</h3>
            <p className="mt-4 text-sm leading-6 text-tertiary">
              Share the issue type first so the next step is routed to audit-readiness or notice/revision support instead of a standard filing flow.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button href="/services/tax-audit-business-audit" size="lg" variant="gradient">
                Review audit support
              </Button>
              <Button href="/services/notice-revision" size="lg" variant="secondary">
                Get notice help
              </Button>
            </div>
          </aside>
        </div>
      </Section>

      <Section tinted className="[&>div]:py-24 sm:[&>div]:py-28 lg:[&>div]:py-36">
        <div className="reveal grid min-h-[260px] items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">Not sure which service fits?</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-tertiary">
              Start with a focused conversation. Taxblock can help identify whether your case belongs in assisted ITR, GST, bookkeeping, audit, notice response, or NRI and foreign asset support.
            </p>
          </div>
          <Button href="/contact?service=assisted-itr-filing" size="lg">
            Talk to Taxblock →
          </Button>
        </div>
      </Section>

      <Section className="[&>div]:py-20 sm:[&>div]:py-24 lg:[&>div]:py-32">
        <SectionHeading
          title="Hear directly from our clients"
          body="Selected feedback is used as experience proof, while tax results, refunds, and processing timelines remain case-dependent."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article className="reveal reveal-pop glass rounded-2xl p-7" key={item.name}>
              <p className="text-sm leading-7 text-tertiary">&quot;{item.quote}&quot;</p>
              <p className="mt-5 font-semibold text-primary">{item.name}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tinted className="[&>div]:py-20 sm:[&>div]:py-24 lg:[&>div]:py-32">
        <SectionHeading
          title="Have Questions? We've Got Answers"
          body="Clear answers, quick solutions, and detailed insights for a seamless experience."
        />
        <Accordion items={homeFaqs} />
      </Section>

      <Section className="[&>div]:py-20 sm:[&>div]:py-24 lg:[&>div]:py-28">
        <div className="reveal mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold text-primary sm:text-5xl">
            Ready to <span className="brand-text text-gradient-shimmer">get started</span>?
          </h2>
          <p className="mt-4 text-tertiary">
            Choose a service page for plan details, or call Taxblock if your filing, audit, GST, notice, or cross-border tax situation needs routing first.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href="/services/assisted-itr-filing" size="lg">Compare filing plans</Button>
            <Button href="tel:+919890080008" size="lg" variant="secondary">
              Call +91-9890080008
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
            <Link className="text-cyan underline-offset-4 hover:underline" href="/services/gst-return-filing">
              GST returns
            </Link>
            <Link className="text-cyan underline-offset-4 hover:underline" href="/services/bookkeeping-accounting">
              Bookkeeping
            </Link>
            <Link className="text-cyan underline-offset-4 hover:underline" href="/services/nri-foreign-asset-us-tax">
              NRI & US tax
            </Link>
          </div>
        </div>
      </Section>
    </main>
  );
}
