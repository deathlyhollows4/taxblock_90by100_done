import type { FaqItem } from "@/components/Accordion";
import type { Plan, ServiceCardData } from "@/components/Cards";

export const siteDescription =
  "Taxblock helps individuals, professionals, NRIs, and businesses with income tax, GST, accounting, audit support, notices, and cross-border tax documentation.";

export const routes = [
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

export const services: ServiceCardData[] = [
  {
    category: "Income Tax",
    title: "Assisted ITR Filing",
    description:
      "Prepare your Income Tax Return with expert assistance, document review, regime comparison, tax computation, and support through filing and e-verification.",
    price: "₹599",
    href: "/services/assisted-itr-filing",
    proof: "Document review before return finalization",
    turnaround: "Scope-based filing support",
    features: ["Regime comparison", "AIS and Form 26AS review"]
  },
  {
    category: "Income Tax",
    title: "Self ITR Filing",
    description:
      "Prepare and file your Income Tax Return yourself — guided filing process, tax computation support, and downloadable JSON for easy submission.",
    price: "Free",
    href: "/services/self-itr-filing",
    proof: "Guided workflow for simpler returns",
    turnaround: "Self-paced filing",
    features: ["Structured inputs", "Downloadable filing data"]
  },
  {
    category: "GST",
    title: "GST Return Filing",
    description:
      "Monthly or quarterly GST return support with invoice reconciliation, input tax credit review, late-fee checks, and filing-ready summaries.",
    price: "₹1,499",
    href: "/services/gst-return-filing",
    proof: "Invoice and ITC reconciliation first",
    turnaround: "Monthly or quarterly cycle",
    features: ["GSTR-1 and 3B working", "ITC mismatch checks"]
  },
  {
    category: "Business Compliance",
    title: "Bookkeeping & Accounting",
    description:
      "Maintain clean books with bank, sales, purchase, expense, GST, TDS, and payroll-ready records for founders, professionals, and SMEs.",
    price: "₹1,999",
    href: "/services/bookkeeping-accounting",
    proof: "Monthly close and exception notes",
    turnaround: "Monthly books cycle",
    features: ["Bank reconciliation", "GST and TDS-ready records"]
  },
  {
    category: "Business Compliance",
    title: "Tax Audit & Business Audit",
    description:
      "Audit-readiness support for business and professional income, ledger review, reconciliations, Form 3CD inputs, and filing coordination.",
    price: "₹16,999",
    href: "/services/tax-audit-business-audit",
    proof: "Books gap review before audit coordination",
    turnaround: "Milestone-based audit support",
    features: ["Ledger and trial balance review", "Form 3CD input support"]
  },
  {
    category: "Income Tax",
    title: "Notice & Return Revision",
    description:
      "Review income-tax notices, defective returns, mismatches, missed disclosures, and revised return options before you respond or re-file.",
    price: "₹1,499",
    href: "/services/notice-revision",
    proof: "Notice issue summary before response",
    turnaround: "Deadline-led review",
    features: ["AIS and TDS comparison", "Response or revision path"]
  },
  {
    category: "International Tax",
    title: "NRI, Foreign Asset & US Tax",
    description:
      "Support for NRI filing, foreign asset schedules, overseas income, FTC documentation, RSU/ESOP reporting, and US tax return coordination.",
    price: "₹4,999",
    href: "/services/nri-foreign-asset-us-tax",
    proof: "Residency and disclosure checklist first",
    turnaround: "Cross-border scope review",
    features: ["Foreign asset schedules", "FTC and US document coordination"]
  },
  {
    category: "Income Tax",
    title: "Tax Planning",
    description:
      "Plan advance tax, deductions, regime choice, capital gains, salary structuring, and business tax decisions with document-led guidance.",
    price: "₹1,999",
    href: "/contact",
    proof: "Scenario review based on current documents",
    turnaround: "Consultation-led",
    features: ["Regime and deduction review", "Advance tax planning"]
  }
];

export const serviceCategoryAccents = {
  "Income Tax": {
    tone: "cyan",
    icon: "file-check",
    label: "Return and notice support"
  },
  GST: {
    tone: "blue",
    icon: "receipt-text",
    label: "Invoice reconciliation"
  },
  "Business Compliance": {
    tone: "violet",
    icon: "ledger",
    label: "Books and audit readiness"
  },
  "International Tax": {
    tone: "teal",
    icon: "globe-2",
    label: "Residency and disclosure"
  }
} as const;

type ServiceContentItem = {
  title: string;
  body: string;
};

type ServiceTimelineItem = ServiceContentItem & {
  label: string;
};

type ServiceDecisionItem = ServiceContentItem & {
  signal: string;
};

export type ServiceDetailContent = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  primaryCta: string;
  secondaryCta: string;
  startingPrice: string;
  pricingNote: string;
  inclusions: string[];
  documentChecklist: string[];
  proofPoints: string[];
  scanAnchors: string[];
  bestFor: string[];
  processSteps: ServiceContentItem[];
  timeline: ServiceTimelineItem[];
  decisionGuide: ServiceDecisionItem[];
  proofCards: ServiceContentItem[];
  ctaMicrocopy: string;
  disclaimers: string[];
  faqs: FaqItem[];
};

