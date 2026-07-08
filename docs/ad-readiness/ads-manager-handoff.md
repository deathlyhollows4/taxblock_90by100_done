# Taxblock Ads Manager Handoff

## Production URLs Approved For Ads

| Campaign Intent | URL | Status |
|---|---|---|
| Assisted ITR high-intent Search | `https://taxblock.in/services/assisted-itr-filing` | Approved after checklist pass |
| Complex ITR / capital gains / F&O / NRI | `https://taxblock.in/services/assisted-itr-filing` or matching service URL | Approved only when ad copy matches page scope |
| GST return filing | `https://taxblock.in/services/gst-return-filing` | Approved after GST page checklist pass |
| Bookkeeping/accounting | `https://taxblock.in/services/bookkeeping-accounting` | Approved after accounting page checklist pass |
| Tax notice/revision | `https://taxblock.in/services/notice-revision` | Approved after notice page checklist pass |

## URLs Not Approved For Ads

- `https://taxblock.in/tools` while tools are unavailable.
- `https://taxblock.in/login`
- `https://taxblock.in/register`
- `https://taxblock.in/dashboard`
- Generic homepage for non-brand GST/accounting/business-compliance campaigns.

## Required Conversion Events

| Event | Meaning | Use |
|---|---|---|
| `form_start` | User begins a lead form | Form friction diagnosis |
| `lead_submit` | Backend accepts a lead | Primary web conversion only after backend acceptance |
| `call_click` | User taps a phone CTA | High-intent micro-conversion |
| `whatsapp_click` | User taps WhatsApp CTA | High-intent micro-conversion |
| `plan_select` | User chooses an Assisted ITR plan | Demand signal |
| `checkout_start` | User starts login/payment/account handoff | Revenue-intent signal only if production flow is ready |
| `qualified_lead` | CRM marks lead qualified | Offline import after definitions stabilize |
| `converted_lead` | Lead becomes paid client or paid filing | Offline import after definitions stabilize |

## Initial Campaign Guardrails

- Start with exact/phrase Google Search for Assisted ITR.
- Keep Performance Max off in week 1.
- Keep Meta retargeting off until consent and event QA pass.
- Keep GST/accounting ads paused until matching page QA passes.
- Stop spend immediately if `lead_submit` fires without backend record.
- Stop spend immediately if ads land on wrong service pages.
- Stop spend immediately if policy review flags unsupported claims.

## Daily Ads Management Inputs

- Spend by campaign/ad group.
- Clicks and CTR.
- Search terms and negatives.
- Cost per raw lead.
- Calls and WhatsApp clicks.
- Backend leads by service.
- Qualified leads by service.
- Disqualified reason.
- Consultation booked.
- Payment/paid service status when available.
