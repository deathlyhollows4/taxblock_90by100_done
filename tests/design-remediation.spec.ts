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
    const mobileNav = page.getByRole("navigation", { name: /mobile navigation/i });
    await page.getByRole("button", { name: /open menu/i }).click();
    await page.getByRole("button", { name: /tax services/i }).click();
    await mobileNav.getByRole("link", { name: /bookkeeping/i }).click();
    await expect(page).toHaveURL(/\/services\/bookkeeping-accounting$/);
    await expect(mobileNav).toBeHidden();
    await expect(page.getByRole("heading", { name: "Bookkeeping & Accounting", exact: true }).first()).toBeVisible();
  });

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

  test("mobile menu closes after pathname changes outside the menu click-close path", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/about");

    const mobileNav = page.getByRole("navigation", { name: /mobile navigation/i });
    await page.getByRole("button", { name: /open menu/i }).click();
    await expect(mobileNav).toBeVisible();

    await page.getByRole("banner").getByRole("link", { name: /taxblock home/i }).click({ force: true });

    await expect(page).toHaveURL(/\/$/);
    await expect(mobileNav).toBeHidden();
  });

  test("current route is marked in mobile navigation only for the active link", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/about");

    const mobileNav = page.getByRole("navigation", { name: /mobile navigation/i });
    await page.getByRole("button", { name: /open menu/i }).click();
    await page.getByRole("button", { name: /company/i }).click();

    await expect(mobileNav.getByRole("link", { name: "About Us", exact: true })).toHaveAttribute("aria-current", "page");
    await expect(mobileNav.getByRole("link", { name: "Contact Us", exact: true }).first()).not.toHaveAttribute("aria-current", "page");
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
    await expect(consentBanner).toBeVisible();

    if (await stickyBar.isVisible()) {
      await expect(await boxesOverlap(stickyBar, nameInput)).toBe(false);
      await expect(await boxesOverlap(stickyBar, submitButton)).toBe(false);
    }

    await expect(await boxesOverlap(consentBanner, nameInput)).toBe(false);
    await expect(await boxesOverlap(consentBanner, submitButton)).toBe(false);
  });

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

  test("contact and careers show form completion path in the first mobile journey", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    for (const [route, ctaName, targetId, trustNote] of [
      [
        "/contact",
        "Send enquiry",
        "contact-form",
        "Submit the form after the consent row. Do not include PAN, passwords, OTPs, income figures, or tax documents in this first message."
      ],
      [
        "/careers",
        "Apply now",
        "career-form",
        "Submit the application after the consent row. Do not include government IDs, passwords, or private financial documents in this first message."
      ]
    ] as const) {
      await page.goto(route);

      const stickyCta = page.getByRole("link", { name: ctaName, exact: true });
      const form = page.locator(`#${targetId}`);
      const trustNoteBlock = form.locator(".trust-note").first();
      const firstFieldGroup = form.locator("label").first();

      await expect(stickyCta).toBeVisible();
      await expect(stickyCta).toHaveAttribute("href", `#${targetId}`);
      await expect(form).toBeVisible();
      await expect(trustNoteBlock).toHaveText(trustNote);
      await expect(firstFieldGroup).toBeVisible();

      const trustNoteBox = await trustNoteBlock.boundingBox();
      const firstFieldBox = await firstFieldGroup.boundingBox();
      expect(trustNoteBox && firstFieldBox ? trustNoteBox.y < firstFieldBox.y : false).toBe(true);
    }
  });

  test("first visit service page keeps cookie consent compact and non-blocking", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => localStorage.removeItem("taxblock_marketing_consent"));
    await page.goto("/services/assisted-itr-filing");
    const consentBanner = page.getByRole("region", { name: /cookie consent/i });
    const stickyBar = page.getByRole("navigation", { name: /quick contact/i });
    await expect(consentBanner).toBeVisible();
    await expect(stickyBar).toHaveCount(0);
    await page.locator("#plans").scrollIntoViewIfNeeded();
    const planCta = page.getByRole("link", { name: /request review for this plan/i }).first();
    await expect(page.getByRole("heading", { name: /plans available/i })).toBeVisible();
    await expect(planCta).toBeVisible();
    await expect(planCta).toHaveAttribute("href", /\/services\/assisted-itr-filing\?plan=.*#service-lead-form$/);
    await expect(await boxesOverlap(consentBanner, planCta)).toBe(false);
    await expectNoHorizontalOverflow(page);
  });

  test("service pages keep enquiry-first CTAs and current service identity", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    for (const route of ["/services/gst-return-filing", "/services/bookkeeping-accounting"]) {
      await page.goto(route);
      await expect(page.getByRole("link", { name: /request scope review/i }).first()).toBeVisible();
      await expect(page.getByRole("link", { name: /^call taxblock$/i }).first()).toHaveAttribute("href", "tel:+919890080008");
      await page.evaluate(() => window.scrollTo(0, 700));
      await expect(page.getByRole("region", { name: /current service/i })).toBeVisible();
    }

    await page.goto("/services/assisted-itr-filing");
    await expect(page.getByRole("link", { name: /request scope review/i }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /^call taxblock$/i }).first()).toHaveAttribute("href", "tel:+919890080008");
    await expect(page.getByText(/documents and plan fit: confirm income sources, documents received, and whether the case fits the selected plan\./i)).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, 700));
    await expect(page.getByRole("region", { name: /current service/i })).toBeVisible();

    await page.goto("/services/self-itr-filing");
    await expect(page.getByRole("link", { name: /ask taxblock to choose the right scope/i })).toBeVisible();
    const selfPlanReviewLink = page.getByRole("link", { name: /request review for this plan/i }).first();
    await expect(selfPlanReviewLink).toBeVisible();
    await expect(selfPlanReviewLink).toHaveAttribute("href", /\/contact\?service=self-itr-filing&plan=/);
  });

  test("rendered internal links use canonical contact route", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => localStorage.setItem("taxblock_marketing_consent", "declined"));
    await page.reload();
    await page.getByRole("button", { name: /open chat/i }).click();
    const chatPanel = page.locator("section").filter({ hasText: /Choose a service area/i }).first();
    await expect(chatPanel).toBeVisible();

    const expectedChatTargets = [
      ["/contact?service=assisted-itr-filing", "Assisted ITR"],
      ["/contact?service=gst-return-filing", "GST filing"],
      ["/contact?service=bookkeeping-accounting", "Bookkeeping"],
      ["/contact?service=notice-revision", "Notice help"]
    ] as const;

    const renderedChatTargets = await chatPanel.locator("a[href^='/contact']").evaluateAll((links) =>
      links.map((link) => ({
        href: link.getAttribute("href"),
        label: link.textContent?.trim()
      }))
    );

    expect(renderedChatTargets).toEqual(
      expectedChatTargets.map(([href, label]) => ({
        href,
        label
      }))
    );
  });

  test("no debug launcher is visible in static-facing routes", async ({ page }) => {
    for (const route of ["/", "/services/bookkeeping-accounting", "/contact", "/blogs", "/tools"]) {
      await page.goto(route);
      await expect(page.getByText(/^N$/)).toHaveCount(0);
    }
  });

  test("service detail evidence cards stay readable on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    for (const route of serviceDetailRoutes) {
      await page.goto(route);
      await expectReadableCard(page, "service-proof-card");
      await expectReadableCard(page, "service-scope-notes-card");
      await expectReadableCard(page, "service-related-card");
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
});