export const serviceDetailContent: Record<string, ServiceDetailContent> = {
  assistedItr: {
    slug: "assisted-itr-filing",
    title: "Assisted ITR Filing",
    category: "Income Tax",
    summary:
      "Expert-assisted return preparation for salaried taxpayers, investors, freelancers, business owners, NRIs, and taxpayers with foreign assets or complex disclosures.",
    primaryCta: "Request scope review",
    secondaryCta: "Call Taxblock",
    startingPrice: "₹599",
    pricingNote:
      "Final plan depends on income sources, disclosures, schedules, revision needs, and documents shared. Government fees, interest, penalties, and third-party charges are not included unless stated.",
    inclusions: [
      "Income and regime comparison based on documents provided",
      "AIS, Form 26AS, Form 16, capital gain, and foreign income review where applicable",
      "Return preparation support for the selected plan scope",
      "Client review before filing or upload",
      "E-verification guidance after return submission"
    ],
    documentChecklist: [
      "PAN, Aadhaar, contact details, and bank account details",
      "Form 16, salary slips, Form 26AS, AIS, and TIS",
      "Interest certificates, rent or home-loan details, and eligible deduction proofs",
      "Capital gains statements, broker reports, and property sale documents where applicable",
      "Foreign income, RSU/ESOP, foreign asset, and tax-credit documents where applicable"
    ],
    proofPoints: [
      "Plan scope separates salary, capital gains, foreign assets, crypto, and business income",
      "Tax computation is based on client-provided documents and portal statements",
      "Return is shared for client confirmation before filing support continues"
    ],
    scanAnchors: ["Regime compare", "Document review", "E-verify guidance"],
    bestFor: [
      "Salaried taxpayers with multiple Form 16s or deductions to review",
      "Investors with capital gains, dividends, RSUs, ESOPs, or crypto entries",
      "Freelancers, professionals, NRIs, or taxpayers unsure which return form applies"
    ],
    processSteps: [
      {
        title: "Scope the income profile",
        body: "We map salary, house property, other income, capital gains, business income, foreign assets, and revision needs before confirming the plan."
      },
      {
        title: "Review portal statements",
        body: "AIS, TIS, Form 26AS, Form 16, broker statements, interest certificates, and proofs are checked for gaps or duplicate reporting."
      },
      {
        title: "Prepare and confirm",
        body: "The draft computation and key schedules are prepared for client review before filing or upload support continues."
      },
      {
        title: "Support e-verification",
        body: "After submission, the taxpayer receives guidance for acknowledgement and e-verification steps."
      }
    ],
    timeline: [
      {
        label: "Step 1",
        title: "Documents and plan fit",
        body: "Confirm income sources, documents received, and whether the case fits the selected plan."
      },
      {
        label: "Step 2",
        title: "Computation review",
        body: "Prepare tax computation, compare regimes where applicable, and flag missing proofs or disclosure issues."
      },
      {
        label: "Step 3",
        title: "Client confirmation",
        body: "Share key filing positions for confirmation before final filing support."
      }
    ],
    decisionGuide: [
      {
        signal: "Simple salary case",
        title: "Use a basic assisted plan",
        body: "Choose this path when Form 16, AIS, bank interest, and common deductions are the main items."
      },
      {
        signal: "Investments or foreign assets",
        title: "Use higher-scope review",
        body: "Capital gains, RSUs, ESOPs, foreign dividends, crypto, or NRI status need additional schedules and document checks."
      },
      {
        signal: "Business income or notice",
        title: "Scope separately",
        body: "Professional income, presumptive choices, tax audit, defective returns, and notices should be reviewed before choosing the final filing path."
      }
    ],
    proofCards: [
      {
        title: "Source-led computation",
        body: "Working is tied back to documents and portal statements instead of relying only on user-entered estimates."
      },
      {
        title: "Plan boundaries are visible",
        body: "Complex schedules such as foreign assets, capital gains, crypto, and business income are separated into higher-scope plans."
      },
      {
        title: "Review before filing",
        body: "The taxpayer remains involved in confirming income, deductions, refund or tax payable, and disclosure positions."
      }
    ],
    ctaMicrocopy: "Share basic contact details first. Taxblock confirms the service scope before documents, payment, or filing work begins.",
    disclaimers: [
      "Taxblock does not guarantee a refund, deduction, or processing timeline.",
      "The taxpayer remains responsible for complete and accurate disclosure of income, assets, deductions, and supporting documents.",
      "Portal availability, department processing, refund release, and scrutiny selection are outside Taxblock's control."
    ],
    faqs: [
      {
        question: "Which assisted ITR plan should I choose?",
        answer:
          "Choose based on income sources. Salary-only cases usually need a basic plan, while capital gains, foreign assets, crypto, NRI status, business income, or revision work require higher-scope assistance."
      },
      {
        question: "Will Taxblock help review my refund position?",
        answer:
          "Taxblock reviews eligible deductions, credits, and regime options from the documents provided, but refund amount and processing are determined by law, portal records, and the tax department."
      },
      {
        question: "Can I review the return before filing?",
        answer:
          "Yes. Assisted filing includes a review step so you can confirm key income, deductions, tax payable, refund, and disclosure details before filing support continues."
      }
    ]
  },
  selfItr: {
    slug: "self-itr-filing",
    title: "Self ITR Filing",
    category: "Income Tax",
    summary:
      "Guided self-service filing for taxpayers who want to prepare their own return with structured inputs, tax computation, and downloadable filing data.",
    primaryCta: "Start self filing",
    secondaryCta: "Switch to assisted review",
    startingPrice: "Free",
    pricingNote:
      "Self-service pricing may change if you request expert review, complex schedules, revision support, or assisted filing.",
    inclusions: [
      "Guided income, deduction, and tax-regime workflow",
      "Basic validation prompts before export",
      "Downloadable filing data where the tool supports it",
      "Option to contact support if your case becomes complex"
    ],
    documentChecklist: [
      "PAN, Aadhaar, bank details, and login access to the income-tax portal",
      "Form 16, Form 26AS, AIS, and TIS",
      "Interest, rent, home-loan, insurance, donation, and investment proof details",
      "Capital gain or foreign asset documents before using assisted review for those schedules"
    ],
    proofPoints: [
      "Designed for taxpayers comfortable reviewing their own return inputs",
      "Plan visibility helps users identify when assisted filing may be safer",
      "Self-service can be paused before final submission decisions"
    ],
    scanAnchors: ["Self-paced", "Simple cases", "Assisted switch"],
    bestFor: [
      "Taxpayers with simple salary, interest, and common deduction details",
      "Users comfortable checking their own final return before upload",
      "People who want to start independently but keep an assisted-review option open"
    ],
    processSteps: [
      {
        title: "Enter profile and income",
        body: "Use the guided workflow to enter taxpayer details, income heads, deductions, and bank information."
      },
      {
        title: "Check eligibility prompts",
        body: "Review prompts that help identify when the case may require another form or assisted review."
      },
      {
        title: "Review computation",
        body: "Check tax payable, refund, regime choice, and details before using the filing output."
      },
      {
        title: "Move to expert support if needed",
        body: "Complex schedules, notices, foreign assets, or uncertain treatment should be switched to assisted filing."
      }
    ],
    timeline: [
      {
        label: "Start",
        title: "Profile setup",
        body: "Enter taxpayer, income, deduction, and bank details."
      },
      {
        label: "Review",
        title: "Computation and checks",
        body: "Review the generated computation and any complexity signals."
      },
      {
        label: "Finish",
        title: "Download or escalate",
        body: "Use the supported output or request expert review when the case is outside simple self-filing."
      }
    ],
    decisionGuide: [
      {
        signal: "Salary and interest only",
        title: "Self filing may fit",
        body: "Self filing can work when records are clean and you are comfortable reviewing the final return."
      },
      {
        signal: "Capital gains or foreign assets",
        title: "Switch to assisted review",
        body: "These schedules are disclosure-sensitive and should be checked with supporting documents."
      },
      {
        signal: "Notice, defect, or prior mismatch",
        title: "Do not self-resolve blindly",
        body: "Use notice or revision support before responding or re-filing."
      }
    ],
    proofCards: [
      {
        title: "Simple-case orientation",
        body: "The service is positioned for taxpayers who can verify their own data and output."
      },
      {
        title: "Clear escalation path",
        body: "Users can move to assisted review when the filing profile becomes complex."
      },
      {
        title: "No hidden advice promise",
        body: "The copy separates guided filing from personalized tax advice."
      }
    ],
    ctaMicrocopy: "Start if your records are straightforward; switch to assisted review when a disclosure feels uncertain.",
    disclaimers: [
      "Self filing is not a substitute for professional review in complex or high-risk cases.",
      "You are responsible for checking the final return, upload, e-verification, and portal acknowledgements.",
      "Use assisted filing for foreign assets, business income, large capital gains, notices, or uncertain disclosures."
    ],
    faqs: [
      {
        question: "Who should use self ITR filing?",
        answer:
          "It is best for taxpayers with simple salary, house property, interest, and common deduction details who are comfortable reviewing their own return."
      },
      {
        question: "Can I move from self filing to assisted filing?",
        answer:
          "Yes. If your case includes capital gains, foreign assets, business income, a notice, or unclear tax treatment, you can request assisted review."
      },
      {
        question: "Does self filing include tax advice?",
        answer:
          "Self filing provides a guided workflow. Personalized tax advice or document review should be taken through an assisted plan."
      }
    ]
  },
  gstReturnFiling: {
    slug: "gst-return-filing",
    title: "GST Return Filing",
    category: "GST",
    summary:
      "GST return support for registered businesses that need clean invoice data, ITC reconciliation, liability review, and timely filing coordination.",
    primaryCta: "Request scope review",
    secondaryCta: "Call Taxblock",
    startingPrice: "₹1,499",
    pricingNote:
      "Pricing varies by filing frequency, number of GSTINs, invoice volume, reconciliation complexity, and whether prior-period cleanup is required.",
    inclusions: [
      "GSTR-1 and GSTR-3B working preparation support",
      "Sales, purchase, credit note, debit note, and e-invoice data review",
      "Input tax credit reconciliation from available records",
      "Late fee, interest, and mismatch review based on shared data",
      "Filing coordination after client approval"
    ],
    documentChecklist: [
      "GSTIN, portal access or authorization, and filing frequency details",
      "Sales register, purchase register, credit notes, debit notes, and expense invoices",
      "E-way bill, e-invoice, POS, marketplace, or payment-gateway reports where applicable",
      "Previous returns, cash ledger, credit ledger, liability ledger, and notices if any"
    ],
    proofPoints: [
      "Reconciliation-led workflow before filing",
      "Client approval requested before submission",
      "Mismatch and late-fee issues are flagged from records shared"
    ],
    scanAnchors: ["ITC reconciliation", "Invoice matching", "Filing approval"],
    bestFor: [
      "Registered businesses filing monthly or quarterly GST returns",
      "Sellers with marketplace, POS, e-invoice, or payment-gateway reports",
      "Businesses that need prior-period mismatch review before filing"
    ],
    processSteps: [
      {
        title: "Collect GST records",
        body: "Gather GSTIN details, portal status, filing frequency, sales and purchase registers, credit notes, debit notes, and previous returns."
      },
      {
        title: "Reconcile sales and ITC",
        body: "Compare business records with available portal data, vendor invoices, e-invoice reports, and ledgers where provided."
      },
      {
        title: "Prepare return workings",
        body: "Prepare GSTR-1 and GSTR-3B working notes, tax payable summary, late-fee or interest indicators, and mismatch exceptions."
      },
      {
        title: "File after approval",
        body: "Proceed with filing coordination only after the business confirms the working and payment position."
      }
    ],
    timeline: [
      {
        label: "Day 0",
        title: "Records intake",
        body: "Confirm GSTIN, filing period, return frequency, portal access or authorization, and available registers."
      },
      {
        label: "Working",
        title: "Reconciliation and liability",
        body: "Review output tax, input tax credit, reverse charge, late fees, and exception items."
      },
      {
        label: "Filing",
        title: "Approval and submission support",
        body: "Share final working for approval before filing support and payment coordination."
      }
    ],
    decisionGuide: [
      {
        signal: "Regular monthly filing",
        title: "Use standard GST return support",
        body: "Best when current-period records are ready and prior returns do not need cleanup."
      },
      {
        signal: "Missing invoices or ITC mismatch",
        title: "Add reconciliation scope",
        body: "Vendor gaps, e-invoice differences, and purchase mismatches should be reviewed before finalizing ITC."
      },
      {
        signal: "Old periods or notices",
        title: "Scope cleanup separately",
        body: "Prior-period defaults, notices, or blocked filing sequences require a separate review of ledgers and portal history."
      }
    ],
    proofCards: [
      {
        title: "Invoice-first workflow",
        body: "GST working starts from sales, purchase, credit note, debit note, and portal records instead of only a final tax number."
      },
      {
        title: "ITC exceptions visible",
        body: "Available mismatches and missing records are flagged so the business can decide before filing."
      },
      {
        title: "Approval checkpoint",
        body: "The business reviews liability, late fees, and key exceptions before filing support continues."
      }
    ],
    ctaMicrocopy: "Share basic contact details first. Taxblock confirms the service scope before documents, payment, or filing work begins.",
    disclaimers: [
      "GST liability, interest, late fees, and portal restrictions depend on statutory rules and records available on the GST portal.",
      "Vendor non-compliance and missing invoices may affect input tax credit.",
      "Taxblock does not guarantee acceptance of any GST position by the department."
    ],
    faqs: [
      {
        question: "Do you handle monthly and quarterly GST returns?",
        answer:
          "Yes. Support can be scoped for monthly or quarterly filing depending on your registration type, turnover, scheme eligibility, and portal status."
      },
      {
        question: "Can you clean up old GST filing mismatches?",
        answer:
          "Yes, but cleanup is scoped separately after reviewing prior returns, ledgers, notices, invoices, and reconciliation gaps."
      },
      {
        question: "Will you file without my approval?",
        answer:
          "No. Filing support should proceed only after the business reviews the working, tax payable, and key reconciliation notes."
      }
    ]
  },
  bookkeepingAccounting: {
    slug: "bookkeeping-accounting",
    title: "Bookkeeping & Accounting",
    category: "Business Compliance",
    summary:
      "Monthly accounting support for small businesses, professionals, and growing teams that need reliable books for GST, TDS, payroll, audit, and management reporting.",
    primaryCta: "Request scope review",
    secondaryCta: "Call Taxblock",
    startingPrice: "₹1,999",
    pricingNote:
      "Pricing depends on transaction volume, number of bank accounts, GSTINs, payroll records, accounting software, and cleanup backlog.",
    inclusions: [
      "Sales, purchase, expense, bank, cash, and journal entry posting",
      "Bank and ledger reconciliation",
      "GST and TDS-ready accounting summaries",
      "Receivable, payable, and expense category review",
      "Monthly closing checklist and exception notes"
    ],
    documentChecklist: [
      "Bank statements, credit card statements, cash records, and loan statements",
      "Sales invoices, purchase invoices, expense bills, and payment receipts",
      "GST, TDS, payroll, marketplace, POS, and payment-gateway reports",
      "Opening balances, prior books, accounting software access, and chart of accounts"
    ],
    proofPoints: [
      "Monthly checklist keeps missing documents visible",
      "Reconciled books support GST, TDS, audit, and ITR workflows",
      "Exception notes help owners resolve data gaps before filings"
    ],
    scanAnchors: ["Monthly close", "Bank reconciliation", "Exception notes"],
    bestFor: [
      "Founders, agencies, consultants, retailers, and SMEs without a clean monthly close",
      "Businesses preparing for GST, TDS, income-tax filing, funding, or audit review",
      "Teams with scattered invoices, bank entries, and payment-gateway records"
    ],
    processSteps: [
      {
        title: "Set up books structure",
        body: "Confirm entity details, accounting period, chart of accounts, GSTINs, bank accounts, opening balances, and software access."
      },
      {
        title: "Post and classify transactions",
        body: "Record sales, purchases, expenses, bank entries, cash entries, payroll summaries, and journals from shared records."
      },
      {
        title: "Reconcile ledgers",
        body: "Match bank, vendor, customer, GST, TDS, loan, and payment-gateway balances where records are available."
      },
      {
        title: "Close with exceptions",
        body: "Share missing-document, unreconciled-entry, and owner-action notes before monthly close."
      }
    ],
    timeline: [
      {
        label: "Setup",
        title: "Opening balance and access",
        body: "Confirm software, prior books, opening balances, bank accounts, and reporting cadence."
      },
      {
        label: "Monthly",
        title: "Posting and reconciliation",
        body: "Post entries, reconcile records, and flag gaps for the current period."
      },
      {
        label: "Close",
        title: "Reports and exception list",
        body: "Share closing summaries and unresolved items for owner review."
      }
    ],
    decisionGuide: [
      {
        signal: "Current books are mostly clean",
        title: "Monthly bookkeeping fits",
        body: "Use recurring accounting support when source records are available and prior balances are reliable."
      },
      {
        signal: "Several months are incomplete",
        title: "Start with cleanup",
        body: "Backlog work should be scoped by period, transaction volume, and quality of existing ledgers."
      },
      {
        signal: "Audit or tax filing is due",
        title: "Add audit-ready review",
        body: "Books may need GST, TDS, fixed asset, loan, and party-balance reconciliation before audit or return filing."
      }
    ],
    proofCards: [
      {
        title: "Close checklist",
        body: "Monthly workflow makes missing invoices, bank gaps, and classification questions visible."
      },
      {
        title: "Filing-ready records",
        body: "Books are organized to support GST, TDS, business return, and audit workflows."
      },
      {
        title: "Owner action list",
        body: "Unresolved items are separated from completed entries so business owners know what to provide."
      }
    ],
    ctaMicrocopy: "Share basic contact details first. Taxblock confirms the service scope before documents, payment, or filing work begins.",
    disclaimers: [
      "Bookkeeping accuracy depends on timely and complete records from the client.",
      "Management reports are prepared from available books and are not an audit opinion.",
      "Tax filing, payroll filing, ROC filing, or audit certification may be separately scoped."
    ],
    faqs: [
      {
        question: "Can you take over messy books?",
        answer:
          "Yes. Cleanup can start after reviewing existing ledgers, bank statements, invoices, GST data, opening balances, and the period to be corrected."
      },
      {
        question: "Do monthly books include GST filing?",
        answer:
          "Bookkeeping can prepare GST-ready data, but GST filing may be billed separately depending on return frequency and reconciliation scope."
      },
      {
        question: "Which businesses need this service?",
        answer:
          "It works for freelancers, consultants, retailers, agencies, startups, and SMEs that need books ready for tax, GST, funding, or internal review."
      }
    ]
  },
  taxAuditBusinessAudit: {
    slug: "tax-audit-business-audit",
    title: "Tax Audit & Business Audit",
    category: "Business Compliance",
    summary:
      "Audit-readiness and filing coordination for businesses and professionals that need ledger review, tax-audit schedules, reconciliations, and business return support.",
    primaryCta: "Request scope review",
    secondaryCta: "Call Taxblock",
    startingPrice: "₹16,999",
    pricingNote:
      "Final pricing depends on turnover, books quality, branch count, GST/TDS reconciliation, inventory, loan schedules, and audit-report complexity.",
    inclusions: [
      "Books and trial balance review for audit readiness",
      "GST, TDS, fixed asset, loan, and party balance reconciliation support",
      "Form 3CD input collection and schedule preparation assistance",
      "Business or professional income return coordination",
      "Exception list for missing records, mismatches, and management confirmations"
    ],
    documentChecklist: [
      "Audited or draft books, ledgers, trial balance, profit and loss, and balance sheet",
      "Bank statements, loan statements, fixed asset register, inventory details, and party confirmations",
      "GST returns, TDS returns, challans, notices, and reconciliation workings",
      "Prior-year audit report, depreciation chart, related-party details, and statutory registrations"
    ],
    proofPoints: [
      "Audit workflow starts with document and reconciliation gap review",
      "Client confirmations are requested for management-controlled facts",
      "Audit scope is separated from bookkeeping cleanup and statutory payments"
    ],
    scanAnchors: ["Audit readiness", "Ledger review", "Form 3CD inputs"],
    bestFor: [
      "Businesses and professionals approaching tax audit or year-end return filing",
      "Entities with GST, TDS, loans, fixed assets, inventory, or party-balance reconciliation needs",
      "Owners who need books cleaned before a qualified professional finalizes audit reporting"
    ],
    processSteps: [
      {
        title: "Confirm audit applicability and scope",
        body: "Review turnover, profession, presumptive-tax choices, books status, prior filings, and the period under audit."
      },
      {
        title: "Run books gap review",
        body: "Check trial balance, ledgers, bank accounts, GST, TDS, fixed assets, loans, inventory, and party balances for audit-readiness issues."
      },
      {
        title: "Prepare audit inputs",
        body: "Organize Form 3CD inputs, schedules, management confirmations, reconciliations, and exception notes for review."
      },
      {
        title: "Coordinate filing support",
        body: "Support business return coordination and audit-report workflow after the professional review and client confirmations."
      }
    ],
    timeline: [
      {
        label: "Discovery",
        title: "Applicability and documents",
        body: "Confirm whether audit is likely applicable and whether core books and statutory records are available."
      },
      {
        label: "Readiness",
        title: "Reconciliation and exceptions",
        body: "Identify ledger gaps, statutory mismatches, missing confirmations, and cleanup items."
      },
      {
        label: "Audit pack",
        title: "Schedules and confirmations",
        body: "Prepare working papers, schedule inputs, and confirmation list for professional review."
      }
    ],
    decisionGuide: [
      {
        signal: "Clean books and records",
        title: "Proceed to audit coordination",
        body: "When books, reconciliations, and confirmations are ready, the focus shifts to schedules and reporting support."
      },
      {
        signal: "Unreconciled ledgers",
        title: "Do cleanup first",
        body: "Bank, GST, TDS, loan, inventory, and party-balance gaps should be addressed before audit finalization."
      },
      {
        signal: "Applicability is unclear",
        title: "Start with threshold review",
        body: "Turnover, profession, presumptive options, losses, and current law should be reviewed before committing to a filing path."
      }
    ],
    proofCards: [
      {
        title: "Audit-readiness first",
        body: "The workflow separates document gaps and ledger cleanup from final reporting work."
      },
      {
        title: "Management confirmations",
        body: "Client-controlled facts such as loans, related parties, inventory, and balances are explicitly confirmed."
      },
      {
        title: "Scope separation",
        body: "Bookkeeping cleanup, statutory payments, audit certification, and return filing are kept as clear workstreams."
      }
    ],
    ctaMicrocopy: "Share basic contact details first. Taxblock confirms the service scope before documents, payment, or filing work begins.",
    disclaimers: [
      "Audit applicability and reporting requirements depend on current law and the client's facts.",
      "Certification, if required, depends on review by the qualified professional engaged for the audit.",
      "Taxblock does not guarantee absence of future notices or scrutiny."
    ],
    faqs: [
      {
        question: "How do I know if tax audit applies?",
        answer:
          "Applicability depends on turnover, profession, presumptive taxation choices, losses, and other facts. Share your books and income details for a scope review."
      },
      {
        question: "Can you prepare books and audit support together?",
        answer:
          "Yes, but bookkeeping cleanup and audit coordination should be scoped separately so timelines, responsibilities, and fees remain clear."
      },
      {
        question: "What should I prepare before audit work starts?",
        answer:
          "Keep books, bank statements, GST/TDS records, ledgers, fixed assets, loans, inventory, and prior-year reports ready for review."
      }
    ]
  },
  noticeRevision: {
    slug: "notice-revision",
    title: "Notice & Return Revision",
    category: "Income Tax",
    summary:
      "Document-led review for income-tax notices, defective returns, AIS/TDS mismatches, missed income, wrong schedules, and revised return decisions.",
    primaryCta: "Request scope review",
    secondaryCta: "Call Taxblock",
    startingPrice: "₹1,499",
    pricingNote:
      "Pricing depends on notice type, assessment year, response deadline, portal records, prior return quality, and whether revised filing is required.",
    inclusions: [
      "Notice, intimation, or defect review",
      "AIS, Form 26AS, filed return, and computation comparison",
      "Issue summary with recommended next action",
      "Draft response or revised-return support where in scope",
      "Portal submission coordination after client approval"
    ],
    documentChecklist: [
      "Notice, intimation, demand, or defect communication",
      "Filed ITR acknowledgement, computation, Form 26AS, AIS, and TIS",
      "Income proofs, deduction proofs, challans, capital gain statements, and bank details",
      "Prior responses, portal screenshots, and deadline information"
    ],
    proofPoints: [
      "Issue-first review before drafting a response",
      "Portal records are compared with documents shared by the taxpayer",
      "Client approval is required before response or revised filing support"
    ],
    scanAnchors: ["Notice triage", "AIS mismatch review", "Revision window"],
    bestFor: [
      "Taxpayers with defective return notices, demand intimations, or AIS/TDS mismatches",
      "People who missed income, deductions, schedules, foreign assets, or capital gains in a filed return",
      "Cases where the response deadline or revision window needs immediate review"
    ],
    processSteps: [
      {
        title: "Read the notice first",
        body: "Identify notice section, assessment year, response deadline, demand or defect amount, and what the department is asking for."
      },
      {
        title: "Compare return and portal data",
        body: "Check filed ITR, computation, AIS, TIS, Form 26AS, challans, and supporting documents for the exact mismatch."
      },
      {
        title: "Choose response route",
        body: "Decide whether the matter needs a response, revised return, rectification, payment, document upload, or further advisory."
      },
      {
        title: "Submit after approval",
        body: "Draft response or revision support proceeds only after the taxpayer confirms facts and supporting documents."
      }
    ],
    timeline: [
      {
        label: "Urgent",
        title: "Deadline and notice type",
        body: "Confirm the statutory response date and whether portal action is still available."
      },
      {
        label: "Review",
        title: "Mismatch and remedy",
        body: "Compare portal records with the filed return and documents to identify the correction path."
      },
      {
        label: "Action",
        title: "Response or revision",
        body: "Prepare the selected response route and retain acknowledgement or submission proof."
      }
    ],
    decisionGuide: [
      {
        signal: "AIS or TDS mismatch",
        title: "Reconcile before responding",
        body: "Check whether the mismatch comes from duplicated income, missing TDS, wrong head, or third-party reporting."
      },
      {
        signal: "Missed income or deduction",
        title: "Review revision eligibility",
        body: "Revision may be available only within the permitted window and based on the return status."
      },
      {
        signal: "Demand or defect notice",
        title: "Do not ignore the deadline",
        body: "Response options narrow if the deadline passes or required portal steps are missed."
      }
    ],
    proofCards: [
      {
        title: "Issue-first triage",
        body: "The service starts by identifying the notice issue instead of drafting a generic response."
      },
      {
        title: "Portal-data comparison",
        body: "Filed return data is compared with AIS, TIS, Form 26AS, and challan records."
      },
      {
        title: "Action path clarity",
        body: "Response, revision, rectification, and payment routes are separated before client approval."
      }
    ],
    ctaMicrocopy: "Share basic contact details first. Taxblock confirms the service scope before documents, payment, or filing work begins.",
    disclaimers: [
      "Response acceptance, demand deletion, refund release, and assessment outcome are controlled by the tax department.",
      "Late or incomplete information may limit available remedies.",
      "Revision is allowed only where the law and portal window permit it."
    ],
    faqs: [
      {
        question: "Can every notice be solved by revising the return?",
        answer:
          "No. Some matters need a response, rectification, payment, appeal, or document clarification. Revision is used only when legally available and appropriate."
      },
      {
        question: "What if the response deadline is close?",
        answer:
          "Share the notice immediately. Urgent review may be possible, but options depend on notice type, documents available, and portal status."
      },
      {
        question: "Do you guarantee notice closure?",
        answer:
          "No. Taxblock can prepare and coordinate a response based on documents and law, but the department decides acceptance and follow-up action."
      }
    ]
  },
  nriForeignAssetUsTax: {
    slug: "nri-foreign-asset-us-tax",
    title: "NRI, Foreign Asset & US Tax",
    category: "International Tax",
    summary:
      "Specialized support for Indian tax residency, NRI filing, foreign asset schedules, RSUs, ESOPs, foreign dividends, FTC, and US tax return coordination.",
    primaryCta: "Request scope review",
    secondaryCta: "Call Taxblock",
    startingPrice: "₹4,999",
    pricingNote:
      "Pricing depends on residency, number of foreign accounts/assets, RSU or ESOP transactions, capital gains, foreign tax credit, and US return scope.",
    inclusions: [
      "Indian tax residency and return-form review",
      "Foreign asset and foreign income checklist",
      "RSU, ESOP, foreign dividend, and overseas capital gain reporting support",
      "Foreign Tax Credit document review where applicable",
      "US tax return preparation coordination when separately scoped"
    ],
    documentChecklist: [
      "Passport travel dates, visa status, Indian and overseas address details",
      "Foreign bank, brokerage, retirement, RSU/ESOP, dividend, and tax withholding statements",
      "Indian Form 16, AIS, Form 26AS, bank interest, capital gains, and property records",
      "US W-2, 1099, 1042-S, prior returns, IRS notices, and state details where applicable"
    ],
    proofPoints: [
      "Separate checklist for Indian disclosure and US tax documents",
      "Foreign assets and FTC are reviewed as disclosure-sensitive items",
      "Complex cases are scoped before filing commitments are made"
    ],
    scanAnchors: ["Residency review", "Foreign asset schedule", "FTC documents"],
    bestFor: [
      "NRIs and returning residents with Indian income, overseas income, or residency uncertainty",
      "Employees with RSUs, ESOPs, foreign shares, dividends, brokerage accounts, or overseas bank accounts",
      "Taxpayers who need Indian disclosure review alongside US tax document coordination"
    ],
    processSteps: [
      {
        title: "Map residency and jurisdictions",
        body: "Review travel days, visa status, Indian income, overseas income, and whether Indian or US filing obligations need separate handling."
      },
      {
        title: "Inventory foreign assets",
        body: "Collect foreign bank, brokerage, retirement, RSU, ESOP, dividend, tax withholding, and sale statements."
      },
      {
        title: "Review disclosure and FTC",
        body: "Check foreign asset schedules, overseas income reporting, foreign tax credit documents, and treaty-sensitive positions where relevant."
      },
      {
        title: "Coordinate filing streams",
        body: "Separate Indian return work, US return coordination, state-tax questions, and FBAR or FATCA-sensitive items where applicable."
      }
    ],
    timeline: [
      {
        label: "Residency",
        title: "Travel and status review",
        body: "Confirm Indian residential status and whether overseas filing coordination is needed."
      },
      {
        label: "Disclosure",
        title: "Foreign assets and income",
        body: "Create a checklist for accounts, shares, RSUs, dividends, capital gains, and taxes withheld."
      },
      {
        label: "Filing",
        title: "Indian and US workstreams",
        body: "Coordinate Indian return support and US tax preparation scope as separate but connected workstreams."
      }
    ],
    decisionGuide: [
      {
        signal: "NRI with only Indian income",
        title: "Start with Indian filing review",
        body: "Check taxable Indian income, TDS, refund claims, capital gains, property income, and filing thresholds."
      },
      {
        signal: "Resident with foreign assets",
        title: "Prioritize disclosure schedules",
        body: "Foreign bank accounts, brokerage accounts, RSUs, ESOPs, dividends, and sale transactions may need detailed reporting."
      },
      {
        signal: "US documents involved",
        title: "Scope US coordination separately",
        body: "W-2, 1099, 1042-S, state tax, FBAR, and FATCA-sensitive matters should be reviewed as a separate stream."
      }
    ],
    proofCards: [
      {
        title: "Residency-led start",
        body: "The workflow begins with travel days and status because reporting duties depend heavily on residency."
      },
      {
        title: "Disclosure inventory",
        body: "Foreign accounts, shares, RSUs, ESOPs, dividends, and tax-credit documents are treated as checklist items."
      },
      {
        title: "Separate jurisdictions",
        body: "Indian return, US return, state-tax, FBAR, and FATCA questions are scoped separately to avoid overpromising."
      }
    ],
    ctaMicrocopy: "Share basic contact details first. Taxblock confirms the service scope before documents, payment, or filing work begins.",
    disclaimers: [
      "Residency, treaty positions, FTC eligibility, and disclosure requirements depend on facts and current law.",
      "Taxblock does not guarantee treaty benefit, credit allowance, refund, or notice-free processing.",
      "US tax, state tax, FBAR, FATCA, and Indian disclosure obligations may require separate professional review."
    ],
    faqs: [
      {
        question: "Do NRIs always need to file an Indian return?",
        answer:
          "Not always. Filing depends on Indian income, TDS, refund claims, assets, transactions, and reporting conditions. A residency and income review is recommended."
      },
      {
        question: "Do foreign shares or RSUs need disclosure in India?",
        answer:
          "Many resident taxpayers must report foreign assets and related income. Requirements depend on residency status, asset type, ownership, and the relevant schedule."
      },
      {
        question: "Can you help with US tax filing too?",
        answer:
          "Yes, US return preparation can be coordinated when separately scoped with the relevant US income, withholding, residency, and state tax documents."
      }
    ]
  }
};

