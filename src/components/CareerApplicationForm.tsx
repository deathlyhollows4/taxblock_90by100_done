"use client";

import { useState } from "react";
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

const roles = [
  "Tax Advisor",
  "Sr. Tax Advisor",
  "CA / Chartered Accountant",
  "Tax Compliance Associate",
  "GST Specialist",
  "TDS / TCS Specialist",
  "Income Tax Filing Associate",
  "Accounting Associate",
  "Audit Associate",
  "Customer Support Executive",
  "Business Development Executive (BDE)",
  "Sales Executive",
  "Inside Sales / Lead Qualifier",
  "Account Manager",
  "Marketing Associate",
  "Content Writer",
  "SEO / Digital Marketing",
  "Graphic Designer",
  "Operations Associate",
  "HR Executive",
  "Software Engineer",
  "Frontend Engineer",
  "Backend Engineer",
  "Full-stack Engineer",
  "DevOps / SRE",
  "QA Engineer",
  "UI / UX Designer",
  "Product Manager",
  "Other"
];

export function CareerApplicationForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  return (
    <form
      className="surface-card reveal reveal-right rounded-2xl p-6 sm:p-8"
      id="career-form"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const name = String(formData.get("name") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const countryCode = String(formData.get("countryCode") ?? "+91");
        const phone = String(formData.get("phone") ?? "").replace(/\D/g, "");
        const role = String(formData.get("role") ?? "");
        const experience = Number(String(formData.get("experience") ?? "0"));
        const consent = formData.get("consent") === "on";
        const marketingOptIn = formData.get("marketingOptIn") === "on";

        setError("");

        if (name.length < 2) {
          setState("idle");
          setError("Please enter your full name");
          return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          setState("idle");
          setError("Please enter a valid email address");
          return;
        }

        if (phone.length < 7 || phone.length > 12) {
          setState("idle");
          setError("Phone number must be 7-12 digits");
          return;
        }

        if (!role) {
          setState("idle");
          setError("Please select the role you are applying for");
          return;
        }

        if (!Number.isFinite(experience) || experience < 0) {
          setState("idle");
          setError("Please enter your years of experience");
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
            form_name: "career_application",
            name,
            email,
            country_code: countryCode,
            phone: `${countryCode}${phone}`,
            service: "career_application",
            consent,
            marketing_opt_in: marketingOptIn,
            attribution: getAttributionContext({ service: "career_application" }),
            context: {
              role,
              experience_years: experience
            }
          });

          trackConversionEvent("lead_submit", {
            form_name: "career_application",
            service: "career_application",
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
              : "We could not send your application. Please try again."
          );
        }
      }}
    >
      <h2 className="text-2xl font-semibold text-primary">Apply Now</h2>
      <p className="helper-copy mt-3 text-sm leading-6">
        Fill in your details and role experience. We&apos;ll get back to you if there&apos;s a match.
      </p>
      <div className="trust-note mt-4 rounded-xl p-3 text-sm leading-6">
        Submit the application after the consent row. Do not include government IDs, passwords, or private financial
        documents in this first message.
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-secondary">
          Full Name *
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
      <label className="mt-4 block text-sm text-secondary">
        Phone *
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
            name="phone"
            onInput={(event) => {
              event.currentTarget.value = event.currentTarget.value.replace(/\D/g, "").slice(0, 12);
            }}
            placeholder="9812345678"
            required
            type="tel"
          />
        </div>
      </label>
      <label className="mt-4 block text-sm text-secondary">
        Job Title / Role *
        <select
          className="field-control mt-2 px-4 py-2.5"
          defaultValue=""
          name="role"
          required
        >
          <option className="bg-ink" value="" disabled>
            Select a role
          </option>
          {roles.map((role) => (
            <option className="bg-ink" key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
      </label>
      <label className="mt-4 block text-sm text-secondary">
        Years of Experience *
        <input
          className="field-control mt-2 px-4 py-2.5"
          inputMode="numeric"
          min={0}
          name="experience"
          placeholder="2"
          required
          type="number"
        />
        <span className="helper-copy mt-2 block text-xs">Enter whole years only.</span>
      </label>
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
          <span>Send me relevant Taxblock updates and opportunities. This is optional.</span>
        </label>
      </div>
      {error ? (
        <p aria-live="polite" className="warning-copy mt-4 rounded-xl p-3 text-sm">
          {error}
        </p>
      ) : null}
      {state === "sent" ? (
        <p aria-live="polite" className="trust-note mt-4 rounded-xl p-3 text-sm">
          Thanks. Your application details have been received by the Taxblock team.
        </p>
      ) : null}
      <label className="mt-4 block text-sm text-secondary">
        Direct application email
        <a
          className="mt-2 block text-sm font-medium text-cyan hover:text-primary"
          href="mailto:careers@taxblock.in?subject=Taxblock%20Career%20Application"
        >
          careers@taxblock.in
        </a>
      </label>
      <Button className="mt-6" type="submit" variant={state === "sent" ? "secondary" : "primary"}>
        {state === "sending" ? "Submitting..." : state === "sent" ? "Application received" : "Submit Application"}
      </Button>
    </form>
  );
}
