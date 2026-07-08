export function HeroScene() {
  const filingSteps = ["Form 16", "AIS / TIS", "Capital gains", "Review"];
  const complianceRows = [
    ["GST", "Reconcile invoices", "In review"],
    ["Books", "Bank and ledger match", "Ready"],
    ["Audit", "Form 3CD inputs", "Scoped"]
  ];

  return (
    <div
      aria-hidden
      className="pointer-events-none relative min-h-[26rem] overflow-hidden rounded-[2rem] border border-line bg-panel/30 shadow-card backdrop-blur-xl"
    >
      <span className="hero-orb hero-orb-a" />
      <span className="hero-orb hero-orb-b" />
      <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(0,195,227,0.06),transparent_56%)]" />
      <div className="relative z-10 min-h-[26rem] p-5">
        <div className="relative grid min-h-[23.5rem] grid-cols-[1.08fr_0.92fr] gap-5">
          <div className="rounded-3xl border border-line bg-ink/70 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wide text-cyan">Assisted ITR workspace</span>
                <span className="mt-2 block text-lg font-semibold text-primary">Document review before filing</span>
              </div>
              <span className="rounded-full border border-cyan/30 bg-blue/10 px-3 py-1 text-xs font-medium text-cyan">
                Scope matched
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {filingSteps.map((step, index) => (
                <span
                  className={`rounded-2xl border p-3 text-xs font-medium ${
                    index === filingSteps.length - 1
                      ? "border-blue/35 bg-blue/10 text-cyan"
                      : "border-line bg-ink/80 text-secondary"
                  }`}
                  key={step}
                >
                  <span className="mb-3 block h-1.5 w-8 rounded-full bg-cyan/40" />
                  {step}
                </span>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-line bg-ink/80 p-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-primary">Review summary</span>
                <span className="text-xs text-cyan">Client confirmation step</span>
              </div>
              <div className="mt-4 grid gap-2">
                <span className="h-2.5 w-11/12 rounded-full bg-white/10" />
                <span className="h-2.5 w-4/5 rounded-full bg-white/10" />
                <span className="h-2.5 w-3/5 rounded-full bg-cyan/20" />
              </div>
            </div>
          </div>
          <div className="float-card rounded-3xl border border-blue/25 bg-ink/80 p-5 shadow-glow">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wide text-cyan">Business compliance</span>
                <span className="mt-2 block text-lg font-semibold text-primary">Books, GST and audit queue</span>
              </div>
              <span className="rounded-full bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan">3 active</span>
            </div>
            <div className="mt-6 space-y-3">
              {complianceRows.map(([label, detail, status]) => (
                <div className="rounded-2xl border border-line bg-ink/80 p-3" key={label}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-primary">{label}</span>
                    <span className="rounded-full bg-blue/10 px-2.5 py-1 text-[0.68rem] font-medium text-cyan">
                      {status}
                    </span>
                  </div>
                  <span className="mt-2 block text-xs text-tertiary">{detail}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              <span className="rounded-xl border border-line bg-ink/80 px-3 py-2 text-center text-xs text-secondary">GST</span>
              <span className="rounded-xl border border-blue/25 bg-blue/10 px-3 py-2 text-center text-xs text-cyan">Audit</span>
              <span className="rounded-xl border border-line bg-ink/80 px-3 py-2 text-center text-xs text-secondary">Notice</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
