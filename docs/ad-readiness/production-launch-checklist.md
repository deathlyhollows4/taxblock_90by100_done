# Taxblock Production Launch Checklist For Paid Traffic

## Site-Side Gates

- [ ] Production deploy URL uses `https://taxblock.in`.
- [ ] `https://taxblock.in`, `http://taxblock.in`, `http://www.taxblock.in`, and `https://www.taxblock.in` resolve to one canonical HTTPS host.
- [ ] `NEXT_PUBLIC_LEAD_ENDPOINT` is configured in production.
- [ ] `NEXT_PUBLIC_LEAD_ENDPOINT=https://... node local/verify-lead-endpoint.mjs` returns a backend-accepted smoke lead.
- [ ] The smoke lead appears in the operational destination used by Taxblock: CRM, email, webhook log, or lead sheet.
- [ ] Careers page either submits to the same backend or uses a direct application email link without fake queued state.
- [ ] `NEXT_PUBLIC_GTM_ID` is configured in production.
- [ ] `NEXT_PUBLIC_GA4_ID` is configured in production or GA4 is installed through GTM.
- [ ] `NEXT_PUBLIC_GOOGLE_ADS_ID` is configured in production or Google Ads is installed through GTM.
- [ ] `NEXT_PUBLIC_META_PIXEL_ID` is configured only if Meta retargeting or lead campaigns are enabled.
- [ ] Consent banner appears before non-essential marketing tags fire.
- [ ] Assisted ITR lead form creates a backend lead record.
- [ ] GST lead form creates a backend lead record before GST ads launch.
- [ ] Contact page lead form creates a backend lead record.
- [ ] Call clicks fire `call_click`.
- [ ] WhatsApp clicks fire `whatsapp_click`.
- [ ] Lead form focus fires `form_start`.
- [ ] Backend-accepted lead fires `lead_submit`.
- [ ] Assisted plan selection fires `plan_select`.
- [ ] Login/payment handoff click fires `checkout_start` only when payment/account flow is production-ready.
- [ ] No event payload contains name, email, phone, PAN, income, message text, OTP, password, or document data.
- [ ] First launch is Search-first: no `Performance Max` campaigns in first launch, and controlled pilot measurement is configured before broader scaling.
- [ ] All paid landing pages have privacy link, consent text, no-guarantee disclaimer, company identity, and contact details.
- [ ] Tools page is not used as an ad destination while tools remain unavailable.
- [ ] Login/register/dashboard preview pages are excluded from paid campaign URLs.
- [ ] Mobile screenshots are archived for 360, 390, 430, 768, 1024, and desktop.
- [ ] Lighthouse or PageSpeed results are archived for Assisted ITR, GST, Contact, homepage, and Services.
- [ ] Live deployment smoke checks (lead form submit, contact channel clicks, GTM/analytics firing, and core pages) are executed successfully before launch.
- [x] `npm run lint` passes.
- [x] `npm run typecheck` passes.
- [x] `npm run build` passes.

## Ads-Manager Work After Site Launch

- [ ] Build campaigns and ad groups.
- [ ] Choose keyword match types and negatives.
- [ ] Write and rotate ad copy.
- [ ] Set budgets, bids, pacing, and stop-loss rules.
- [ ] Review search terms daily.
- [ ] Review lead quality daily.
- [ ] Upload qualified-lead and paid-outcome feedback after CRM definitions stabilize.

## Final Evidence

- Build command: `npm run build`
- Build result: Passed locally on the Task 9 branch after the expected sandbox Turbopack port-binding failure; successful unsandboxed rerun completed.
- Production smoke command: Pending live deployment verification. Not run in this environment because live production verification is not authorized here.
- Production smoke result: Pending live deployment verification.
- Lead endpoint smoke lead ID: Pending live deployment verification with production endpoint credentials and operational destination access.
- GA4 debug event names observed: Pending live deployment verification with GA4 debug access.
- Google Ads debug event names observed: Pending live deployment verification with Google Ads debug access.
- Meta debug event names observed: Pending live deployment verification with Meta debug access.
- Mobile capture manifest: Pending live deployment verification. Existing `real/mobile-capture-manifest.json` was not regenerated or re-validated in Task 9.
- Lighthouse/PageSpeed report links: Existing local baseline artifacts at `/Users/vidhantomar/Desktop/beta aftermath/alok-sir/Project-1-taxblock-business-audit/taxblock-pagespeed-mobile.md` and `/Users/vidhantomar/Desktop/beta aftermath/alok-sir/Project-1-taxblock-business-audit/taxblock-pagespeed-desktop.md`; not rerun in Task 9.
- Approved paid URLs: See `docs/ad-readiness/ads-manager-handoff.md`.
- Ads manager handoff file: `docs/ad-readiness/ads-manager-handoff.md`
