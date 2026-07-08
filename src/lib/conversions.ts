"use client";

export type ConversionEventName =
  | "form_start"
  | "lead_submit"
  | "call_click"
  | "whatsapp_click"
  | "plan_select"
  | "checkout_start"
  | "payment_success"
  | "qualified_lead"
  | "consultation_booked"
  | "converted_lead";

type ConversionValue = string | number | boolean | null | undefined;
export type ConversionPayload = Record<string, ConversionValue>;

export type AttributionContext = {
  page_path?: string;
  referrer?: string;
  source?: string;
  service?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  msclkid?: string;
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    taxblockMetaPixelId?: string;
  }
}

const attributionKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
  "msclkid"
] as const;

const knownServices = new Set([
  "assisted_itr_filing",
  "self_itr_filing",
  "gst_return_filing",
  "bookkeeping_accounting",
  "tax_audit_business_audit",
  "notice_revision",
  "nri_foreign_asset_us_tax",
  "general_consultation",
  "career_application"
]);

const piiKeys = new Set([
  "email",
  "phone",
  "mobile",
  "telephone",
  "country_code",
  "countrycode",
  "pan",
  "income",
  "message",
  "name",
  "full_name",
  "fullname",
  "otp",
  "one_time_password",
  "password",
  "passwd",
  "document",
  "aadhaar",
  "aadhar",
  "adhar",
  "gstin",
  "address",
  "first_name",
  "last_name",
  "firstname",
  "lastname",
  "first_name_alias",
  "last_name_alias",
  "financial_id",
  "bank_account",
  "bank_acc",
  "acc_no",
  "accountno",
  "account_no",
  "account_number",
  "bankacc",
  "income_tax",
  "pan_card",
  "pan_no",
  "aadhaar_no",
  "aadhaar_number",
  "gst_number",
  "gst_no",
  "tax_id",
  "document_id",
  "doc"
]);

function normalizePiiKey(key: string) {
  return key.toLowerCase().replace(/[-\s]/g, "_");
}

function sanitizeService(rawService: unknown): string | undefined {
  if (typeof rawService !== "string") {
    return undefined;
  }

  const normalized = rawService
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .pop()
    ?.replace(/\s+/g, "_")
    .replace(/[^a-z0-9_-]/g, "")
    .replace(/-+/g, "_")
    .replace(/_+/g, "_");

  if (!normalized) {
    return undefined;
  }

  const canonical = normalized;
  return knownServices.has(canonical) ? canonical : undefined;
}

function compact<T extends Record<string, ConversionValue>>(payload: T) {
  return Object.fromEntries(Object.entries(payload).filter(([, value]) => value !== undefined && value !== "")) as T;
}

function safeReferrer(referrer: string) {
  if (!referrer) {
    return undefined;
  }

  try {
    const url = new URL(referrer);
    return `${url.origin}${url.pathname}`;
  } catch {
    return undefined;
  }
}

export function sanitizeConversionPayload(payload: ConversionPayload) {
  const sanitized: ConversionPayload = {};

  for (const [key, value] of Object.entries(payload)) {
    if (piiKeys.has(normalizePiiKey(key))) {
      continue;
    }

    if (key === "service") {
      const sanitizedService = sanitizeService(value);

      if (sanitizedService !== undefined) {
        sanitized[key] = sanitizedService;
      }

      continue;
    }

    if (value !== undefined && value !== "") {
      sanitized[key] = value;
    }
  }

  return sanitized;
}

export function getAttributionContext(extra: Pick<AttributionContext, "service"> = {}): AttributionContext {
  if (typeof window === "undefined") {
    return compact(extra);
  }

  const params = new URLSearchParams(window.location.search);
  const attribution: AttributionContext = {
    page_path: window.location.pathname,
    referrer: safeReferrer(document.referrer),
    service: sanitizeService(extra.service ?? params.get("service")) ?? undefined
  };

  attributionKeys.forEach((key) => {
    attribution[key] = params.get(key) ?? undefined;
  });

  attribution.source =
    attribution.utm_source ??
    (attribution.referrer ? "referral" : "direct");

  return compact(attribution);
}

export function trackConversionEvent(eventName: ConversionEventName, payload: ConversionPayload = {}) {
  if (typeof window === "undefined") {
    return;
  }

  const eventPayload = {
    event: eventName,
    ...getAttributionContext({ service: typeof payload.service === "string" ? payload.service : undefined }),
    ...sanitizeConversionPayload(payload)
  };

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(eventPayload);
  window.gtag?.("event", eventName, eventPayload);
  window.fbq?.("trackCustom", eventName, eventPayload);
  window.dispatchEvent(new CustomEvent("taxblock:conversion", { detail: eventPayload }));
}

export function trackContactClick(href: string, ctaLocation: string) {
  const normalized = href.toLowerCase();

  if (normalized.startsWith("tel:")) {
    trackConversionEvent("call_click", {
      channel: "phone",
      cta_location: ctaLocation
    });
    return;
  }

  if (normalized.includes("wa.me") || normalized.includes("whatsapp")) {
    trackConversionEvent("whatsapp_click", {
      channel: "whatsapp",
      cta_location: ctaLocation
    });
  }
}

export function installContactClickTracking(defaultLocation = "site") {
  if (typeof document === "undefined") {
    return () => undefined;
  }

  const handleClick = (event: MouseEvent) => {
    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    const link = target.closest<HTMLAnchorElement>("a[href]");

    if (!link) {
      return;
    }

    trackContactClick(link.href, link.dataset.conversionLocation ?? defaultLocation);
  };

  document.addEventListener("click", handleClick, true);
  return () => document.removeEventListener("click", handleClick, true);
}