export const paidServiceLandingSlugs = [
  serviceDetailContent.assistedItr.slug,
  serviceDetailContent.gstReturnFiling.slug,
  serviceDetailContent.bookkeepingAccounting.slug,
  serviceDetailContent.taxAuditBusinessAudit.slug,
  serviceDetailContent.noticeRevision.slug,
  serviceDetailContent.nriForeignAssetUsTax.slug
] as const;

export const assistedPlans: Plan[] = [
  {
    id: "9f75c493-f7e5-4f6c-bc39-96d963c4e8a1",
    name: "BRONZE",
    description: "Ideal for individuals with straightforward income sources and standard tax filing needs.",
    price: "₹599",
    cadence: "/one time",
    featured: true,
    features: [
      "Single Form 16",
      "Single house property",
      "Interest Income (Saving or FD)",
      "Dividend Income",
      "Pension Income"
    ],
    excludedFeatures: [
      "Brought forward loss",
      "Capital Gains",
      "Foreign asset disclosure"
    ]
  },
  {
    id: "dfb5fdf1-a054-4522-ad72-f65c31973f16",
    name: "SILVER",
    description: "Best suited for taxpayers with multiple employers or additional property-related income.",
    price: "₹1,999",
    cadence: "/one time",
    features: [
      "Everything in Bronze",
      "Multiple Form 16",
      "Multiple house property",
      "Brought forward loss",
      "LTCG (upto Rs.1.25 Lacs Profit)"
    ],
    excludedFeatures: [
      "Foreign asset disclosure",
      "Capital Gains"
    ]
  },
  {
    id: "ba311c51-2492-423e-864c-b20b8cbc1caa",
    name: "GOLD",
    description: "Designed for investors and individuals with capital gains or foreign asset disclosures.",
    price: "₹3,999",
    cadence: "/one time",
    features: [
      "Everything in Silver",
      "Foreign asset disclosure",
      "Indian Capital Gain from Shares or MF",
      "Sale of House Property"
    ],
    excludedFeatures: ["Business & professional income"]
  },
  {
    id: "dcfa0aaa-385f-4084-ba4f-fad1ee7bb59d",
    name: "PLATINUM",
    description: "Recommended for taxpayers with foreign income and international financial disclosures.",
    price: "₹4,999",
    cadence: "/one time",
    features: [
      "Everything in Gold",
      "Sale of Foreign Shares",
      "Foreign Dividend",
      "Foreign Rental Income",
      "Other Foreign Income",
      "Crypto Income",
      "Non-Resident Filing"
    ],
    excludedFeatures: ["Business & professional income"]
  },
  {
    id: "475a7c19-da15-4349-b8c6-f8d293d6ecdb",
    name: "DIAMOND",
    description: "Tailored for freelancers, consultants, and business owners with professional or business income.",
    price: "₹5,999",
    cadence: "/one time",
    features: ["Everything in Platinum", "Business & professional income", "Freelance income"],
    excludedFeatures: ["Tax Audit"]
  },
  {
    id: "06ed6179-c62f-4dca-9f72-8501cfe88775",
    name: "Express Filing",
    description: "Priority assistance for taxpayers who want a faster review workflow and expert consultation.",
    price: "₹4,999",
    cadence: "/one time",
    features: [
      "Fast-track tax filing with priority support",
      "Priority document review workflow",
      "Bronze + Silver + Gold Features Included"
    ]
  },
  {
    id: "7c0a18e9-95ee-45e8-8a5c-6f5b41a7b3fd",
    name: "One-to-One Express ITR Filing",
    description: "Priority filing support with a dedicated expert and video consultation.",
    price: "₹7,499",
    cadence: "/one time",
    features: [
      "Express ITR Filing",
      "Dedicated One-to-One Tax Expert",
      "Video Call Consultation",
      "Personalized Tax Review",
      "Priority review and support",
      "Bronze + Silver + Gold + Platinum Features Included"
    ]
  },
  {
    id: "4fe63356-e6c8-484d-8685-8b71fc7c94c0",
    name: "Revision of Return",
    description:
      "Correct errors, omissions, or inaccurate information in your previously filed Income Tax Return to ensure compliance and avoid future notices.",
    price: "₹1,499",
    cadence: "/one time",
    features: [
      "Starts at ₹1,499 + GST",
      "Actual pricing may vary depending on the complexity and scope of revisions required in the ITR."
    ]
  }
];

