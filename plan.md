# Taxblock Design Remediation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the mobile visibility, overlay, navigation, form containment, trust, and information-architecture problems found in the localhost visual audit across all Taxblock routes.

**Architecture:** Keep the site as a Next.js App Router static-export rebuild and fix the design system at shared component boundaries before page-specific content cleanup. The plan starts with regression tests, then normalizes surfaces, navigation state, fixed overlay behavior, forms, service conversion hierarchy, and route-specific trust/readability states.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript 5.7, Tailwind CSS 3.4, Playwright, Vitest, static export.

## Global Constraints

- Keep `next.config.mjs` static export compatible.
- Do not introduce new runtime dependencies unless a task explicitly requires one.
- Use canonical internal links exposed by `src/lib/content.ts`; prefer `/contact` over `/contact-us`.
- Do not send PII to analytics/ad events; no names, email, phone, PAN, income, OTP, passwords, message text, tax documents, or financial identifiers in event parameters, URLs, or query strings.
- Preserve the existing conversion event vocabulary: `form_start`, `lead_submit`, `call_click`, `whatsapp_click`, `plan_select`, `checkout_start`, `payment_success`, `qualified_lead`, `consultation_booked`, `converted_lead`.
- Mobile visual verification must cover 360, 390, 430, 768, 1024, and desktop widths before completion.
- No production-facing page may show leaked debug UI, low-contrast grey-on-grey cards, clipped form controls, hidden submit paths, or route navigation that leaves a stale mobile menu open.

---

## Problem Coverage

This plan covers the three manual findings and the 25 additional audit findings.

- Manual P1: low-contrast grey card/text combinations.
- Manual P1 current regression: unreadable grey service-detail cards are visible on `/services/gst-return-filing`, `/services/assisted-itr-filing`, and `/services/self-itr-filing`; the shared markup means `/services/bookkeeping-accounting`, `/services/tax-audit-business-audit`, `/services/notice-revision`, and `/services/nri-foreign-asset-us-tax` must be checked too.
- Manual P1 current regression: `/services/tax-audit-business-audit` wraps `₹16,999` onto multiple lines on 390px mobile; service prices must remain a single unbroken visual token at 360, 390, and 430 widths.
- Manual P1: mobile form fields leaking outside containers.
- Manual P1: hamburger menu stays open after choosing a dropdown route.
- P1: cookie banner blocks service evaluation.
- P1: sticky Call/WhatsApp bar covers service forms.
- P1: visible debug `N` widget.
- P1: login/register preview warning appears after action.
- P1: legal pages lack effective date, last updated date, contact/grievance path, and quick nav.
- P2: too many conversion paths compete on service pages.
- P2: chat launcher placement changes by route.
- P2: chat side tab intrudes into reading space.
- P2: fixed widgets crowd bottom corners.
- P2: scrolled mobile pages lose current-page identity.
- P2: `/services` has dead space before choices.
- P2: homepage decision cards are low-information.
- P2: FAQ becomes a wall of rows.
- P2: blog filters become a control wall.
- P2: blog card imagery is unreadable on mobile.
- P2: desktop blog grid has incomplete cards.
- P2: `/tools` is a dead-end.
- P2: `/dashboard` reads as unfinished.
- P2: contact/careers forms hide completion path below fold.
- P2: mobile menu overlay leaves page content visually active behind it.
- P2: mobile nav service labels are dense.
- P2: self-ITR service comparison is fragmented.
- P3: repeated service process copy is generic.
- P3: CTA labels are semantically inconsistent.
- P3: `/about` repeats `Est. 2019` trust badge content.
- Technical note: `src/components/ChatBubble.tsx` contains `/contact-us?...` links while route inventory exposes canonical `/contact`.

## File Structure

- Modify `src/app/page.tsx` for homepage situation-card specificity and above-fold hierarchy.
- Modify `src/app/[...slug]/page.tsx` for services, service detail pages, about, contact, FAQ, tools, blogs, careers, auth, dashboard, and legal layouts.
- Modify `src/app/layout.tsx` only if the overlay coordinator provider is added at the root.
- Modify `src/app/globals.css` for reusable high-contrast surface, form, overlay, and text-clamp utility classes.
- Modify `src/lib/content.ts` for canonical route metadata, service CTA labels, service-specific next steps, legal metadata, FAQ defaults, tools alternatives, dashboard preview copy, and about trust copy.
- Modify `src/components/Header.tsx` for state-driven mobile menu close behavior, overlay semantics, current-route styling, and denser mobile nav grouping.
- Modify `src/components/ChatBubble.tsx` for canonical contact links and consistent placement.
- Modify `src/components/ConsentBanner.tsx` for non-blocking cookie consent layout and shared overlay state.
- Modify `src/components/StickyMobileCta.tsx` for focus-aware and consent-aware visibility.
- Modify `src/components/ServiceLeadForm.tsx`, `src/components/ContactForm.tsx`, `src/components/CareerApplicationForm.tsx`, and `src/components/AuthForm.tsx` for mobile-safe form containment and visible completion context.
- Modify `src/components/BlogBrowser.tsx` for compact topics, consistent cards, and fallback covers.
- Modify `src/components/FaqSearch.tsx` for curated default FAQ display and long-tail search.
- Modify `src/components/DashboardServiceSummary.tsx` for explicit preview-state framing.
- Create `src/components/MobileOverlayCoordinator.tsx` for shared mobile overlay state used by chat, cookie consent, sticky CTA, and form focus.
- Create `tests/design-remediation.spec.ts` for route, overlay, mobile-nav, trust, form containment, and page-specific regression tests.
- Modify `src/app/[...slug]/page.tsx` service-detail cards specifically for `Before you share documents`, `Support proof`, and `Starting at` price rendering; remove fragile `bg-panel/70` opacity modifiers from these cards and use explicit high-contrast surface classes.
- Modify `src/app/globals.css` for `service-evidence-card`, `service-proof-card`, `service-price-token`, and `service-category-pill` so text contrast and price wrapping do not depend on Tailwind opacity modifiers applied to custom `rgba(...)` colors.

## Current Code Map

- `src/app/page.tsx` owns the homepage hero, situation cards, popular services, audience tabs, proof, testimonials, homepage FAQ, and final CTA.
- `src/app/[...slug]/page.tsx` is the catch-all route owner for `/services`, service details, `/about`, `/contact`, `/faq`, `/tools`, `/blogs`, `/careers`, `/login`, `/register`, `/dashboard`, `/privacy`, `/terms`, and `/refund-policy`.
- `src/components/Header.tsx` currently uses a hidden checkbox and peer selectors for the mobile menu, so route links cannot close the menu by state.
- `src/components/ChatBubble.tsx` currently changes placement by route and uses `/contact-us?...` service intent links.
- `src/components/ConsentBanner.tsx` currently renders a fixed bottom banner at `z-[80]`.
- `src/components/StickyMobileCta.tsx` currently renders a fixed bottom bar at `z-[70]` on paid service pages.
- `src/components/ServiceLeadForm.tsx`, `src/components/ContactForm.tsx`, `src/components/CareerApplicationForm.tsx`, and `src/components/AuthForm.tsx` contain repeated phone/select row patterns that must share a mobile-safe layout rule.
- `tests/ad-readiness.spec.ts` already checks lead paths and no horizontal overflow on paid pages; keep it and add a focused design remediation suite.

---

### Task 1: Design Regression Harness

**Files:**
- Create: `tests/design-remediation.spec.ts`
- Modify: `package.json`

