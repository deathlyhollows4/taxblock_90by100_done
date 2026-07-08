import type { ReactNode } from "react";

export function Section({
  children,
  tinted = false,
  className = ""
}: {
  children: ReactNode;
  tinted?: boolean;
  className?: string;
}) {
  return (
    <section className={`relative ${tinted ? "bg-panel" : ""} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="reveal reveal-delay-1 mb-4 inline-flex rounded-full border border-line bg-panel px-4 py-2 text-sm font-medium text-cyan">
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "center",
  gradient = true
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  gradient?: boolean;
}) {
  const words = title.trim().split(/\s+/);
  const accentWord = words.pop();
  const leadingTitle = words.join(" ");

  return (
    <div className={`reveal ${align === "center" ? "mx-auto mb-10 max-w-3xl text-center" : "mb-10 max-w-3xl"}`}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="text-3xl font-bold leading-tight text-primary sm:text-4xl">
        {gradient && accentWord ? (
          <>
            {leadingTitle ? `${leadingTitle} ` : null}
            <span className="brand-text text-gradient-shimmer">{accentWord}</span>
          </>
        ) : (
          title
        )}
      </h2>
      {body ? <p className="mt-4 text-base leading-7 text-tertiary sm:text-lg">{body}</p> : null}
    </div>
  );
}