export const selfPlans: Plan[] = [
  {
    name: "ITR-1",
    description:
      "Salary, house property, and other-source income such as interest or dividends, subject to the limits and eligibility rules for the applicable year.",
    price: "₹0",
    cadence: "/one time",
    featured: true,
    features: [
      "Multiple Form 16",
      "House property income where eligible",
      "Income from other sources",
      "Eligibility reviewed against the applicable ITR-1 rules",
      "Supported capital-gain disclosures where permitted by the form"
    ],
    excludedFeatures: [
      "Brought forward loss",
      "Capital Gains",
      "Foreign asset disclosure"
    ]
  }
];

export const homeFaqs: FaqItem[] = [
  {
    question: "What services do you offer for individuals?",
    answer:
      "We offer expert-assisted ITR filing, tax planning, income tax notice handling, US taxation, and POI verification for individuals across all income types."
  },
  {
    question: "How do you assist businesses with taxation and compliance?",
    answer:
      "We support GST compliance, bookkeeping, audit readiness, business return filing, and related compliance workflows with document-led expert review."
  },
  {
    question: "What solutions do you provide for SMEs?",
    answer:
      "SMEs can use Taxblock for bookkeeping, payroll, GST filings, annual compliance, accounting cleanup, and tax planning."
  },
  {
    question: "Is your platform secure for handling sensitive financial data?",
    answer:
      "Taxblock uses controlled workflows, need-based access, and expert review practices to handle sensitive tax and financial documents with care."
  },
  {
    question: "How can I get started with your services?",
    answer:
      "Choose a service, select the plan that matches your needs, and continue with account creation."
  },
  {
    category: "Assisted Filing",
    question: "Which Taxblock ITR service fits my case?",
    answer:
      "Use self filing only for straightforward returns you are comfortable reviewing yourself. Choose assisted filing when you have multiple income sources, capital gains, foreign assets, crypto, business income, a notice, or you want document-led review before filing."
  },
  {
    category: "Support",
    question: "Does Taxblock guarantee refunds or tax outcomes?",
    answer:
      "No. Taxblock does not guarantee refunds, deductions, acceptance of a filing position, notice closure, or department processing timelines. Outcomes depend on your facts, documents, law, and the relevant tax authority."
  },
  {
    category: "Privacy",
    question: "How does Taxblock handle my personal data?",
    answer:
      "Taxblock uses controlled workflows, need-based access, analytics and advertising measurement with consent where required, and service-team lead routing to handle enquiries and service records. Privacy requests can be sent through support@taxblock.in or the published grievance contact."
  },
  {
    category: "Privacy",
    question: "Should I send PAN, tax documents, passwords, or OTPs in the first-touch form?",
    answer:
      "No. First-touch forms are only for service fit and basic contact details. Do not send PAN, income details, passwords, OTPs, or tax documents until Taxblock confirms the correct secure next step."
  },
  {
    category: "GST",
    question: "What is included in Taxblock's GST filing scope?",
    answer:
      "GST filing scope usually covers record intake, invoice and ITC review, return working, and filing coordination after approval. Prior-period cleanup, notices, payments, and complex mismatch resolution may need separate scope."
  },
  {
    category: "Business",
    question: "What is included in bookkeeping and accounting support?",
    answer:
      "Bookkeeping scope usually covers transaction posting, reconciliations, GST- and TDS-ready summaries, and exception notes. Payroll filing, audit certification, statutory payments, and backlog cleanup may be scoped separately."
  },
  {
    category: "Notice & Revision",
    question: "What falls under notice and return revision support?",
    answer:
      "This support covers issue review, AIS and Form 26AS comparison, response-path assessment, revision eligibility, and submission coordination after approval. Appeal strategy or unresolved disputes may require additional advisory scope."
  },
  {
    category: "International Tax",
    question: "When do I need NRI or foreign asset tax support?",
    answer:
      "Use NRI and foreign asset support when residency is unclear, you hold overseas accounts or shares, receive foreign income, claim foreign tax credit, have RSUs or ESOPs, or need India-US filing coordination."
  },
  {
    category: "Pricing",
    question: "Do plan prices include government fees, penalties, or third-party charges?",
    answer:
      "No. Listed plan prices are starting scope prices unless a page says otherwise. Government fees, taxes, interest, penalties, portal charges, and third-party costs are generally separate unless explicitly included."
  }
];