**Interfaces:**
- Consumes: existing Playwright config in `playwright.config.ts`.
- Produces: route lists and geometry helpers later tasks use to prove each design problem is fixed.

- [ ] **Step 1: Add the failing Playwright regression suite**

Create `tests/design-remediation.spec.ts` with:

```ts
import { expect, test, type Locator, type Page } from "@playwright/test";

const mobileWidths = [360, 390, 430, 768, 1024];
const coreRoutes = [
  "/",
  "/services",
  "/services/assisted-itr-filing",
  "/services/self-itr-filing",
  "/services/gst-return-filing",
  "/services/bookkeeping-accounting",
  "/services/tax-audit-business-audit",
  "/services/notice-revision",
  "/services/nri-foreign-asset-us-tax",
  "/about",
  "/contact",
  "/faq",
  "/tools",
  "/blogs",
  "/careers",
  "/login",
  "/register",
  "/dashboard",
  "/privacy",
  "/terms",
  "/refund-policy"
];

async function expectNoHorizontalOverflow(page: Page) {
  const sizes = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth
  }));
  expect(sizes.scrollWidth).toBeLessThanOrEqual(sizes.clientWidth + 1);
}

async function boxesOverlap(a: Locator, b: Locator) {
  const [boxA, boxB] = await Promise.all([a.boundingBox(), b.boundingBox()]);
  if (!boxA || !boxB) return false;
  return !(
    boxA.x + boxA.width <= boxB.x ||
    boxB.x + boxB.width <= boxA.x ||
    boxA.y + boxA.height <= boxB.y ||
    boxB.y + boxB.height <= boxA.y
  );
}

test.describe("mobile design remediation", () => {
  for (const width of mobileWidths) {
    test(`all core routes avoid horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });

      for (const route of coreRoutes) {
        await page.goto(route);
        await expect(page.locator("h1").first()).toBeVisible();
        await expectNoHorizontalOverflow(page);
      }
    });
  }

  test("mobile menu closes after choosing a service route", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: /open menu/i }).click();
    await page.getByRole("button", { name: /tax services/i }).click();
    await page.getByRole("link", { name: /bookkeeping/i }).click();
    await expect(page).toHaveURL(/\/services\/bookkeeping-accounting$/);
    await expect(page.getByRole("navigation", { name: /mobile navigation/i })).toBeHidden();
    await expect(page.getByRole("heading", { name: /bookkeeping & accounting/i })).toBeVisible();
  });

  test("paid service form is not covered by sticky widgets while focused", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/services/bookkeeping-accounting");
    await page.evaluate(() => localStorage.removeItem("taxblock_marketing_consent"));
    await page.reload();
    await page.locator("#service-lead-form").scrollIntoViewIfNeeded();
    const nameInput = page.getByLabel(/name/i).first();
    await nameInput.focus();
    const submitButton = page.getByRole("button", { name: /send request/i });
    const stickyBar = page.getByRole("navigation", { name: /quick contact/i });
    const consentBanner = page.getByRole("region", { name: /cookie consent/i });

    if (await stickyBar.isVisible()) {
      await expect(await boxesOverlap(stickyBar, nameInput)).toBe(false);
      await expect(await boxesOverlap(stickyBar, submitButton)).toBe(false);
    }

    if (await consentBanner.isVisible()) {
      await expect(await boxesOverlap(consentBanner, nameInput)).toBe(false);
      await expect(await boxesOverlap(consentBanner, submitButton)).toBe(false);
    }
  });

  test("rendered internal links use canonical contact route", async ({ page }) => {
    await page.goto("/");
    const badInternalLinks = await page.locator("a[href^='/contact-us'], a[href*='127.0.0.1'][href*='/contact-us']").count();
    expect(badInternalLinks).toBe(0);
  });
});

test.describe("trust and information architecture remediation", () => {
  for (const route of ["/privacy", "/terms", "/refund-policy"]) {
    test(`${route} shows legal trust metadata above legal copy`, async ({ page }) => {
      await page.goto(route);
      await expect(page.getByText(/effective date/i)).toBeVisible();
      await expect(page.getByText(/last updated/i)).toBeVisible();
      await expect(page.getByText(/contact|grievance/i)).toBeVisible();
      await expect(page.getByRole("navigation", { name: /legal sections/i })).toBeVisible();
    });
  }

  test("auth preview warning is visible before action", async ({ page }) => {
    await page.goto("/login");
    const warning = page.getByText(/preview only/i);
    const action = page.getByRole("button", { name: /continue/i });
    await expect(warning).toBeVisible();
    await expect(action).toBeVisible();
    const warningBox = await warning.boundingBox();
    const actionBox = await action.boundingBox();
    expect(warningBox && actionBox ? warningBox.y < actionBox.y : false).toBe(true);
  });

  test("tools cards offer real next steps", async ({ page }) => {
    await page.goto("/tools");
    await expect(page.getByRole("link", { name: /assisted itr/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /gst/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /contact support/i })).toBeVisible();
  });
});
```

- [ ] **Step 2: Confirm the new suite fails before fixes**

Run:

```bash
npm run test:e2e -- tests/design-remediation.spec.ts --project=mobile-chrome
```

Expected: FAIL on mobile menu close, fixed widget overlap, canonical `/contact-us` link audit, legal metadata, auth warning order, tools next-step assertions, or a subset of those failures.

- [ ] **Step 3: Add a script for the design suite**

Modify `package.json` scripts to include:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test",
    "test:design": "playwright test tests/design-remediation.spec.ts"
  }
}
```

- [ ] **Step 4: Verify the script runs and fails for the right reasons**

Run:

```bash
npm run test:design -- --project=mobile-chrome
```

Expected: FAIL with design assertions, not TypeScript import errors or Playwright syntax errors.

- [ ] **Step 5: Commit**

```bash
git add package.json tests/design-remediation.spec.ts
git commit -m "test: add taxblock design remediation regressions"
```

---

### Task 2: Shared High-Contrast Surfaces And Mobile-Safe Fields

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/Button.tsx`
- Modify: `src/components/ServiceLeadForm.tsx`
- Modify: `src/components/ContactForm.tsx`
- Modify: `src/components/CareerApplicationForm.tsx`
- Modify: `src/components/AuthForm.tsx`

**Interfaces:**
- Consumes: existing dark theme classes, form components, and Button variants.
- Produces: reusable CSS classes `surface-card`, `surface-card-strong`, `field-control`, `phone-field-row`, `checkbox-row`, `helper-copy`, `warning-copy`, and `trust-note`.

- [ ] **Step 1: Add failing containment and contrast checks**

Append this test to `tests/design-remediation.spec.ts`:

```ts
test("forms keep controls contained on narrow mobile", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 844 });

  for (const route of ["/services/bookkeeping-accounting", "/contact", "/careers", "/register"]) {
    await page.goto(route);
    const form = page.locator("form").first();
    await expect(form).toBeVisible();
    const formBox = await form.boundingBox();
    expect(formBox).not.toBeNull();

    const controls = await form.locator("input, select, button").all();
    for (const control of controls) {
      const controlBox = await control.boundingBox();
      if (!formBox || !controlBox) continue;
      expect(controlBox.x).toBeGreaterThanOrEqual(formBox.x - 1);
      expect(controlBox.x + controlBox.width).toBeLessThanOrEqual(formBox.x + formBox.width + 1);
      expect(controlBox.height).toBeGreaterThanOrEqual(36);
    }
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "forms keep controls contained"
```

Expected: FAIL on at least one constrained form or mobile control layout.

- [ ] **Step 3: Add shared CSS utilities**

Append these classes to `src/app/globals.css` after `.focus-ring`:

```css
.surface-card {
  border: 1px solid rgba(148, 163, 184, 0.24);
  background: rgba(12, 18, 28, 0.92);
  color: #e5e7eb;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.26);
}

.surface-card-strong {
  border: 1px solid rgba(0, 195, 227, 0.32);
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.98), rgba(10, 10, 10, 0.96));
  color: #f9fafb;
}