test.describe("trust and information architecture remediation", () => {
  for (const route of ["/privacy", "/terms", "/refund-policy"]) {
    test(`${route} shows legal trust metadata above legal copy`, async ({ page }) => {
      await page.goto(route);
      await expect(page.getByText(/effective date/i)).toBeVisible();
      await expect(page.getByText(/last updated/i)).toBeVisible();
      await expect(page.getByText(/contact \/ grievance/i)).toBeVisible();
      const legalNav = page.getByRole("navigation", { name: /legal sections/i });
      await expect(legalNav).toBeVisible();
      const firstSectionLink = legalNav.getByRole("link").first();
      const firstSectionHref = await firstSectionLink.getAttribute("href");
      expect(firstSectionHref).toMatch(/^#[a-z0-9-]+$/);
      const firstSectionId = firstSectionHref?.slice(1);
      await expect(page.locator(`[id="${firstSectionId}"]`)).toHaveCount(1);
    });
  }

  for (const [route, actionName] of [
    ["/login", /continue/i],
    ["/register", /sign up/i]
  ] as const) {
    test(`${route} shows auth preview warning before action`, async ({ page }) => {
      await page.goto(route);
      const warning = page.getByText(/preview only/i);
      const action = page.getByRole("button", { name: actionName });
      await expect(warning).toBeVisible();
      await expect(action).toBeVisible();
      const warningBox = await warning.boundingBox();
      const actionBox = await action.boundingBox();
      expect(warningBox && actionBox ? warningBox.y < actionBox.y : false).toBe(true);
    });
  }

  test("tools cards offer real next steps", async ({ page }) => {
    await page.goto("/tools");
    await expect(page.getByRole("link", { name: /review itr support/i })).toHaveAttribute("href", "/services/assisted-itr-filing");
    await expect(page.getByRole("link", { name: /review gst support/i })).toHaveAttribute("href", "/services/gst-return-filing");
    await expect(page.getByRole("link", { name: /contact support/i })).toHaveAttribute("href", "/contact?service=itr-status");
  });

  test("dashboard is framed as a static preview with real next actions", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByText(/static preview/i)).toBeVisible();
    await expect(page.getByText(/no account|no order|no document workspace is live/i)).toBeVisible();
    await expect(page.getByRole("link", { name: /compare services/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /contact support/i })).toBeVisible();
  });

  test("about page avoids duplicate establishment badge hierarchy", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByText(/was instituted in 2019|was established in 2019/i)).toBeVisible();
    await expect(page.getByText(/est\. 2019/i)).toHaveCount(0);
  });

  test("homepage and services expose decision criteria before generic catalog", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.getByText(/best for/i).first()).toBeVisible();
    await expect(page.getByText(/use this if/i).first()).toBeVisible();

    await page.goto("/services");
    await expect(page.getByText(/documents needed/i).first()).toBeVisible();
    await expect(page.getByText(/go here if/i).first()).toBeVisible();

    const pathwayChooser = page.getByTestId("services-pathway-chooser");
    const catalogSection = page.getByTestId("services-catalog-section");
    await expect(pathwayChooser).toBeVisible();
    await expect(catalogSection).toBeVisible();

    const [pathwayBox, catalogBox] = await Promise.all([pathwayChooser.boundingBox(), catalogSection.boundingBox()]);
    expect(pathwayBox).not.toBeNull();
    expect(catalogBox).not.toBeNull();
    expect((catalogBox?.y ?? 0) - ((pathwayBox?.y ?? 0) + (pathwayBox?.height ?? 0))).toBeLessThanOrEqual(120);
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

  test("imageless blog cards render fallback media and stay readable on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/blogs");

    const imagelessCard = page.getByTestId("blog-card-beware-of-these-3-post-student-loan-payoff-expenses");
    const fallbackMedia = page.getByTestId("blog-card-media-fallback-beware-of-these-3-post-student-loan-payoff-expenses");
    const title = imagelessCard.getByRole("heading", { name: /beware of these 3 post-student loan payoff expenses!/i });

    await expect(imagelessCard).toBeVisible();
    await expect(fallbackMedia).toBeVisible();
    await expect(fallbackMedia).toHaveText(/sales/i);
    await expect(title).toBeVisible();

    const [cardBox, mediaBox, titleBox] = await Promise.all([imagelessCard.boundingBox(), fallbackMedia.boundingBox(), title.boundingBox()]);
    expect(cardBox).not.toBeNull();
    expect(mediaBox).not.toBeNull();
    expect(titleBox).not.toBeNull();
    expect(cardBox?.width ?? 999).toBeLessThanOrEqual(390);
    expect(cardBox?.height ?? 999).toBeLessThanOrEqual(520);
    expect(mediaBox?.height ?? 0).toBeGreaterThanOrEqual(120);
    expect((titleBox?.y ?? 0)).toBeGreaterThan((mediaBox?.y ?? 0) + (mediaBox?.height ?? 0) - 1);
  });
});