const faqItemsBase: FaqItem[] = [
  {
    category: "Income Tax",
    question: "How can I save income taxes on an income of around six lakhs INR?",
    answer:
      "Use the right regime comparison, claim eligible deductions, and review salary, interest, and investment details before filing. Taxblock can help validate the best approach."
  },
  {
    category: "Income Tax",
    question: "Are land tax and property tax the same?",
    answer:
      "They are related local levies but not always the same. Property tax is commonly charged by municipal bodies on buildings or land, while land tax depends on the local jurisdiction."
  },
  {
    category: "Income Tax",
    question: "How can you get a TDS refund?",
    answer:
      "File your income tax return with accurate TDS details from Form 26AS or AIS. If excess tax was deducted, the refund is processed after return verification."
  },
  {
    category: "Income Tax",
    question: "Do I have to file an ITR when I do not have any tax liability?",
    answer:
      "You may still need to file if your income crosses prescribed thresholds, you need a refund, or you meet specific reporting criteria."
  },
  {
    category: "Income Tax",
    question: "How do I check the ITR refund status online?",
    answer:
      "Use the income tax portal or refund status utility with your PAN and assessment year details."
  },
  {
    category: "GST",
    question: "What is GST? How do I stay updated with changes in GST and its compliance?",
    answer:
      "GST is India's goods and services tax. Businesses should track official notifications, return due dates, input tax credit rules, and registration thresholds."
  },
  {
    category: "Income Tax",
    question: "What does an annual information statement (AIS) mean for taxpayers?",
    answer:
      "AIS is a consolidated tax information statement that reports income, TDS, investments, and other transactions available to the tax department."
  },
  {
    category: "Income Tax",
    question: "What if my income tax return is rejected?",
    answer:
      "Review the rejection reason, correct the defect or mismatch, and resubmit within the permitted timeline."
  },
  {
    category: "Income Tax",
    question: "How do I submit an ITR on the income tax government portal?",
    answer:
      "Prepare the applicable return, validate the data, upload the return or JSON on incometax.gov.in, and complete e-verification."
  },
  {
    category: "Income Tax",
    question: "Do we need to pay tax on a Diwali bonus/gift?",
    answer:
      "Bonuses from employers are generally taxable as salary. Gifts can be taxable depending on source, value, and relationship."
  },
  {
    category: "Investments",
    question: "Do I have to pay taxes on unrealized gains in India?",
    answer:
      "In most common cases, tax is triggered on realized sale or transfer, not merely on market value movement. Specific asset rules should be checked."
  },
  {
    category: "Income Tax",
    question: "Why do all salaried employees need to file an ITR?",
    answer:
      "ITR filing creates a formal income record, enables refunds, helps with loans and visas, and may be mandatory when income or reporting conditions apply."
  },
  {
    category: "Income Tax",
    question: "What are the income tax benefits on house rent?",
    answer:
      "Eligible salaried taxpayers may claim HRA exemption, while others may review deductions available under the applicable provisions and tax regime."
  },
  {
    category: "GST",
    question: "Who is eligible for the input tax credit?",
    answer:
      "Registered GST taxpayers may claim input tax credit when statutory conditions are met, including valid invoices, business use, receipt of goods or services, and vendor compliance."
  },
  {
    category: "Income Tax",
    question: "How many days will it take for an income tax refund?",
    answer:
      "Refund timing varies by processing status, verification, and bank validation. Track the status on the income tax portal."
  },
  {
    category: "Assisted Filing",
    question: "What documents are needed for assisted ITR filing?",
    answer:
      "Keep Form 16, AIS, Form 26AS, bank interest details, investment proofs, capital gains statements, rent or home-loan details, and any foreign asset or income disclosures ready."
  },
  {
    category: "Assisted Filing",
    question: "Can Taxblock handle capital gains and foreign asset disclosure?",
    answer:
      "Yes. Higher assisted plans cover Indian capital gains, foreign shares, foreign dividends, rental income, crypto income, non-resident filing, and related disclosures."
  },
  {
    category: "Business",
    question: "Do you support freelancers and consultants?",
    answer:
      "Freelancers and consultants can get help with professional income, presumptive taxation review, expenses, GST applicability, advance tax, and business return filing."
  },
  {
    category: "Business",
    question: "Can a startup use Taxblock for compliance throughout the year?",
    answer:
      "Yes. Startups can use Taxblock for bookkeeping, GST, payroll-related coordination, ROC support, tax planning, and year-round advisory workflows."
  },
  {
    category: "GST",
    question: "What happens if a GST return is filed late?",
    answer:
      "Late filing can lead to late fees, interest, blocked return filing for later periods, and compliance notices. Businesses should reconcile invoices before filing."
  },
  {
    category: "Support",
    question: "How do I contact Taxblock support?",
    answer:
      "Use the Contact page, call +91-9890080008, or email support@taxblock.in. Service-specific tax queries can also be routed to the right expert team."
  },
  {
    category: "General",
    question: "What is the difference between a service tax and a service charge?",
    answer:
      "Service tax was a statutory indirect tax under the earlier regime, while a service charge is a business or restaurant charge collected as part of the bill."
  },
  {
    category: "General",
    question: "Do we need to form a proprietorship firm when we apply for COP?",
    answer:
      "A certificate of practice and proprietorship setup depend on the profession, regulator, and business structure. Review the registration requirements before applying."
  },
  {
    category: "General",
    question: "How do I choose the right tax-saving option for senior citizens?",
    answer:
      "Compare the old and new tax regimes, review eligible deductions, pension income, interest income, medical insurance, and available senior-citizen exemptions before choosing."
  },
  {
    category: "General",
    question: "How often can I switch from monthly to quarterly for GST returns in a financial year?",
    answer:
      "GST filing frequency depends on turnover, scheme eligibility, and portal options available for that period. Confirm the current option before changing return frequency."
  },
  {
    category: "General",
    question: "What is a partnership in income tax?",
    answer:
      "A partnership is a business structure where partners share profit, responsibility, and tax reporting. The firm and partners may have separate income-tax implications."
  },
  {
    category: "General",
    question: "How do I calculate my self-employment tax?",
    answer:
      "Start with gross receipts, reduce allowable business expenses, then compute tax under the applicable income-tax rules and advance-tax requirements."
  },
  {
    category: "General",
    question: "Do all the mutual fund investments have tax benefits u/s 80C?",
    answer:
      "No. Section 80C benefits are generally available only for eligible tax-saving mutual funds such as ELSS, subject to statutory limits and regime choice."
  },
  {
    category: "General",
    question: "How much tax do I need to pay in India when I invest in foreign funds like S&P 500 and NASDAQ?",
    answer:
      "Foreign fund taxation depends on asset type, holding period, capital gains rules, dividend treatment, foreign asset reporting, and any applicable tax-credit position."
  },
  {
    category: "General",
    question: "How often is a Form 10-K filed?",
    answer:
      "Form 10-K is an annual filing used in the United States. Tax treatment should be reviewed separately from the reporting form itself."
  },
  {
    category: "General",
    question: "Do I have to pay taxes when buying gold with my crypto?",
    answer:
      "Using crypto to buy an asset can be treated as a transfer or disposal. Tax may apply depending on the gain, jurisdiction, and reporting rules."
  },
  {
    category: "General",
    question: "What are the additional taxes when buying a car out of state?",
    answer:
      "Vehicle purchases can involve registration, road tax, GST, and state-specific charges. The final amount depends on the state and vehicle category."
  },
  {
    category: "General",
    question: "How much tax do I need to pay after selling cryptocurrencies in India?",
    answer:
      "Crypto gains in India are subject to specific virtual digital asset provisions. Review sale value, cost, TDS, and reporting before filing."
  },
  {
    category: "General",
    question: "What are tax benefits not known to all?",
    answer:
      "Often-missed benefits can include eligible insurance, housing, donation, retirement, education, and regime-specific deductions. Eligibility depends on facts and current law."
  },
  {
    category: "General",
    question: "What is the real purpose of Form 16? Is it proof that income tax is paid to the government, or is it to save the income tax from the government?",
    answer:
      "Form 16 summarizes salary and TDS deducted by an employer. It helps prepare the return and reconcile tax credit, but it does not replace ITR filing where required."
  },
  {
    category: "General",
    question: "Should we claim an EPF contribution as a deduction U/S 80C while withdrawing some amount from EPF?",
    answer:
      "EPF contribution and withdrawal taxability should be reviewed separately. Deduction eligibility depends on the contribution, regime, withdrawal timing, and service conditions."
  },
  {
    category: "General",
    question: "If a minor is earning Rs. Ten thousand per month, does he have to file income tax returns?",
    answer:
      "Minor income may be clubbed with a parent in many cases, but independent income and threshold rules can change the filing requirement."
  },
  {
    category: "General",
    question: "What is all the info needed to fill out a schedule C?",
    answer:
      "Schedule C generally needs business income, expenses, business details, accounting method, vehicle or home-office data where applicable, and supporting records."
  },
  {
    category: "General",
    question: "Why is cess still charged after the implementation of GST in India?",
    answer:
      "Cess may continue where separately authorized by law. GST did not remove every cess or levy across all tax contexts."
  },
  {
    category: "General",
    question: "How do I avoid taxes on a home sale?",
    answer:
      "Home-sale tax can often be reduced through eligible exemptions or reinvestment provisions, subject to holding period, asset type, timing, and documentation."
  },
  {
    category: "General",
    question: "What decides the period of filing GST returns? Can a business opt for quarterly filling? Does turnover have a role to play in this?",
    answer:
      "GST filing period is linked to registration type, turnover, scheme eligibility, and selected return option. Turnover often affects monthly versus quarterly eligibility."
  },
  {
    category: "General",
    question: "What turnover should be considered for the GST registration threshold limit?",
    answer:
      "GST threshold is generally evaluated using aggregate turnover across eligible supplies and registrations, subject to state and business-type rules."
  },
  {
    category: "General",
    question: "Can we avoid TDS?",
    answer:
      "TDS cannot be avoided where the law requires deduction. In some cases, lower or nil deduction certificates, declarations, or correct documentation may apply."
  },
  {
    category: "General",
    question: "Can an NRI claim a tax deduction on donations to NGOs in India?",
    answer:
      "NRIs may claim eligible donation deductions if the donation, receipt, PAN details, and applicable regime meet Indian tax-law requirements."
  },
  {
    category: "General",
    question: "GST trader (Electronics Business with 10 Crore Turnover), receiving Commercial Rent (5lakhs per annum) from his property. Is he required to collect & pay GST?",
    answer:
      "GST on commercial rent depends on registration status, aggregate turnover, nature of property, recipient, and supply classification. A specific review is recommended."
  },
  {
    category: "General",
    question: "What are short-term capital gains with less than two years of holding?",
    answer:
      "Short-term capital gain treatment depends on the asset class. Different holding-period thresholds apply to equity, property, debt instruments, and other assets."
  },
  {
    category: "General",
    question: "Can you avoid paying crypto taxes in India?",
    answer:
      "Crypto taxes cannot be avoided where taxable virtual digital asset income exists. Correct reporting, TDS reconciliation, and documentation are required."
  },
  {
    category: "General",
    question: "Are sale proceeds received from inherited property taxable?",
    answer:
      "Inheritance itself is generally not taxed as income, but capital gains may apply when inherited property is sold. Cost and holding period need review."
  },
  {
    category: "General",
    question: "How do I file an income tax return for a proprietorship?",
    answer:
      "Report business income, expenses, balance-sheet details where applicable, GST data if relevant, and choose the correct ITR form for proprietorship income."
  },
  {
    category: "General",
    question: "Can I claim section 80 deduction with section 44ADA (presumptive taxation)?",
    answer:
      "Eligible Chapter VI-A deductions may be available depending on the chosen tax regime and the nature of the deduction, even with presumptive taxation."
  },
  {
    category: "General",
    question: "What happens if I don't pay GST even after 2-3 years?",
    answer:
      "Unpaid GST can lead to interest, penalties, notices, recovery action, and compliance restrictions. Reconciliation and voluntary correction should be reviewed quickly."
  },
  {
    category: "General",
    question: "Will the IRS change the filing deadline?",
    answer:
      "IRS deadlines can change through official announcements or extensions. Check the current IRS guidance for the relevant tax year and location."
  },
  {
    category: "General",
    question: "Who is the authority with whom I can register a complaint if a company is not paying its GST?",
    answer:
      "GST complaints can be routed through the appropriate GST portal or jurisdictional tax authority, depending on the issue and available evidence."
  },
  {
    category: "General",
    question: "Do you have to list every stock sold on your income tax return?",
    answer:
      "Stock-sale reporting depends on the tax jurisdiction and return form. Detailed transaction reporting or summarized schedules may be required."
  },
  {
    category: "General",
    question: "What is the purpose of the 1040 tax form?",
    answer:
      "Form 1040 is the main US individual income tax return used to report income, deductions, credits, and final tax or refund."
  },
  {
    category: "General",
    question: "Which income is tax-free as per income tax (i.e., exempt income)?",
    answer:
      "Exempt income depends on the applicable tax law and year. Common examples may include specified agricultural income, certain allowances, and eligible investments."
  },
  {
    category: "General",
    question: "I had purchased a service from a Singapore-based company, which had charged 18% GST. How do I get tax input on this bill?",
    answer:
      "Input tax credit depends on supplier registration, place of supply, invoice validity, business use, and whether the tax appears in your GST records."
  },
  {
    category: "General",
    question: "What is the difference between the ITR filing date and the due date?",
    answer:
      "The due date is the last date prescribed for timely filing, while the filing date is when the taxpayer actually submits the return."
  },
  {
    category: "General",
    question: "Who is exempt from paying the late fee for filing a tax return after missing the December 31 deadline?",
    answer:
      "Late-fee exemption depends on income level, return type, statutory relief, and the applicable assessment year. Check current income-tax portal guidance."
  },
  {
    category: "General",
    question: "What are the disadvantages of GST for sellers?",
    answer:
      "GST can add compliance work, invoice discipline, reconciliation, working-capital pressure, and return filing obligations, especially for small sellers."
  },
  {
    category: "General",
    question: "What are the benefits of GST for manufacturers and traders?",
    answer:
      "GST can streamline indirect taxes, allow input tax credit, improve invoice traceability, and simplify interstate business compared with multiple earlier levies."
  }
];