.helper-copy {
  color: #cbd5e1;
}

.warning-copy {
  border: 1px solid rgba(245, 158, 11, 0.34);
  background: rgba(120, 53, 15, 0.2);
  color: #fde68a;
}

.trust-note {
  border: 1px solid rgba(0, 195, 227, 0.28);
  background: rgba(8, 47, 73, 0.28);
  color: #cffafe;
}

.field-control {
  min-height: 2.875rem;
  width: 100%;
  min-width: 0;
  border: 1px solid rgba(148, 163, 184, 0.34);
  border-radius: 0.75rem;
  background: #05070d;
  color: #f9fafb;
  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

.field-control::placeholder {
  color: #94a3b8;
}

.field-control:focus {
  border-color: #00c3e3;
  box-shadow: 0 0 0 1px rgba(0, 195, 227, 0.34);
}

.phone-field-row {
  display: grid;
  grid-template-columns: minmax(5.75rem, 0.42fr) minmax(0, 1fr);
  gap: 0.5rem;
  max-width: 100%;
}

.checkbox-row {
  display: flex;
  gap: 0.75rem;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 0.875rem;
  background: rgba(5, 7, 13, 0.58);
  padding: 0.75rem;
  color: #cbd5e1;
}

@media (max-width: 380px) {
  .phone-field-row {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 4: Update Button secondary contrast**

In `src/components/Button.tsx`, replace `variantClasses.secondary` with:

```ts
secondary:
  "border border-line bg-ink text-primary hover:border-blue/50 hover:bg-blue/10 hover:text-cyan",
```

- [ ] **Step 5: Update form control class usage**

In all four form components, replace input/select class strings with this pattern:

```tsx
className="field-control mt-2 px-4 py-2.5"
```

For phone rows, replace flex/grid wrappers with:

```tsx
<div className="phone-field-row mt-2">
  <select
    aria-label="Country code"
    className="field-control px-3 py-2.5"
    name="countryCode"
  >
    {countryCodes.map(([value, label], index) => (
      <option className="bg-ink" key={`${label}-${index}`} value={value}>
        {label}
      </option>
    ))}
  </select>
  <input
    className="field-control px-4 py-2.5"
    inputMode="numeric"
    name="mobile"
    placeholder="9876543210"
    required
    type="tel"
  />
</div>
```

For consent rows, replace loose labels with:

```tsx
<label className="checkbox-row">
  <input className="mt-1 h-4 w-4 shrink-0 rounded border-line bg-ink accent-blue" name="consent" required type="checkbox" />
  <span>
    I agree that Taxblock may contact me about this enquiry. I will not share PAN, income figures, passwords, OTPs, or tax documents in this first-touch form.
  </span>
</label>
```

- [ ] **Step 6: Verify**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "forms keep controls contained"
npm run lint
```

Expected: both commands exit `0`.

- [ ] **Step 7: Commit**

```bash
git add src/app/globals.css src/components/Button.tsx src/components/ServiceLeadForm.tsx src/components/ContactForm.tsx src/components/CareerApplicationForm.tsx src/components/AuthForm.tsx tests/design-remediation.spec.ts
git commit -m "fix: normalize contrast and mobile form containment"
```

---

### Task 3: State-Driven Mobile Navigation And Canonical Links

**Files:**
- Modify: `src/components/Header.tsx`
- Modify: `src/components/ChatBubble.tsx`
- Modify: `src/app/[...slug]/page.tsx`
- Modify: `tests/design-remediation.spec.ts`

**Interfaces:**
- Consumes: existing `nav`, `serviceLinks`, and `dropdowns` arrays in `Header.tsx`.
- Produces: a stateful mobile menu that closes on route link click, backdrop click, `Escape`, and pathname change; canonical `/contact?...` chat links.

- [ ] **Step 1: Add explicit Escape/backdrop tests**

Append this test to `tests/design-remediation.spec.ts`:

```ts
test("mobile menu closes on Escape and backdrop click", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/about");

  await page.getByRole("button", { name: /open menu/i }).click();
  await expect(page.getByRole("navigation", { name: /mobile navigation/i })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: /mobile navigation/i })).toBeHidden();

  await page.getByRole("button", { name: /open menu/i }).click();
  await page.getByLabel(/close menu overlay/i).click({ position: { x: 10, y: 10 } });
  await expect(page.getByRole("navigation", { name: /mobile navigation/i })).toBeHidden();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "mobile menu"
```

Expected: FAIL because the current checkbox menu does not close reliably through application state.

- [ ] **Step 3: Replace checkbox state with React state**

In `src/components/Header.tsx`, update imports:

```tsx
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "./Button";
```

Inside `Header`, add:

```tsx
export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setOpenGroup(null);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setOpenGroup(null);
  };
```

Replace the mobile toggle label with:

```tsx
<button
  aria-expanded={mobileOpen}
  aria-label={mobileOpen ? "Close menu" : "Open menu"}
  className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-line text-secondary"
  onClick={() => setMobileOpen((current) => !current)}
  type="button"
>
  <span className="relative block h-4 w-5" aria-hidden="true">
    <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition ${mobileOpen ? "translate-y-2 rotate-45" : ""}`} />
    <span className={`absolute left-0 top-2 h-0.5 w-5 rounded bg-current transition ${mobileOpen ? "opacity-0" : ""}`} />
    <span className={`absolute left-0 top-4 h-0.5 w-5 rounded bg-current transition ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
  </span>
</button>
```

Replace the mobile overlay block with a conditional render:

```tsx
{mobileOpen ? (
  <div className="fixed inset-0 top-16 z-40 md:hidden">
    <button
      aria-label="Close menu overlay"
      className="absolute inset-0 cursor-pointer bg-black/80 backdrop-blur-md"
      onClick={closeMobileMenu}
      type="button"
    />
    <aside className="surface-card-strong absolute right-0 top-0 max-h-[calc(100dvh-4rem)] w-[min(22rem,88vw)] overflow-y-auto border-l border-line p-5 shadow-card">
      <nav className="flex min-h-[calc(100dvh-6.5rem)] flex-col gap-3" aria-label="Mobile navigation">
        {nav.map((item) => (
          <Link
            aria-current={pathname === item.href ? "page" : undefined}
            className={`focus-ring rounded-xl px-3 py-3 text-base font-medium ${pathname === item.href ? "bg-blue/15 text-primary" : "text-secondary hover:bg-panel"}`}
            href={item.href}
            key={item.label}
            onClick={closeMobileMenu}
          >
            {item.label}
          </Link>
        ))}
        {dropdowns.map((group) => (
          <div className="rounded-xl border border-line p-3" key={group.label}>
            <button
              aria-expanded={openGroup === group.label}
              className="flex w-full items-center justify-between text-left text-sm font-semibold text-primary"
              onClick={() => setOpenGroup((current) => (current === group.label ? null : group.label))}
              type="button"
            >
              {group.label}
              <span aria-hidden="true">{openGroup === group.label ? "-" : "+"}</span>
            </button>
            {openGroup === group.label ? (
              <div className="mt-3 grid gap-2">
                {group.links.map((item) => (
                  <Link
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`focus-ring rounded-lg px-3 py-2 text-sm ${pathname === item.href ? "bg-blue/15 text-primary" : "text-tertiary hover:bg-panel hover:text-primary"}`}
                    href={item.href}
                    key={item.label}
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </nav>
    </aside>
  </div>
) : null}
```

- [ ] **Step 4: Canonicalize chat intent links**

In `src/components/ChatBubble.tsx`, replace `serviceIntents` with:

```ts
const serviceIntents = [
  ["Assisted ITR", "/contact?service=assisted-itr-filing"],
  ["GST filing", "/contact?service=gst-return-filing"],
  ["Bookkeeping", "/contact?service=bookkeeping-accounting"],
  ["Notice help", "/contact?service=notice-revision"]
];
```

Keep `/contact-us` as a route alias in `src/app/[...slug]/page.tsx` only if needed for backward compatibility, but internal links must use `/contact`.

- [ ] **Step 5: Verify**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "mobile menu|canonical contact"
npm run lint
```

Expected: both commands exit `0`.

- [ ] **Step 6: Commit**

```bash
git add src/components/Header.tsx src/components/ChatBubble.tsx src/app/[...slug]/page.tsx tests/design-remediation.spec.ts
git commit -m "fix: close mobile nav and canonicalize contact links"
```

---

### Task 4: Mobile Overlay Coordinator

**Files:**
- Create: `src/components/MobileOverlayCoordinator.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/components/ConsentBanner.tsx`
- Modify: `src/components/ChatBubble.tsx`
- Modify: `src/components/StickyMobileCta.tsx`
- Modify: `tests/design-remediation.spec.ts`

**Interfaces:**
- Consumes: `taxblock_marketing_consent` localStorage key from `ConsentBanner`.
- Produces: `MobileOverlayProvider`, `useMobileOverlay`, and `useLeadFormFocusHandlers`.

- [ ] **Step 1: Add a first-visit overlay regression**

Append this test to `tests/design-remediation.spec.ts`:

```ts
test("first visit service page keeps cookie consent compact and non-blocking", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.removeItem("taxblock_marketing_consent"));
  await page.goto("/services/assisted-itr-filing");
  await expect(page.getByRole("region", { name: /cookie consent/i })).toBeVisible();
  await page.locator("#plans").scrollIntoViewIfNeeded();
  await expect(page.getByRole("heading", { name: /plans available/i })).toBeVisible();
  await expectNoHorizontalOverflow(page);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "first visit service page"
```

Expected: FAIL because the consent banner and mobile sticky widgets can crowd the same viewport.

- [ ] **Step 3: Create overlay coordinator**

Create `src/components/MobileOverlayCoordinator.tsx`:

```tsx
"use client";

import { createContext, useCallback, useContext, useMemo, useState, type FocusEventHandler, type ReactNode } from "react";

type ConsentChoice = "unset" | "accepted" | "declined";

type MobileOverlayState = {
  chatOpen: boolean;
  consentChoice: ConsentChoice;
  leadFormFocused: boolean;
  setChatOpen: (open: boolean) => void;
  setConsentChoice: (choice: ConsentChoice) => void;
  setLeadFormFocused: (focused: boolean) => void;
};

const MobileOverlayContext = createContext<MobileOverlayState | null>(null);

export function MobileOverlayProvider({ children }: { children: ReactNode }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [consentChoice, setConsentChoice] = useState<ConsentChoice>("unset");
  const [leadFormFocused, setLeadFormFocused] = useState(false);

  const value = useMemo(
    () => ({
      chatOpen,
      consentChoice,
      leadFormFocused,
      setChatOpen,
      setConsentChoice,
      setLeadFormFocused
    }),
    [chatOpen, consentChoice, leadFormFocused]
  );

  return <MobileOverlayContext.Provider value={value}>{children}</MobileOverlayContext.Provider>;
}

export function useMobileOverlay() {
  const value = useContext(MobileOverlayContext);
  if (!value) {
    throw new Error("useMobileOverlay must be used inside MobileOverlayProvider");
  }
  return value;
}

export function useLeadFormFocusHandlers() {
  const { setLeadFormFocused } = useMobileOverlay();

  const onFocusCapture: FocusEventHandler<HTMLElement> = useCallback(() => {
    setLeadFormFocused(true);
  }, [setLeadFormFocused]);

  const onBlurCapture: FocusEventHandler<HTMLElement> = useCallback((event) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setLeadFormFocused(false);
    }
  }, [setLeadFormFocused]);

  return { onFocusCapture, onBlurCapture };
}
```

- [ ] **Step 4: Wrap root layout**

In `src/app/layout.tsx`, import and wrap interactive globals:

```tsx
import { MobileOverlayProvider } from "@/components/MobileOverlayCoordinator";
```

Use:

```tsx
<MobileOverlayProvider>
  <Header />
  <div className="pt-16">{children}</div>
  <Footer />
  <ChatBubble />
  <ConsentBanner />
</MobileOverlayProvider>
```

- [ ] **Step 5: Connect ConsentBanner**

In `src/components/ConsentBanner.tsx`, import:

```tsx
import { useMobileOverlay } from "./MobileOverlayCoordinator";
```

Inside `ConsentBanner`, add:

```tsx
const { setConsentChoice } = useMobileOverlay();
```

In the `useEffect`, after the `gtag` call, add:

```tsx
setConsentChoice(choice);
```

Change the section to:

```tsx
<section
  aria-label="Cookie consent"
  className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-2xl border border-line bg-ink/95 p-3 shadow-card backdrop-blur-xl sm:p-4"
  role="region"
>
```

- [ ] **Step 6: Connect ChatBubble and StickyMobileCta**

In `ChatBubble.tsx`, import `useMobileOverlay`, then mirror open state:

```tsx
const { setChatOpen } = useMobileOverlay();

useEffect(() => {
  setChatOpen(open);
}, [open, setChatOpen]);
```

Use a consistent toggle policy:

```ts
const useMobileEdgeTab = false;
const mobileBottomOffsetClass = isServicePage ? "bottom-24" : "bottom-5";
```

In `StickyMobileCta.tsx`, import `useMobileOverlay` and hide when it would obstruct:

```tsx
const { chatOpen, consentChoice, leadFormFocused } = useMobileOverlay();

if (chatOpen || leadFormFocused || consentChoice === "unset") {
  return null;
}
```

- [ ] **Step 7: Verify**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "sticky widgets|first visit service page"
npm run lint
npm run typecheck
```

Expected: all commands exit `0`.

- [ ] **Step 8: Commit**

```bash
git add src/components/MobileOverlayCoordinator.tsx src/app/layout.tsx src/components/ConsentBanner.tsx src/components/ChatBubble.tsx src/components/StickyMobileCta.tsx tests/design-remediation.spec.ts
git commit -m "fix: coordinate mobile overlays"
```

---

### Task 5: Lead Forms And Above-Fold Completion Context

**Files:**
- Modify: `src/components/ServiceLeadForm.tsx`
- Modify: `src/components/ContactForm.tsx`
- Modify: `src/components/CareerApplicationForm.tsx`
- Modify: `src/components/AuthForm.tsx`
- Modify: `src/app/[...slug]/page.tsx`
- Modify: `tests/design-remediation.spec.ts`

**Interfaces:**
- Consumes: `useLeadFormFocusHandlers()` from Task 4 and CSS classes from Task 2.
- Produces: critical forms that expose consent/submit context before or immediately after the first field group and notify sticky overlay state on focus.

- [ ] **Step 1: Add visible completion-path tests**

Append this test to `tests/design-remediation.spec.ts`:

```ts
test("contact and careers show form completion path in the first mobile journey", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const route of ["/contact", "/careers"]) {
    await page.goto(route);
    await expect(page.getByRole("link", { name: /send enquiry|apply now/i }).or(page.getByRole("button", { name: /send message|submit application/i }))).toBeVisible();
    await expect(page.getByText(/consent|contact me|job application/i).first()).toBeVisible();
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "completion path"
```

Expected: FAIL because form submit/consent context is not reliably visible early on mobile.

- [ ] **Step 3: Wire service form focus handlers**

In `src/components/ServiceLeadForm.tsx`, import:

```tsx
import { useLeadFormFocusHandlers } from "./MobileOverlayCoordinator";
```

Inside the component:

```tsx
const focusHandlers = useLeadFormFocusHandlers();
```

On the section:

```tsx
<section
  className={`surface-card rounded-2xl ${compact ? "p-5" : "p-6 sm:p-7"}`}
  id="service-lead-form"
  onBlurCapture={focusHandlers.onBlurCapture}
  onFocusCapture={focusHandlers.onFocusCapture}
>
```

Keep the existing `handleFormStart` on the `<form>` with:

```tsx
onFocusCapture={handleFormStart}
```

- [ ] **Step 4: Move completion context above fields**

In `ContactForm.tsx` and `CareerApplicationForm.tsx`, place this immediately below the heading paragraph:

```tsx
<div className="trust-note mt-4 rounded-xl p-3 text-sm leading-6">
  Submit the form after the consent row. Do not include PAN, passwords, OTPs, income figures, or tax documents in this first message.
</div>
```

For careers, use:

```tsx
<div className="trust-note mt-4 rounded-xl p-3 text-sm leading-6">
  Submit the application after the consent row. Do not include government IDs, passwords, or private financial documents in this first message.
</div>
```

- [ ] **Step 5: Add mobile anchors near contact and careers hero**

In `ContactPage`, insert after `PageHero`:

```tsx
<div className="sticky top-16 z-20 border-b border-line bg-ink/95 px-4 py-3 backdrop-blur md:hidden">
  <a className="focus-ring inline-flex w-full justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white" href="#contact-form">
    Send enquiry
  </a>
</div>
```

Add `id="contact-form"` to the `ContactForm` root `<form>`.

In `CareersPage`, insert after `PageHero`:

```tsx
<div className="sticky top-16 z-20 border-b border-line bg-ink/95 px-4 py-3 backdrop-blur md:hidden">
  <a className="focus-ring inline-flex w-full justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white" href="#career-form">
    Apply now
  </a>
</div>
```

Add `id="career-form"` to the `CareerApplicationForm` root `<form>`.

- [ ] **Step 6: Move auth preview warning before action**

In `src/components/AuthForm.tsx`, replace the bottom preview paragraph and Link action with:

```tsx
<p className="warning-copy mt-6 rounded-xl p-3 text-center text-xs leading-5">
  Preview only: no account is created, no credentials are authenticated, no payment is charged, and no data is saved.
</p>
<button
  className="focus-ring mt-4 inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue/20 transition-all duration-300 hover:scale-[1.03] hover:shadow-glow active:scale-[0.98]"
  type="submit"
>
  {isLogin ? "Continue" : "Sign Up"}
</button>
```

The existing `handleSubmit` already routes after validation, so this keeps the preview warning before action.

- [ ] **Step 7: Verify**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "completion path|auth preview|paid service form"
npm run lint
npm run typecheck
```

Expected: all commands exit `0`.

- [ ] **Step 8: Commit**

```bash
git add src/components/ServiceLeadForm.tsx src/components/ContactForm.tsx src/components/CareerApplicationForm.tsx src/components/AuthForm.tsx src/app/[...slug]/page.tsx tests/design-remediation.spec.ts
git commit -m "fix: expose mobile form completion paths"
```

---

### Task 6: Service Conversion Hierarchy And Scrolled Identity

**Files:**
- Modify: `src/lib/content.ts`
- Modify: `src/app/[...slug]/page.tsx`
- Modify: `src/components/PlanSelector.tsx`
- Modify: `src/components/Cards.tsx`
- Modify: `tests/design-remediation.spec.ts`

**Interfaces:**
- Consumes: existing `serviceDetailContent`, `serviceDetails`, `assistedPlans`, `selfPlans`, and `ServiceLeadForm`.
- Produces: consistent service CTA labels, one primary enquiry funnel, specific process copy, clearer comparison flow, and a compact service identity bar on mobile scroll.

- [ ] **Step 1: Add CTA and identity tests**

Append this test to `tests/design-remediation.spec.ts`:

```ts
test("paid service pages expose one primary enquiry funnel and mobile identity", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const route of ["/services/assisted-itr-filing", "/services/gst-return-filing", "/services/bookkeeping-accounting"]) {
    await page.goto(route);
    await expect(page.getByRole("link", { name: /request scope review/i }).first()).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 700));
    await expect(page.getByRole("region", { name: /current service/i })).toBeVisible();
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "primary enquiry funnel"
```

Expected: FAIL because current CTA labels and scrolled service identity are inconsistent.

- [ ] **Step 3: Standardize service CTA labels**

In `src/lib/content.ts`, update paid service detail entries so `primaryCta` and `secondaryCta` follow this pattern:

```ts
primaryCta: "Request scope review",
secondaryCta: "Call Taxblock",
```

Use this mapping for service-specific helper text:

```ts
ctaMicrocopy: "Share basic contact details first. Taxblock confirms the service scope before documents, payment, or filing work begins.",
```

- [ ] **Step 4: Make next steps service-specific**

In `src/app/[...slug]/page.tsx`, update `getServiceNextSteps` to consume `service.timeline` first:

```tsx
function getServiceNextSteps(service: ServiceDetail) {
  if (service.timeline.length >= 3) {
    return service.timeline.slice(0, 3).map((step) => `${step.title}: ${step.body}`);
  }

  return service.processSteps.slice(0, 3).map((step) => `${step.title}: ${step.body}`);
}
```

- [ ] **Step 5: Add mobile service identity bar**

In `ServiceDetailPage`, add this after the hero section opening content and before later sections:

```tsx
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
```

- [ ] **Step 6: Demote competing service CTAs**

In `ServiceDetailPage`:

- Keep the hero primary CTA as `#service-lead-form`.
- Change hero secondary CTA to `tel:+919890080008` for paid pages.
- Move auth links into a muted `Already using Taxblock?` note below the lead form.
- Move `Related services` below the document checklist/FAQ block and label it `Still comparing services?`.
- Keep `Call` and `WhatsApp` inside the form-side support area as secondary actions.

Use this paid hero CTA block:

```tsx
<div className="mt-8 flex flex-col gap-3 sm:flex-row">
  <Button href="#service-lead-form" size="lg">
    {service.primaryCta}
  </Button>
  <Button href={callHref} size="lg" variant="secondary">
    {service.secondaryCta}
  </Button>
</div>
```

- [ ] **Step 7: Clarify plan comparison flow**

In the `#plans` section, replace `Need help choosing?` with:

```tsx
<Link className="text-sm font-semibold text-cyan transition-colors hover:text-primary" href="#service-lead-form">
  Ask Taxblock to choose the right scope
</Link>
```

In `PlanSelector.tsx`, ensure selecting a plan still fires `plan_select`, but the final action should point to enquiry or checkout only when production-ready. Use `Request review for this plan` as the visible action label.

- [ ] **Step 8: Verify**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "primary enquiry funnel"
npm run test:e2e -- tests/ad-readiness.spec.ts --project=mobile-chrome
npm run lint
```

Expected: all commands exit `0`.

- [ ] **Step 9: Commit**

```bash
git add src/lib/content.ts src/app/[...slug]/page.tsx src/components/PlanSelector.tsx src/components/Cards.tsx tests/design-remediation.spec.ts
git commit -m "fix: clarify service conversion hierarchy"
```

---

### Task 7: Legal, Auth, Dashboard, Tools, And About Trust States

**Files:**
- Modify: `src/lib/content.ts`
- Modify: `src/app/[...slug]/page.tsx`
- Modify: `src/components/AuthForm.tsx`
- Modify: `src/components/DashboardServiceSummary.tsx`
- Modify: `src/components/Footer.tsx`
- Modify: `tests/design-remediation.spec.ts`

**Interfaces:**
- Consumes: existing `legalPages`, `AuthForm`, `DashboardServiceSummary`, and `ToolsPage`.
- Produces: legal metadata, visible preview boundaries, real next steps from tools/dashboard, and single-source about trust hierarchy.

- [ ] **Step 1: Add tests for tools/dashboard/about states**

Append this to `tests/design-remediation.spec.ts`:

```ts
test("dashboard is framed as a static preview with real next actions", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page.getByText(/static preview/i)).toBeVisible();
  await expect(page.getByText(/no account|no order|no document workspace is live/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /compare services/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /contact support/i })).toBeVisible();
});

test("about page avoids duplicate establishment badge hierarchy", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByText(/est\. 2019/i)).toHaveCount(1);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run:

```bash
npm run test:design -- --project=desktop-chrome --grep "dashboard|about page"
```

Expected: FAIL because dashboard is generic and about repeats establishment proof.

- [ ] **Step 3: Extend legal page content model**

In `src/lib/content.ts`, update the legal page type to include:

```ts
type LegalPageContent = {
  title: string;
  subtitle: string;
  effectiveDate: string;
  lastUpdated: string;
  owner: string;
  contact: string;
  sections: LegalSection[];
};
```

Set each page:

```ts
effectiveDate: "2026-07-08",
lastUpdated: "2026-07-08",
owner: "Taxblock Professional Services Private Limited",
contact: "incometax@taxblock.in",
```

- [ ] **Step 4: Render legal trust metadata and quick nav**

In `LegalPage`, insert after subtitle:

```tsx
<div className="surface-card mt-6 grid gap-3 rounded-2xl p-4 text-sm sm:grid-cols-2">
  <p><span className="font-semibold text-primary">Effective date:</span> {page.effectiveDate}</p>
  <p><span className="font-semibold text-primary">Last updated:</span> {page.lastUpdated}</p>
  <p><span className="font-semibold text-primary">Owner:</span> {page.owner}</p>
  <p>
    <span className="font-semibold text-primary">Contact / grievance:</span>{" "}
    <a className="text-cyan hover:text-primary" href={`mailto:${page.contact}`}>{page.contact}</a>
  </p>
</div>
<nav aria-label="Legal sections" className="mt-6 flex flex-wrap gap-2">
  {page.sections.map((section) => (
    <a className="rounded-full border border-line px-3 py-1.5 text-sm text-secondary hover:border-cyan/45 hover:text-cyan" href={`#${section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} key={section.heading}>
      {section.heading}
    </a>
  ))}
</nav>
```

Add matching `id` to each section:

```tsx
<section id={section.heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")} key={section.heading}>
```

- [ ] **Step 5: Convert tools dead-end into routed alternatives**

In `ToolsPage`, replace each coming-soon text-only card with this data shape:

```tsx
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
```

- [ ] **Step 6: Frame dashboard preview**

In `DashboardPage`, insert above `DashboardServiceSummary`:

```tsx
<div className="warning-copy mb-6 rounded-2xl p-5 text-sm leading-6">
  Static preview: no account, order, payment, upload, or document workspace is live here yet.
</div>
<div className="mb-8 flex flex-col gap-3 sm:flex-row">
  <Button href="/services" variant="primary">Compare services</Button>
  <Button href="/contact" variant="secondary">Contact support</Button>
</div>
```

- [ ] **Step 7: Remove duplicated about badge**

In `AboutPage`, remove either the `eyebrow` establishment text or the `badge` establishment card. Keep only:

```tsx
eyebrow="Taxblock Professional Services"
```

and keep the establishment year in the body copy once.

- [ ] **Step 8: Verify**

Run:

```bash
npm run test:design -- --project=desktop-chrome --grep "legal|dashboard|tools|about"
npm run lint
npm run typecheck
```

Expected: all commands exit `0`.

- [ ] **Step 9: Commit**

```bash
git add src/lib/content.ts src/app/[...slug]/page.tsx src/components/AuthForm.tsx src/components/DashboardServiceSummary.tsx src/components/Footer.tsx tests/design-remediation.spec.ts
git commit -m "fix: add trust metadata and preview boundaries"
```

---

### Task 8: Homepage, Services Hub, FAQ, And Blog Readability

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/app/[...slug]/page.tsx`
- Modify: `src/lib/content.ts`
- Modify: `src/components/FaqSearch.tsx`
- Modify: `src/components/BlogBrowser.tsx`
- Modify: `tests/design-remediation.spec.ts`

**Interfaces:**
- Consumes: existing `situationPaths`, `servicePathways`, `faqItems`, `blogPosts`, and `blogTopics`.
- Produces: higher-information decision cards, tighter services hub, curated FAQ default, compact blog filters, and standardized blog card fallback imagery.

- [ ] **Step 1: Add page readability tests**

Append this to `tests/design-remediation.spec.ts`:

```ts
test("homepage and services expose decision criteria before generic catalog", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByText(/best for/i).first()).toBeVisible();
  await expect(page.getByText(/use this if/i).first()).toBeVisible();

  await page.goto("/services");
  await expect(page.getByText(/documents needed/i).first()).toBeVisible();
  await expect(page.getByText(/go here if/i).first()).toBeVisible();
});

test("FAQ default is curated and blog filters stay compact on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/faq");
  await expect(page.locator("[data-faq-result='true']")).toHaveCount(12);

  await page.goto("/blogs");
  const filterBox = page.getByTestId("blog-filter-bar");
  await expect(filterBox).toBeVisible();
  const box = await filterBox.boundingBox();
  expect(box?.height ?? 999).toBeLessThanOrEqual(180);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "decision criteria|FAQ default"
```

Expected: FAIL because decision cards are generic, FAQ lacks count markers, and blog filters can occupy too much space.

- [ ] **Step 3: Enrich homepage situation cards**

In `src/app/page.tsx`, replace `situationPaths` items with this shape:

```ts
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
```

Render each card with:

```tsx
<p className="mt-3 text-xs font-semibold uppercase tracking-wide text-cyan">Best for</p>
<p className="mt-1 text-sm leading-6 text-tertiary">{path.bestFor}</p>
<p className="mt-3 text-xs font-semibold uppercase tracking-wide text-cyan">Use this if</p>
<p className="mt-1 text-sm leading-6 text-tertiary">{path.useThisIf}</p>
<p className="mt-3 text-xs leading-5 text-muted">{path.notFor}</p>
```

- [ ] **Step 4: Tighten services hub decision cards**

In `ServicesPage`, update `servicePathways` rendering to show:

```tsx
<p className="mt-3 text-xs font-semibold uppercase tracking-wide text-cyan">Documents needed</p>
<p className="mt-1 text-sm leading-6 text-tertiary">{pathway.documents}</p>
<p className="mt-3 text-xs font-semibold uppercase tracking-wide text-cyan">Go here if</p>
<p className="mt-1 text-sm leading-6 text-tertiary">{pathway.signal}</p>
```

Move the catalog section so it follows the pathway chooser directly and reduce hero spacing for `/services` by using `variant="compact"` or a smaller services-specific `PageHero` spacing class.

- [ ] **Step 5: Curate FAQ default**

In `FaqSearch.tsx`, add:

```tsx
const curatedDefault = filtered.slice(0, category === "All" && !query.trim() ? 12 : filtered.length);
```

Render with data markers:

```tsx
<Accordion
  items={curatedDefault.length ? curatedDefault : [{ question: "No results found", answer: "Try another search term." }]}
  itemProps={{ "data-faq-result": "true" }}
/>
```

If `Accordion` does not accept `itemProps`, add that prop in `src/components/Accordion.tsx`:

```tsx
export type AccordionProps = {
  items: FaqItem[];
  itemProps?: Record<string, string>;
};
```

and spread `itemProps` onto each rendered FAQ wrapper.

- [ ] **Step 6: Compact blog filters and standardize cards**

In `BlogBrowser.tsx`, add `data-testid="blog-filter-bar"` to the filter wrapper:

```tsx
<div className="mb-6 grid gap-3 rounded-2xl border border-line bg-ink/70 p-3 sm:flex sm:flex-wrap sm:items-center" data-testid="blog-filter-bar">
```

Show only first six topic buttons on mobile and place the remainder in a native select:

```tsx
const primaryTopics = topics.slice(0, 6);
const secondaryTopics = topics.slice(6);
```

Use fallback card media when `post.image` is missing:

```tsx
<div className="aspect-[16/10] overflow-hidden border-b border-line bg-[linear-gradient(135deg,rgba(0,195,227,0.16),rgba(83,126,244,0.18))]">
  {post.image ? (
    <Image alt="" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" height={240} src={post.image} unoptimized width={420} />
  ) : (
    <div className="flex h-full items-end p-4 text-sm font-semibold text-primary">{post.category}</div>
  )}
</div>
```

Use line clamps:

```tsx
<h3 className="mt-1 line-clamp-3 text-lg font-semibold leading-7 text-primary transition group-hover:text-cyan">{post.title}</h3>
{post.excerpt ? <p className="mt-2 line-clamp-3 text-sm leading-6 text-tertiary">{post.excerpt}</p> : null}
```

Add `.line-clamp-3` to `globals.css` if Tailwind line-clamp is not enabled:

```css
.line-clamp-3 {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}
```

- [ ] **Step 7: Verify**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "decision criteria|FAQ default"
npm run lint
npm run typecheck
```

Expected: all commands exit `0`.

- [ ] **Step 8: Commit**

```bash
git add src/app/page.tsx src/app/[...slug]/page.tsx src/lib/content.ts src/components/FaqSearch.tsx src/components/Accordion.tsx src/components/BlogBrowser.tsx src/app/globals.css tests/design-remediation.spec.ts
git commit -m "fix: improve route readability and decision clarity"
```

---

### Task 9: Debug Widget Audit And Final Visual QA

**Files:**
- Modify: `tests/design-remediation.spec.ts`
- Modify: `local/capture-mobile.mjs`
- Create: `docs/design-remediation-qa.md`

**Interfaces:**
- Consumes: all tasks above and existing screenshot evidence under `/private/tmp/taxblock-visual-audit-20260708`.
- Produces: final QA record, proof that the debug `N` widget is absent from static output or documented as dev-only, and a passing build/test suite.

- [ ] **Step 1: Add debug widget absence test**

Append this to `tests/design-remediation.spec.ts`:

```ts
test("no debug launcher is visible in static-facing routes", async ({ page }) => {
  for (const route of ["/", "/services/bookkeeping-accounting", "/contact", "/blogs", "/tools"]) {
    await page.goto(route);
    await expect(page.getByText(/^N$/)).toHaveCount(0);
  }
});
```

- [ ] **Step 2: Run the test and classify the widget**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "debug launcher"
```

Expected:

- PASS means no app-owned debug launcher is rendered in tested routes.
- FAIL means inspect the DOM selector in Playwright trace and remove or guard the source so it only renders in development diagnostics that are not shipped.

- [ ] **Step 3: Extend screenshot capture widths**

Modify `local/capture-mobile.mjs` so the viewport list includes:

```js
const viewports = [
  { name: "mobile-360", width: 360, height: 844 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "mobile-430", width: 430, height: 932 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "tablet-1024", width: 1024, height: 1366 },
  { name: "desktop-1366", width: 1366, height: 900 }
];
```

Ensure the route list includes every route from `src/lib/content.ts`.

- [ ] **Step 4: Create QA record**

Create `docs/design-remediation-qa.md`:

```markdown
# Taxblock Design Remediation QA

## Fixed Problem Classes

- Low-contrast grey cards and text are replaced with shared high-contrast surfaces.
- Mobile form controls stay contained at 360, 390, 430, 768, and 1024 widths.
- Mobile menu closes on link click, backdrop click, Escape, and route change.
- Cookie, chat, and sticky CTA overlays no longer cover service forms or plan comparison.
- Service pages expose one primary enquiry path and a mobile scrolled identity cue.
- Legal pages show effective date, last updated date, owner, contact/grievance path, and quick nav.
- Auth/dashboard/tools preview surfaces show clear boundaries and real next actions.
- FAQ, blog, homepage, and services hub reduce scan load and expose decision criteria.
- Chat intent links use canonical `/contact?...` paths.

## Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run test:design
npm run build
```

## Visual Capture

- Baseline screenshots: `/private/tmp/taxblock-visual-audit-20260708`
- Final screenshots: `local/`

## Debug Widget Result

Record whether the visible `N` widget was app-owned, dev-only, or removed from static output after testing.
```

- [ ] **Step 5: Run full verification**

Run:

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run test:design
npm run build
```

Expected: all commands exit `0`.

- [ ] **Step 6: Capture final screenshots**

Run:

```bash
node local/capture-mobile.mjs
```

Expected: screenshots are written for all routes and viewports without script errors.

- [ ] **Step 7: Commit**

```bash
git add tests/design-remediation.spec.ts local/capture-mobile.mjs docs/design-remediation-qa.md
git commit -m "test: archive design remediation QA"
```

---

### Task 10: Service Detail Contrast And Price Token Lock

**Files:**
- Modify: `tests/design-remediation.spec.ts`
- Modify: `src/app/globals.css`
- Modify: `src/app/[...slug]/page.tsx`

**Interfaces:**
- Consumes: `serviceDetails`, `paidServiceLandingSlugs`, and the `ServiceDetailPage` layout in `src/app/[...slug]/page.tsx`.
- Produces: reusable classes `service-evidence-card`, `service-proof-card`, `service-card-heading`, `service-card-copy`, `service-card-muted`, `service-price-token`, and `service-category-pill`; test IDs `service-prep-card`, `service-proof-card`, and `service-starting-price`.

- [ ] **Step 1: Add failing route-level contrast and price wrapping tests**

Append these tests inside the existing `test.describe("mobile design remediation", () => { ... })` block in `tests/design-remediation.spec.ts`:

```ts
const serviceDetailRoutes = [
  "/services/assisted-itr-filing",
  "/services/self-itr-filing",
  "/services/gst-return-filing",
  "/services/bookkeeping-accounting",
  "/services/tax-audit-business-audit",
  "/services/notice-revision",
  "/services/nri-foreign-asset-us-tax"
];

const paidServiceDetailRoutes = serviceDetailRoutes.filter((route) => route !== "/services/self-itr-filing");

function parseRgb(value: string) {
  const match = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3])] as const;
}

function relativeLuminance([red, green, blue]: readonly [number, number, number]) {
  const channel = [red, green, blue].map((value) => {
    const normalized = value / 255;
    return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channel[0] + 0.7152 * channel[1] + 0.0722 * channel[2];
}

function contrastRatio(foreground: readonly [number, number, number], background: readonly [number, number, number]) {
  const lighter = Math.max(relativeLuminance(foreground), relativeLuminance(background));
  const darker = Math.min(relativeLuminance(foreground), relativeLuminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

async function expectReadableCard(page: Page, testId: string) {
  const result = await page.getByTestId(testId).evaluate((card) => {
    const cardStyle = window.getComputedStyle(card);
    const background = cardStyle.backgroundColor;
    const textNodes = Array.from(card.querySelectorAll("p, h2, li, span"))
      .filter((node) => (node.textContent ?? "").trim().length > 0)
      .slice(0, 8)
      .map((node) => ({
        text: node.textContent?.trim() ?? "",
        color: window.getComputedStyle(node).color
      }));

    return { background, textNodes };
  });

  const background = parseRgb(result.background);
  expect(background).not.toBeNull();

  for (const node of result.textNodes) {
    const foreground = parseRgb(node.color);
    expect(foreground, `No RGB color for "${node.text}"`).not.toBeNull();
    expect(contrastRatio(foreground!, background!), `"${node.text}" contrast in ${testId}`).toBeGreaterThanOrEqual(4.5);
  }
}

test("service detail evidence cards stay readable on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const route of serviceDetailRoutes) {
    await page.goto(route);
    await expectReadableCard(page, "service-proof-card");
  }

  for (const route of paidServiceDetailRoutes) {
    await page.goto(route);
    await expectReadableCard(page, "service-prep-card");
  }
});

test("tax audit starting price stays on one visual line on mobile", async ({ page }) => {
  for (const width of [360, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/services/tax-audit-business-audit");
    const price = page.getByTestId("service-starting-price");
    await expect(price).toHaveText("₹16,999");

    const metrics = await price.evaluate((element) => {
      const style = window.getComputedStyle(element);
      return {
        height: element.getBoundingClientRect().height,
        lineHeight: Number.parseFloat(style.lineHeight),
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
        whiteSpace: style.whiteSpace
      };
    });

    expect(metrics.whiteSpace).toBe("nowrap");
    expect(metrics.height).toBeLessThanOrEqual(metrics.lineHeight * 1.25);
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth + 1);
  }
});
```

- [ ] **Step 2: Run tests to verify they fail before the fix**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "service detail evidence cards|tax audit starting price"
```

Expected:

- FAIL on `service-prep-card`, `service-proof-card`, or `service-starting-price` test IDs before the implementation adds them.
- If test IDs already exist from another branch, FAIL on contrast below `4.5` for the grey cards or on the multi-line `₹16,999` price at `390px`.

- [ ] **Step 3: Add explicit service-detail surface and price CSS**

Append these classes to `src/app/globals.css` after the existing `.glass` block:

```css
.service-evidence-card,
.service-proof-card {
  border: 1px solid rgba(148, 163, 184, 0.26);
  background-color: #0d111a;
  color: #e5e7eb;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.28);
}

.service-proof-card {
  border-color: rgba(0, 195, 227, 0.3);
  background-color: #101827;
  background-image: linear-gradient(180deg, #101827 0%, #0b1019 100%);
}

.service-card-heading {
  color: #f9fafb;
}

.service-card-copy {
  color: #dbe4f0;
}

.service-card-muted {
  color: #c4cfdd;
}

.service-price-token {
  display: inline-block;
  max-width: 100%;
  white-space: nowrap;
  word-break: normal;
  overflow-wrap: normal;
  line-height: 1;
  font-size: clamp(2.6rem, 12vw, 3.5rem);
}

.service-category-pill {
  max-width: min(46vw, 13rem);
  overflow-wrap: normal;
  word-break: normal;
}
```

- [ ] **Step 4: Replace fragile service-detail card classes**

In `src/app/[...slug]/page.tsx`, replace the paid-service preparation card block in `ServiceDetailPage` with:

```tsx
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
```

In the `aside` starting-price header, replace the current price/category header with:

```tsx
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
```

In the `Support proof` section, replace the section opening and text classes with:

```tsx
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
```

This intentionally removes `bg-panel/70` from the cards because `panel` is defined as an `rgba(...)` custom color in `tailwind.config.ts`; opacity modifiers on that token can render as a light grey surface on mobile builds.

- [ ] **Step 5: Verify the focused fixes**

Run:

```bash
npm run test:design -- --project=mobile-chrome --grep "service detail evidence cards|tax audit starting price"
npm run lint
```

Expected: both commands exit `0`; the tax-audit price remains `₹16,999` on one line at `360`, `390`, and `430` widths.

- [ ] **Step 6: Capture visual evidence for affected routes**

Run:

```bash
node local/capture-mobile.mjs
```

Expected: updated screenshots are written under `local/` for the affected routes, including:

- `local/mobile-390__services__assisted-itr-filing.png`
- `local/mobile-390__services__self-itr-filing.png`
- `local/mobile-390__services__gst-return-filing.png`
- `local/mobile-390__services__tax-audit-business-audit.png`
- `local/mobile-360__services__tax-audit-business-audit.png`
- `local/mobile-430__services__tax-audit-business-audit.png`

- [ ] **Step 7: Commit**

```bash
git add tests/design-remediation.spec.ts src/app/globals.css 'src/app/[...slug]/page.tsx' local/mobile-390__services__assisted-itr-filing.png local/mobile-390__services__self-itr-filing.png local/mobile-390__services__gst-return-filing.png local/mobile-390__services__tax-audit-business-audit.png local/mobile-360__services__tax-audit-business-audit.png local/mobile-430__services__tax-audit-business-audit.png
git commit -m "fix: restore service detail readability"
```

---

## Self-Review Checklist

- [ ] Every listed design problem maps to at least one task in this plan.
- [ ] Current grey-card regressions on `/services/gst-return-filing`, `/services/assisted-itr-filing`, `/services/self-itr-filing`, `/services/bookkeeping-accounting`, `/services/tax-audit-business-audit`, `/services/notice-revision`, and `/services/nri-foreign-asset-us-tax` are covered by contrast tests.
- [ ] `/services/tax-audit-business-audit` keeps `₹16,999` on one line at `360`, `390`, and `430` widths.
- [ ] No task requires changing unrelated workspace files outside `site-rebuild`.
- [ ] Every task has a failing test or concrete QA check before implementation.
- [ ] Every task ends with verification commands and a focused commit.
- [ ] Canonical internal links use `/contact`, while `/contact-us` remains only as an optional alias.
- [ ] Mobile overlay behavior is coordinated through one shared state surface.
- [ ] Service pages keep one primary conversion funnel and demote secondary actions.
- [ ] Legal/auth/dashboard/tools routes clearly state trust or preview boundaries before action.
- [ ] Final verification includes `npm run lint`, `npm run typecheck`, `npm run test`, `npm run test:e2e`, `npm run test:design`, `npm run build`, and screenshot capture.

## Execution Handoff

Plan complete and saved to `plan.md`.

Two execution options:

1. **Subagent-Driven (recommended)** - dispatch a fresh subagent per task, review between tasks, fast iteration.
2. **Inline Execution** - execute tasks in this session using `superpowers:executing-plans`, batch execution with checkpoints.
