import { describe, expect, it } from "vitest";

import { getAttributionContext, sanitizeConversionPayload } from "./conversions";

type MutableGlobals = {
  window?: unknown;
  document?: unknown;
};

function withWindowLocation(url: string, referrer = "") {
  const namespace = globalThis as MutableGlobals;
  const previousWindow = namespace.window;
  const previousDocument = namespace.document;

  namespace.window = {
    location: new URL(url),
    history: {},
    localStorage: {
      getItem: () => null,
      setItem: () => undefined
    }
  };
  namespace.document = { referrer };

  return () => {
    namespace.window = previousWindow;
    namespace.document = previousDocument;
  };
}

describe("sanitizeConversionPayload", () => {
  it("removes PII keys and keeps attribution-safe fields", () => {
    const sanitized = sanitizeConversionPayload({
      name: "Amit",
      email: "amit@example.com",
      phone: "+919890080008",
      pan: "ABCDE1234F",
      income: "1000000",
      message: "My tax issue",
      service: "assisted_itr_filing",
      plan_id: "bronze",
      cta_location: "hero",
      lead_id: "lead_123",
      value: 599
    });

    expect(sanitized).toEqual({
      service: "assisted_itr_filing",
      plan_id: "bronze",
      cta_location: "hero",
      lead_id: "lead_123",
      value: 599
    });
  });

  it("removes sensitive aliases beyond the base PII list", () => {
    const sanitized = sanitizeConversionPayload({
      otp: "123456",
      password: "secret",
      document: "tax-form.pdf",
      aadhaar: "123412341234",
      gstin: "27ABCDE1234F1Z9",
      address: "12 Elm Street",
      first_name: "Amit",
      last_name: "Shah",
      account_no: "9876543210",
      bank_acc: "BANK-123",
      service: "assisted_itr_filing",
      value: 299
    });

    expect(sanitized).toEqual({
      service: "assisted_itr_filing",
      value: 299
    });
  });

  it("drops invalid service values from conversion payloads", () => {
    const sanitized = sanitizeConversionPayload({
      service: "<script>owned</script>",
      event_name: "test",
      form_name: "contact"
    });

    expect(sanitized).toEqual({
      event_name: "test",
      form_name: "contact"
    });
  });

  it("allows career_application as a canonical service value", () => {
    const sanitized = sanitizeConversionPayload({
      service: "career_application",
      form_name: "career_application",
      event_name: "lead_submit"
    });

    expect(sanitized).toEqual({
      service: "career_application",
      form_name: "career_application",
      event_name: "lead_submit"
    });
  });

  it("keeps only known service slugs from attribution context query params", () => {
    const restore = withWindowLocation("https://taxblock.in/contact-us?service=assisted_itr_filing&utm_source=google", "");

    const attribution = getAttributionContext();
    expect(attribution.service).toBe("assisted_itr_filing");
    expect(attribution.utm_source).toBe("google");

    restore();
  });

  it("drops unknown service query values from attribution context", () => {
    const restore = withWindowLocation("https://taxblock.in/contact-us?service=<script>owned</script>", "");

    const attribution = getAttributionContext();
    expect(attribution.service).toBeUndefined();
    restore();
  });
});