const crawlFaqQuestions = [
  "How can I save income taxes on an income of around six lakhs INR?",
  "Are land tax and property tax the same?",
  "How can you get a TDS refund?",
  "How do I submit an ITR on the income tax government portal?",
  "Do I have to file an ITR when I do not have any tax liability?",
  "How do I check the ITR refund status online?",
  "Do we need to pay tax on a Diwali bonus/gift?",
  "What is the difference between a service tax and a service charge?",
  "Do we need to form a proprietorship firm when we apply for COP?",
  "How do I choose the right tax-saving option for senior citizens?",
  "How often can I switch from monthly to quarterly for GST returns in a financial year?",
  "What is a partnership in income tax?",
  "How do I calculate my self-employment tax?",
  "Do all the mutual fund investments have tax benefits u/s 80C?",
  "How much tax do I need to pay in India when I invest in foreign funds like S&P 500 and NASDAQ?",
  "How often is a Form 10-K filed?",
  "Do I have to pay taxes when buying gold with my crypto?",
  "Do I have to pay taxes on unrealized gains in India?",
  "Why do all salaried employees need to file an ITR?",
  "What are the additional taxes when buying a car out of state?",
  "How much tax do I need to pay after selling cryptocurrencies in India?",
  "What are tax benefits not known to all?",
  "What is the real purpose of Form 16? Is it proof that income tax is paid to the government, or is it to save the income tax from the government?",
  "Should we claim an EPF contribution as a deduction U/S 80C while withdrawing some amount from EPF?",
  "If a minor is earning Rs. Ten thousand per month, does he have to file income tax returns?",
  "What is all the info needed to fill out a schedule C?",
  "Why is cess still charged after the implementation of GST in India?",
  "How do I avoid taxes on a home sale?",
  "What decides the period of filing GST returns? Can a business opt for quarterly filling? Does turnover have a role to play in this?",
  "What turnover should be considered for the GST registration threshold limit?",
  "Can we avoid TDS?",
  "Can an NRI claim a tax deduction on donations to NGOs in India?",
  "GST trader (Electronics Business with 10 Crore Turnover), receiving Commercial Rent (5lakhs per annum) from his property. Is he required to collect & pay GST?",
  "What are short-term capital gains with less than two years of holding?",
  "Can you avoid paying crypto taxes in India?",
  "Are sale proceeds received from inherited property taxable?",
  "How do I file an income tax return for a proprietorship?",
  "What are the income tax benefits on house rent?",
  "Can I claim section 80 deduction with section 44ADA (presumptive taxation)?",
  "Who is eligible for the input tax credit?",
  "What happens if I don't pay GST even after 2-3 years?",
  "Will the IRS change the filing deadline?",
  "Who is the authority with whom I can register a complaint if a company is not paying its GST?",
  "How many days will it take for an income tax refund?",
  "Do you have to list every stock sold on your income tax return?",
  "What is the purpose of the 1040 tax form?",
  "Which income is tax-free as per income tax (i.e., exempt income)?",
  "What is GST? How do I stay updated with changes in GST and its compliance?",
  "What does an annual information statement (AIS) mean for taxpayers?",
  "I had purchased a service from a Singapore-based company, which had charged 18% GST. How do I get tax input on this bill?",
  "What if my income tax return is rejected?",
  "What is the difference between the ITR filing date and the due date?",
  "Who is exempt from paying the late fee for filing a tax return after missing the December 31 deadline?",
  "What are the disadvantages of GST for sellers?",
  "Which states are paying the higher GST?",
  "Is GST applicable on Mesne profits, and what is the rate if applicable?",
  "What are the benefits of GST for manufacturers and traders?",
  "What is the penalty under GST for expired e-way bills?",
  "I have received money from my father-in-law. Is it OK if I don't mention that amount in my ITR?",
  "Which ITR form is to be filed by an association if they are following the mutuality concept?",
  "Do NRIs need to pay tax on capital gains?",
  "How can I proceed with my tax filing? I already paid income tax through Net Banking, but not reflected on the portal?",
  "Home-loan income tax benefits are available for how many house properties?",
  "If I buy an Electric vehicle what tax benefits can I get?",
  "Why is the GST return important? Is it necessary to file GST returns every month?",
  "What are the differences between accounting income and economic income?",
  "I have submitted ITR-1 under the new regime. Can I revise it to the old regime for claiming tax benefits?",
  "How can you calculate your bi-weekly income before and after income taxes?",
  "I have capital gains on gold and property; how to file tax returns?",
  "Can I revise my ITR after it is processed?",
  "After filling out a revised return for lesser tax, how do I claim the tax paid on the original return?",
  "How can I avail tax benefits on income from other sources?",
  "Is there any formula to calculate the EIC for the USA tax filing?",
  "Can I also include interest gained on PPF as an IT investment?",
  "If the income tax is increased by 19% and the net income is reduced by 1%, what is the income tax rate?",
  "What is the introductory rate of a quarterly GST return?",
  "What are some clever ways to get rid of income tax for IT professionals?",
  "Does donation reduce taxes?",
  "What is the approximate quarterly GST return filling rate?",
  "How do you file a TDS return for NRI?",
  "Do property taxes increase if the assessed value does?",
  "Can I withdraw my PF after ten years of leaving a company?",
  "How do you claim family tax benefits?",
  "What businesses are most heavily taxed?",
  "Can I claim tax exemption for the rent paid to my parents if they own the property and I am paying back the loan?",
  "Can I pay income tax on a fixed deposit only when it matures instead of spending every year?",
  "What are the various deductions in income tax?",
  "Why is income tax deducted from my salary every month, and when should I need to submit the proof?",
  "What to do if my employer hasn't paid my TDS to the government?",
  "I recently moved back to India from the US; what is my ITR filing status?",
  "What is the check code in a GST number? On what basis is it assigned?",
  "What are the ways to contact the IRS this tax season?",
  "Is the Income from gambling in India taxable?",
  "Should I disclose profits as capital gains?",
  "How do I reduce the income tax on my salary?",
  "Do I have to pay GST to the government if I purchase a product from Amazon using my company’s GST number?",
  "Does estate planning reduce taxes?",
  "Is everyone eligible to have a second source of income?",
  "What are the benefits of filing taxes early?",
  "Do I have to pay short-term capital gains tax if I am in the 10% ordinary income tax bracket?",
  "How many days does it take for an income tax refund?",
  "How should I file my ITR if for new ITR-4 GST is mandatory and I have not registered under GST?",
  "Do I have to pay taxes in India if I work remotely from India for a foreign company?",
  "What type of Allowances are Taxable?",
  "How are long-term capital losses on shares accounted?",
  "Can I take two GST numbers with the same address but different PAN numbers?",
  "What is the difference between a property tax and a municipal tax?",
  "Why are taxes important to our economy?",
  "I filed my income tax returns in Aug-2021 and have not received returns yet. Why is it delayed, and when can I expect to get the returns in my account?",
  "How does the income tax department verify the information entered in my ITR?",
  "I missed factoring in a capital loss in a particular year. Can I incorporate that in the next assessment year while filing returns?",
  "Is it taxable under the old tax regime if I receive money from my grandfather or parents?",
  "What is equalization TDS control?",
  "How do I file income tax returns when investing internationally?",
  "What is the difference between an income tax return and an income certificate?",
  "How long does it take to process a tax return?",
  "How do you pay income tax on US dollars after exchanging it from Bitcoin?",
  "How do I show expenses in filing an ITR from a business?",
  "Why is income tax charged on start-up equity when it doesn't have any real value yet?",
  "What to do, If I successfully verified on the e-filing portal, but it is not updated on the dashboard even after two months?",
  "How can capital gains tax in Canada lower your effective tax rate?",
  "How do I catch up on my US tax penalty?",
  "How should I file an ITR, If I have two Form 16A with Q1 and Q2.?",
  "What is the property gain tax section 54G?",
  "I am freelancer, do I have to pay income tax in India?",
  "How does an advanced ruling affect GST return filing?",
  "How do businesses get relief on TCS and TDS rules?",
  "I Have a business and work as an employee in another company simultaneously; how will the tax be calculated?",
  "How much tax should I pay for INR 12 LPA income?",
  "How do I file an income tax for the first time?",
  "My Aadhaar and PAN are linked on the Income-tax department website. But in the database, they are not linked. How can I resolve this problem?",
  "Does an NRI with an NRO account need to file for income taxes in India?",
  "What are direct and indirect taxes in India?",
  "Who is covered under virtual digital asset TDS?",
  "How is the 'One Nation One Tax' principle related to GST?",
  "Is there anything which is not taxed in India?",
  "Do you pay tax when you transfer shares?",
  "Do recurring deposits come under section 80C of tax deduction?",
  "What is a Form 1040 Schedule 1?",
  "Do seafarers need to file income tax return when they have completed 182 days of NRI status?",
  "How do I calculate my tax on crypto in India?",
  "How do you claim a donation tax refund?",
  "Do I have VAT registration in Dubai?",
  "Is CFD income taxable?",
  "If I import a luxury car from Dubai, how many taxes do I have to pay in India?",
  "How much time does it take when revising the ITR after getting a refund of the same ITR?",
  "What is section 10(34a) of the Income Tax Act?",
  "Are NFT just a new way to hide money and avoid taxes?",
  "Do background checks show tax returns?",
  "The GST Council announced an 18% Tax on Cheques. Does it mean on the amount payable?",
  "In India, what is the definition of disabled for various government concessions such as exemption in income tax, etc., which are given to disabled people and do they have to take a certificate from any department? If yes, from which department?",
  "What is the TDS limit for FD interest in 2022-23?",
  "Is it advisable to buy an electric bike with a loan for additional tax exemption?",
  "Does a composition dealer need to pay GST on the sale of a used car (capital goods)?",
  "How do you define tax status for Residents and Ordinarily resident (ROR)?",
  "Is there a TDS charge on NFTs?",
  "What is the significance of the numbers written in the PAN card in India?",
  "Does a salaried employee in a BPO also need to file an ITR?",
  "Do NGOs pay taxes?",
  "What are the tax benefits of buying a second home?",
  "What are the causes of double taxation?",
  "Can we cancel an e-invoice after 24 hours?",
  "Can we claim deduction under Section 80C if we invest into equity shares?",
  "Can one claim income u/s 44AE and 44ADA together?",
  "Will earning from the stock market also affect the general income and tax slab?",
  "Which senior citizens are no longer required to file an ITR?",
  "Who do I approach for discrepancy in Form 16 (mismatch in part A and part B) issued by the employer?",
  "How do I get an input tax credit claim for a Facebook ad? I have my own GST number, and there is an option to enter the GST number in the payment section of the Facebook ad?",
  "If we use all the tax exemption given by the Indian government, up to what salary can we save?",
  "Being a CSIR central government employee, can I claim deductions under section 80D for the medical expenses of my father who was a senior citizen?",
  "Can I pass my huge family medical expenditure in FY 2020-21 to further periods to claim 20D in my ITR?",
  "What are the tax laws for charities in California?",
  "What if I send money to my parents and later take it back after years? Is it taxable?",
  "Can a HUF having income only in the form of interest income choose to opt in and opt out of new income tax regime every year?",
  "What is the tax impact on NFTS?",
  "What is the financial year, previous year, and assessment year?",
  "What is ESOP in a tax return?",
  "What are the conditions for Section 194 P Exemption?",
  "How do you e-Verify ITR through Aadhaar?",
  "ITR can also be filled by paying a fine of only 1000 rupees. What are the rules of this?",
  "What is the e-invoice generation under the GST?",
  "What is the e-verification of ITR?",
  "Do churches have to pay taxes in Canada?",
  "If My employer buys me a car, is it taxable?",
  "When a salaried person invests 1.5 lakhs under 80c, can he claim any amount under 80 CCD(2)?",
  "Can I claim income tax deduction if I invest in my sister's Sukanya Samriddhi account? I am a 25-year-old corporate employee. My parents opened the SSY account for her a few years back.",
  "How do I report Form 1099-A on my tax return (USA)?",
  "How are taxes handled for actors who win awards and prizes?",
  "What is the maximum amount of money I can withdraw from my 401k per year without paying taxes on it?",
  "What is the reason for not extending the July 31 deadline by the IT department to file ITRs this year?",
  "What can be claimed as a tax deduction as a YouTuber?",
  "Do US citizens living abroad get double taxed?",
  "How do you check a rejected GST application?",
  "How much money do I need to put in PPF (in a year) to avail tax benefits?",
  "How much will it cost to file an ITR in India through an online or offline CA?",
  "Why is 'Sarais' under religious or charitable trusts exempted from GST?",
  "Is the amount received by the government as a medical reimbursement taxable or exempted from income tax?",
  "How much does Mukesh Ambani pay tax in FY 2021-22?",
  "What is the easiest way to do your taxes in 2022?",
  "What is the income tax slab for senior citizens above 80 years old?",
  "How is capital gain tax calculation work?",
  "Do you pay taxes on life insurance in India?",
  "What are some of your income tax savings tips, excluding 80C?",
  "How do I know my tax amount and due date?",
  "What if I issued a GST invoice to a customer and after a few days he returns the product? Should I still have to pay GST on that invoice or can it be assumed cancelled?",
  "How can credit on tax paid outside India now be claimed after the ITR filing due date?",
  "How is the income of a senior citizen taxed?",
  "Are proceeds from a class action lawsuit taxable as income?",
  "How to open RBI taxable bonds?",
  "What is the standard deduction in the new tax regime?",
  "Why is my refund taking longer than 21 days in 2022?",
  "Can IT employees claim depreciation for the Laptop?",
  "Do I need a GST number for registering with food aggregators?",
  "How can I claim Tuition fee tax deductions on my children's education?",
  "Mother and son are co-owners and co-borrowers of a flat and home loan. But EMI is being paid by the son only. In this case, can both mother and son claim separate interest deduction u/s 24 and principal deduction u/s 80C?",
  "Which category in section 80C does ELSS fall in, subscription to notified mutual fund or subscription to an approved mutual fund (infrastructure)?",
  "Do we need a separate PAN number if we are freelancing?",
  "Which GST category does a freelancer working in Upwork need to register for if he is registering in his personal name - taxpayer (GST category)?",
  "What is the effect of income tax on winning from Dream11?",
  "127. Do we need to form a proprietorship firm when we apply for COP?"
];

