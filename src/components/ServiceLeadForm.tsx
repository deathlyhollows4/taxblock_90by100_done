"use client";

import { useRef, useState } from "react";
import { getAttributionContext, trackConversionEvent } from "@/lib/conversions";
import { LeadSubmitError, submitLead } from "@/lib/leads";
import { Button } from "./Button";
import { useLeadFormFocusHandlers } from "./MobileOverlayCoordinator";

type ServiceLeadFormProps = {
  formName: string;
  service: string;
  title: string;
  compact?: boolean;
};

const countryCodes = [
  ["+91", "IN +91"],
  ["+1", "US +1"],
  ["+44", "GB +44"],
  ["+971", "AE +971"],
  ["+65", "SG +65"],
  ["+61", "AU +61"],
  ["+1", "CA +1"],
  ["+49", "DE +49"],
  ["+33", "FR +33"],
  ["+81", "JP +81"]
];

const contactPreferenceOptions = [
  ["call", "Call"],
  ["whatsapp", "WhatsApp"],
  ["email", "Email"]
];

const phoneLengthByCode: Record<string, { min: number; max: number }> = {
  "+91": { min: 10, max: 10 },
  "+1": { min: 10, max: 10 },
  "+44": { min: 10, max: 10 },
  "+971": { min: 7, max: 9 },
  "+65": { min: 8, max: 8 },
  "+61": { min: 9, max: 9 },
  "+49": { min: 10, max: 12 },
  "+33": { min: 9, max: 9 },
  "+81": { min: 10, max: 10 }
};

export function ServiceLeadForm({ formName, service, title, compact = false }: ServiceLeadFormProps) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const formStarted = useRef(false);
  const focusHandlers = useLeadFormFocusHandlers();

  const handleFormStart = () => {
    if (formStarted.current) {
      return;
    }

    formStarted.current = true;
    trackConversionEvent("form_start", { form_name: formName, service });
  };

  return (
    <section
      className={`surface-card rounded-2xl ${compact ? "p-5" : "p-6 sm:p-7"}`}
      id="service-lead-form"
      onBlurCapture={focusHandlers.onBlurCapture}
      onFocusCapture={focusHandlers.onFocusCapture}
    >
      <h2 className={`${compact ? "text-lg" : "text-2xl"} font-semibold text-primary`}>{title}</h2>
      <p className={`helper-copy mt-3 ${compact ? "text-sm leading-6" : "text-sm leading-7"}`}>
        Share your basic contact details first. Taxblock will confirm scope before asking for documents.
      </p>
      <form
        className="mt-5"
        onFocusCapture={handleFormStart}
        onSubmit={async (event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const formData = new FormData(form);
          const name = String(formData.get("name") ?? "").trim();
          const countryCode = String(formData.get("countryCode") ?? "+91");
          const mobile = String(formData.get("mobile") ?? "").replace(/\D/g, "");
          const email = String(formData.get("email") ?? "").trim();
          const contactPreference = String(formData.get("contactPreference") ?? "call");
          const consent = formData.get("consent") === "on";
          const marketingOptIn = formData.get("marketingOptIn") === "on";
          const { min, max } = phoneLengthByCode[countryCode] ?? { min: 7, max: 12 };

          setError("");

          if (name.length < 2) {
            setState("idle");
            setError("Please enter your full name");
            return;
          }

          if (mobile.length < min || mobile.length > max) {
            setState("idle");
            setError(`Phone number must be ${min === max ? min : `${min}-${max}`} digits`);
            return;
          }

          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setState("idle");
            setError("Please enter a valid email address");
            return;
          }

          if (!consent) {
            setState("idle");
            setError("Please confirm contact consent before submitting");
            return;
          }

          setState("sending");

          try {
            const result = await submitLead({
              form_name: formName,
              name,
              email,
              country_code: countryCode,
              phone: `${countryCode}${mobile}`,
              service,
              contact_preference: contactPreference,
              consent,
              marketing_opt_in: marketingOptIn,
              attribution: getAttributionContext({ service })
            });

            trackConversionEvent("lead_submit", {
              form_name: formName,
              service,
              contact_preference: contactPreference,
              lead_id: result.lead_id,
              status: result.status
            });

            setState("sent");
            form.reset();
          } catch (submitError) {
            setState("idle");
            setError(
              submitError instanceof LeadSubmitError
                ? submitError.message
                : "We could not send your request. Please try again."
            );
          }
        }}
      >
        <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
          <label className="text-sm text-secondary">
            Name *
            <input
              className="field-control mt-2 px-4 py-2.5"
              name="name"
              placeholder="Your Full Name"
              required
              type="text"
            />
          </label>
          <label className="text-sm text-secondary">
            Email *
            <input
              className="field-control mt-2 px-4 py-2.5"
              name="email"
              placeholder="you@example.com"
              required
              type="email"
            />
          </label>
        </div>
        <div className={`mt-4 grid gap-4 ${compact ? "" : "sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"}`}>
          <label className="text-sm text-secondary">
            Mobile Number *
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
                maxLength={12}
                name="mobile"
                onInput={(event) => {
                  event.currentTarget.value = event.currentTarget.value.replace(/\D/g, "").slice(0, 12);
                }}
                placeholder="9876543210"
                required
                type="tel"
              />
            </div>
          </label>
          <label className="text-sm text-secondary">
            Preferred contact *
            <select
              className="field-control mt-2 px-4 py-2.5"
              defaultValue="call"
              name="contactPreference"
              required
            >
              {contactPreferenceOptions.map(([value, label]) => (
                <option className="bg-ink" key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-5 space-y-3 text-sm text-tertiary">
          <label className="checkbox-row">
            <input className="mt-1 h-4 w-4 shrink-0 rounded border-line bg-ink accent-blue" name="consent" required type="checkbox" />
            <span>
              I agree that Taxblock may contact me about this enquiry. I will not share PAN, income figures, passwords,
              OTPs, or tax documents in this first-touch form.
            </span>
          </label>
          <label className="checkbox-row">
            <input className="mt-1 h-4 w-4 shrink-0 rounded border-line bg-ink accent-blue" name="marketingOptIn" type="checkbox" />
            <span>Send me relevant Taxblock updates and offers. This is optional and separate from service follow-up.</span>
          </label>
        </div>
        <Button className="mt-5 w-full" type="submit" variant={state === "sent" ? "secondary" : "primary"}>
          {state === "sending" ? "Sending..." : state === "sent" ? "Request received" : "Send request"}
        </Button>
        {error ? (
          <p aria-live="polite" className="warning-copy mt-4 rounded-xl p-3 text-sm">
            {error}
          </p>
        ) : null}
        {state === "sent" ? (
          <p aria-live="polite" className="trust-note mt-4 rounded-xl p-3 text-sm">
            Thanks. Your request has been received by Taxblock support. Save this page and expect a response from the
            team.
          </p>
        ) : null}
      </form>
    </section>
  );
}
