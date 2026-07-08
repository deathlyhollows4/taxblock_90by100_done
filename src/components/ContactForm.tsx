"use client";

import { useRef, useState } from "react";
import { getAttributionContext, trackConversionEvent } from "@/lib/conversions";
import { LeadSubmitError, submitLead } from "@/lib/leads";
import { Button } from "./Button";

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

const serviceOptions = [
  ["assisted_itr_filing", "Assisted ITR filing"],
  ["self_itr_filing", "Self ITR filing"],
  ["gst_return_filing", "GST return filing"],
  ["bookkeeping_accounting", "Bookkeeping / accounting"],
  ["tax_audit_business_audit", "Tax audit / business audit"],
  ["notice_revision", "Notice / revised return"],
  ["nri_foreign_asset_us_tax", "NRI / foreign asset / US tax"],
  ["general_consultation", "General consultation"]
];

const contactPreferenceOptions = [
  ["call", "Call"],
  ["whatsapp", "WhatsApp"],
  ["email", "Email"]
];

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [leadId, setLeadId] = useState<string>("");
  const formStarted = useRef(false);

  const handleFormStart = () => {
    if (formStarted.current) {
      return;
    }

    formStarted.current = true;
    trackConversionEvent("form_start", {
      form_name: "contact"
    });
  };

  return (
    <form
      className="surface-card reveal reveal-right rounded-2xl p-6 sm:p-8"
      id="contact-form"
      onFocusCapture={handleFormStart}
      onSubmit={async (event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const form = event.currentTarget;
        const name = String(formData.get("name") ?? "").trim();
        const countryCode = String(formData.get("countryCode") ?? "+91");
        const mobile = String(formData.get("mobile") ?? "").replace(/\D/g, "");
        const email = String(formData.get("email") ?? "").trim();
        const service = String(formData.get("service") ?? "");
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

        if (!service) {
          setState("idle");
          setError("Please select the service you need");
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
            form_name: "contact",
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
            form_name: "contact",
            service,
            contact_preference: contactPreference,
            lead_id: result.lead_id,
            status: result.status
          });

          setState("sent");
          setLeadId(result.lead_id ?? "");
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
      <h3 className="text-xl font-semibold text-primary">Send us a message</h3>
      <div className="trust-note mt-4 rounded-xl p-3 text-sm leading-6">
        Submit the form after the consent row. Do not include PAN, passwords, OTPs, income figures, or tax documents
        in this first message.
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
        {[
          ["Email Address *", "you@example.com", "email", "email"]
        ].map(([label, placeholder, type, name]) => (
          <label className="text-sm text-secondary" key={label}>
            {label}
            <input
              className="field-control mt-2 px-4 py-2.5"
              name={name}
              placeholder={placeholder}
              required
              type={type}
            />
          </label>
        ))}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-secondary">
          Service needed *
          <select
            className="field-control mt-2 px-4 py-2.5"
            defaultValue=""
            name="service"
            required
          >
            <option className="bg-ink" disabled value="">
              Select a service
            </option>
            {serviceOptions.map(([value, label]) => (
              <option className="bg-ink" key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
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
      <Button className="mt-5" type="submit" variant={state === "sent" ? "secondary" : "primary"}>
        {state === "sending" ? "Sending..." : state === "sent" ? "Request received" : "Send Message"}
      </Button>
      {error ? (
        <p aria-live="polite" className="warning-copy mt-4 rounded-xl p-3 text-sm">
          {error}
        </p>
      ) : null}
      {state === "sent" ? (
        <p aria-live="polite" className="trust-note mt-4 rounded-xl p-3 text-sm">
          Thanks. Your request has been received by Taxblock support. Save this page and expect a response from the team.
          {leadId ? <span> Lead ID: {leadId}.</span> : null}
        </p>
      ) : null}
    </form>
  );
}