const crawlFaqFallback =
  "Taxblock can help review this question based on your facts, documents, and the latest applicable tax rules. Contact the team for guidance before filing or taking action.";

const faqItemsByQuestion = new Map<string, FaqItem>();

for (const item of faqItemsBase) {
  faqItemsByQuestion.set(item.question, { ...item });
}

for (const item of homeFaqs) {
  faqItemsByQuestion.set(item.question, { ...item });
}

const faqCorpusQuestions = Array.from(new Set([...crawlFaqQuestions, ...homeFaqs.map((item) => item.question)]));

export const faqItems: FaqItem[] = faqCorpusQuestions.map((question) => {
  const existing = faqItemsByQuestion.get(question);

  return (
    existing ?? {
      category: "General",
      question,
      answer: crawlFaqFallback
    }
  );
});

export const aboutCards = [
  {
    title: "Traditional + Automation",
    body: "Our compliance process combines the traditional approach with automation that meets the need of every client."
  },
  {
    title: "Year-Round Support",
    body: "We strive to provide end-to-end support throughout the year, making tax filing simple, convenient, and painless."
  },
  {
    title: "Diverse Clientele",
    body: "From entry-level executives to CEOs, we serve a diverse range of clients while building long-term relationships."
  }
];

type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { columns: string[]; rows: string[][] };
};

type LegalPageContent = {
  path: string;
  title: string;
  subtitle: string;
  effectiveDate: string;
  lastUpdated: string;
  owner: string;
  contact: string;
  sections: LegalSection[];
};

export const legalPages: Record<"privacy" | "terms" | "refund", LegalPageContent> = {
  privacy: {
    path: "/privacy",
    title: "Privacy Policy",
    subtitle: "Taxblock Professional Services Private Limited",
    effectiveDate: "2026-07-08",
    lastUpdated: "2026-07-08",
    owner: "Taxblock Professional Services Private Limited",
    contact: "incometax@taxblock.in",
    sections: [
      {
        heading: "Scope and Consent",
        paragraphs: [
          "The terms We / Us / Our / Company individually and collectively refer to Taxblock Professional Services Private Limited and the terms You / Your / Yourself refer to the users.",
          "This Privacy Policy explains how we collect, use, share, retain, and protect information when you visit our website, submit a lead form, use our services, communicate with us, or interact with our ads and digital properties.",
          "By using the website, submitting information, creating an account, uploading documents, making a payment, or asking us to contact you, you consent to processing of your information for the purposes described in this policy. You may withdraw consent as described below, subject to legal, tax, accounting, and service-record retention requirements."
        ]
      },
      {
        heading: "Information We Collect",
        paragraphs: [
          "Depending on the service requested, we may collect identification, contact, billing, tax, income, financial, employment, business, GST, accounting, foreign asset, notice, and document information. Examples include name, email, phone number, PAN, Aadhaar-related details where lawfully required, address, bank details, payment references, portal records, Form 16, AIS, Form 26AS, invoices, ledgers, GST returns, capital gain statements, foreign tax documents, and communications with our team.",
          "We may also collect technical and usage information such as device type, browser, IP address, pages visited, referral source, campaign source, UTM parameters, form-start and form-submit events, call or WhatsApp click events, and service interest.",
          "First-touch website forms are intended only for basic contact and service-interest details. Please do not include PAN, income figures, passwords, OTPs, or tax documents in initial enquiry forms."
        ]
      },
      {
        heading: "How We Use Information",
        paragraphs: [
          "We use information to respond to enquiries, route leads to the right service team, provide tax and accounting services, prepare service quotations, complete onboarding, process payments, maintain service records, send service updates, improve website performance, measure advertising effectiveness, prevent misuse, comply with law, and resolve disputes or grievances.",
          "We do not use tax documents or sensitive financial records to create public marketing claims. Advertising and analytics events should avoid placing PAN, Aadhaar, bank details, tax documents, or other sensitive personal information in URLs, event names, or ad-platform parameters."
        ]
      },
      {
        heading: "Cookies, Pixels, Tags and Analytics",
        paragraphs: [
          "We may use cookies, pixels, tags, scripts, analytics tools, and advertising measurement tools to understand website use, remember preferences, measure campaigns, and improve lead follow-up. These tools may receive technical identifiers, device information, page URLs, referral data, campaign parameters, and event names.",
          "Where required, non-essential cookies, pixels, or tags should be used with consent. You can manage cookies through your browser settings. Disabling some cookies may affect website functionality or measurement accuracy.",
          "Analytics and advertising measurement are used to understand enquiry sources, paid campaign performance, and whether leads are routed to the correct Taxblock support team."
        ]
      },
      {
        heading: "Links to Other Sites",
        paragraphs: [
          "Our policy discloses the privacy practices for our own website only. Links to other websites are beyond our control."
        ]
      },
      {
        heading: "Lead Routing, Processors and Service Providers",
        paragraphs: [
          "We may share information with employees, consultants, tax professionals, accounting professionals, technology providers, payment gateways, hosting providers, analytics providers, CRM or lead-management tools, communication tools, customer-support tools, document-management tools, auditors, legal advisors, and other processors who help us provide or improve services.",
          "Lead details may be routed internally or through CRM, email, phone, WhatsApp, or similar communication tools so the appropriate Taxblock team can respond. Service providers are expected to process information only for authorized business purposes and with reasonable confidentiality and security controls."
        ]
      },
      {
        heading: "Legal Disclosure and Limited Sharing",
        paragraphs: [
          "We do not sell sensitive tax or financial documents. We may disclose information in the following limited circumstances:"
        ],
        bullets: [
          "When required by law, court order, governmental authority, tax authority, law-enforcement process, or applicable regulatory requirement.",
          "When needed to provide a service requested by you, including filing support, document review, payment processing, notice response, GST or accounting support, and communication with authorized professionals.",
          "When needed to detect, prevent, investigate, or respond to fraud, security incidents, technical issues, misuse, legal claims, or threats to rights and safety.",
          "With your consent or at your direction."
        ]
      },
      {
        heading: "Information Security",
        paragraphs: [
          "We use reasonable administrative, technical, and organizational safeguards designed to reduce unauthorized access, alteration, disclosure, or destruction of information. These may include access controls, need-based internal access, secure document workflows, account controls, and review of data handling practices.",
          "No website, network, messaging tool, payment system, or storage system can be guaranteed to be completely secure. You should avoid sending passwords, full portal credentials, or unnecessary sensitive data through unsecured channels."
        ]
      },
      {
        heading: "Retention",
        paragraphs: [
          "We retain information for as long as necessary to provide services, maintain service records, meet tax, accounting, audit, legal, regulatory, and dispute-resolution requirements, improve operations, and enforce agreements. Retention periods may vary based on service type, document type, legal limitation periods, and statutory record-keeping obligations.",
          "When information is no longer required, we may delete, anonymize, archive, or restrict access to it in accordance with our operational and legal requirements."
        ]
      },
      {
        heading: "Your Choices and Withdrawal",
        paragraphs: [
          "You may request access, correction, update, deletion, withdrawal of consent, or restriction of processing by contacting us. We will evaluate requests based on identity verification, service status, legal obligations, pending payments, statutory record-keeping, tax and audit requirements, and legitimate business needs.",
          "If you withdraw consent before a service is completed, we may be unable to continue that service. Withdrawal does not affect processing already completed or records we are required or permitted to retain."
        ]
      },
      {
        heading: "Grievance Redressal",
        paragraphs: [
          "For privacy requests, withdrawal requests, complaints, abuse reports, security concerns, or breach notices, contact the Grievance Officer: Vinit Ugale at vinit.ugale@taxblock.in.",
          "Taxblock Professional Services Private Limited, 3rd Floor Bloom Square, Gat No. 519/1, Thorave Wasti, Alandi-Markal Road, Charholi Khurd, Pune - 412105. Email: support@taxblock.in. Phone: +91-9890080008.",
          "Please include your name, contact details, the service involved, the nature of your request, and any relevant reference number so we can route and review the request."
        ]
      }
    ]
  },
  terms: {
    path: "/terms",
    title: "Terms and Conditions",
    subtitle: "Taxblock Professional Services Private Limited",
    effectiveDate: "2026-07-08",
    lastUpdated: "2026-07-08",
    owner: "Taxblock Professional Services Private Limited",
    contact: "incometax@taxblock.in",
    sections: [
      {
        heading: "Introduction",
        paragraphs: [
          "The online platform www.taxblock.in is owned and operated by Taxblock Professional Services Private Limited, a private limited company incorporated under the Companies Act, 2013 with its registered office at 3rd Floor Bloom Square, Gat No. 519/1, Thorave Wasti, Alandi-Markal Road, Charholi Khurd, Pune - 412105.",
          "By accepting these terms of use in any manner or accessing this website, you agree to abide by the terms of use and the Privacy Policy accessible at www.taxblock.in."
        ]
      },
      {
        heading: "Acceptance to the Terms of Use",
        paragraphs: [
          "By accepting these terms of use in any manner or accessing this website, you consent, agree and undertake to abide, be bound by and adhere to the terms of use and the Privacy Policy accessible at www.taxblock.in.",
          "If you submit a lead form, call request, WhatsApp click, or other enquiry through the website, you authorize Taxblock to route that enquiry to the relevant support, tax, accounting, GST, audit, or notice-handling team."
        ]
      },
      {
        heading: "Eligibility",
        paragraphs: [
          "Use of the platform and services is available only to adults who are 18 years of age and above and persons who can enter into a legally binding contract."
        ]
      },
      {
        heading: "Copyright & No Retransmission",
        paragraphs: [
          "The Taxblock name and logo are trademarks owned by Taxblock. Website content, software, text, images, and graphics are proprietary material and may not be copied or distributed without permission."
        ]
      },
      {
        heading: "Security Rules",
        paragraphs: [
          "Visitors are prohibited from violating or attempting to violate the security of the website, including:"
        ],
        bullets: [
          "Accessing data not intended for such user or logging into unauthorized accounts",
          "Attempting to probe, scan or test the vulnerability of a system or network",
          "Attempting to interfere with service to any user, host or network",
          "Sending unsolicited electronic mail, including promotions and advertising"
        ]
      },
      {
        heading: "Correctness of Income Tax Return",
        paragraphs: [
          "Taxblock takes care in ensuring the correctness of your Income Tax Return based on data provided by you, but you are required to review your return for correctness.",
          "Taxblock does not guarantee a refund, tax outcome, deduction, department acceptance, or notice-free result. Any filing, response, or advisory output depends on the facts, records, law, and positions confirmed by the user."
        ]
      },
      {
        heading: "Indemnity",
        paragraphs: [
          "The user agrees to indemnify the company, officers, directors, employees, and agents from claims arising from use of www.taxblock.in or breach of these terms.",
        ]
      },
      {
        heading: "Force Majeure",
        paragraphs: [
          "Neither party shall be liable to the other for failure to perform an obligation due to events beyond the control of such party including acts of God, terrorism, war, political unrest, earthquakes, floods, or other natural or manmade eventualities outside our control."
        ]
      },
      {
        heading: "Jurisdiction",
        paragraphs: [
          "The terms are governed by Indian law with exclusive jurisdiction and venue in Pune, India."
        ]
      },
      {
        heading: "Refund and Cancellation Policy",
        paragraphs: [
          "Please refer to our dedicated Refund & Cancellation Policy page for full details."
        ]
      },
      {
        heading: "WhatsApp Communication Terms",
        paragraphs: [
          "By initiating communication with the Company on WhatsApp, the user consents to receive messages, documents, and data through this medium. WhatsApp communication is supplementary and does not replace formal communication channels unless agreed in writing.",
          "While WhatsApp provides end-to-end encryption, the Company does not guarantee complete security of data transmitted through WhatsApp. Users are advised not to share sensitive personal data, passwords, OTPs, PAN details, or confidential business information through WhatsApp unless absolutely necessary."
        ]
      },
      {
        heading: "Contact Us",
        paragraphs: [
          "If you have any questions concerning the Service, Cancellations or the Agreements, please write to support@taxblock.in.",
          "Questions about privacy rights, data handling, analytics or advertising measurement, lead routing, or trust and legal terms may also be routed through support@taxblock.in or +91-9890080008."
        ]
      }
    ]
  },
  refund: {
    path: "/refund-policy",
    title: "Refund & Cancellation Policy",
    subtitle: "Taxblock Professional Services Private Limited",
    effectiveDate: "2026-07-08",
    lastUpdated: "2026-07-08",
    owner: "Taxblock Professional Services Private Limited",
    contact: "incometax@taxblock.in",
    sections: [
      {
        heading: "1. Self E-Filing with Expert Assistant Plans",
        paragraphs: [
          "Taxblock aims to provide clear service scope and responsive support. If you are dissatisfied with a service, refund eligibility will be reviewed under this policy and the specific plan terms shown before purchase.",
          "In case of dissatisfaction with our services, clients can cancel their service or product subscription and request a refund from us. Our policy for the cancellation and refund will be as follows:",
          "You can cancel your payment or request a refund of the expert-assisted service before the expert starts providing assistance. No refund will be made after the expert starts providing assistance.",
          "No refund policy creates a guaranteed tax outcome, refund outcome, filing completion time, or department response timeline."
        ]
      },
      {
        heading: "2. Assisted Plans",
        paragraphs: [
          "You can cancel your payment or request a refund before the assigned expert has commenced working on your case. No refund will be issued after the expert commences the work."
        ]
      },
      {
        heading: "3. Refund Processing",
        paragraphs: [
          "The refunds will be processed by the receiver payment gateway as allowed by the service provider.",
          "In case of direct payment to the Taxblock account, the refund will be processed on the bank details provided by the service receiver or client.",
          "Refund processing will take at least 4 to 7 working days.",
          "If online payments are launched for additional paid services, the plan scope shown before payment, the point at which expert work starts, and any non-refundable third-party charges will govern cancellation and refund eligibility."
        ]
      },
      {
        heading: "Summary",
        paragraphs: [],
        table: {
          columns: ["Plan Type", "Refund Eligible", "Not Eligible"],
          rows: [
            ["Self E-Filing + Expert", "Before expert starts assistance", "After expert starts assistance"],
            ["Assisted Plans", "Before expert commences work", "After expert commences work"]
          ]
        }
      },
      {
        heading: "How to Request a Refund",
        paragraphs: [
          "To request a cancellation or refund, please contact us through any of the following channels:",
          "For data-handling questions linked to a paid service, marketing measurement, or lead routing, you may also use these same support channels so the request can be routed to the appropriate Taxblock team."
        ],
        bullets: [
          "Email: support@taxblock.in",
          "Phone: +91-9890080008",
          "Or use the \"Contact Us\" section on our website."
        ]
      }
    ]
  }
};

export type LegalKey = keyof typeof legalPages;
