import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const usefulLinks = [
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
  ["Careers", "/careers"],
  ["Blogs", "/blogs"],
  ["FAQ", "/faq"],
  ["Tax tools preview", "/tools"],
  ["Privacy Policy", "/privacy"],
  ["Terms & Conditions", "/terms"],
  ["Refund Policy", "/refund-policy"]
];

const services = [
  ["Assisted ITR Filing", "/services/assisted-itr-filing"],
  ["Self ITR Filing", "/services/self-itr-filing"],
  ["GST Return Filing", "/services/gst-return-filing"],
  ["Bookkeeping & Accounting", "/services/bookkeeping-accounting"],
  ["Tax Audit & Business Audit", "/services/tax-audit-business-audit"],
  ["Notice & Return Revision", "/services/notice-revision"],
  ["NRI, Foreign Asset & US Tax", "/services/nri-foreign-asset-us-tax"]
];

const emails = ["incometax@taxblock.in", "business.services@taxblock.in"];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/Taxblockofficial",
    icon: (
      <path
        d="M14 8.5h-2V7.2c0-.6.4-.8.8-.8H14V4.2A13 13 0 0 0 12.2 4C10.4 4 9 5.1 9 7v1.5H7v2.4h2V16h3v-5.1h1.7L14 8.5Z"
        fill="currentColor"
      />
    )
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/taxblock_india/",
    icon: (
      <>
        <rect height="10" rx="3" stroke="currentColor" strokeWidth="1.7" width="10" x="5" y="5" />
        <circle cx="10" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="13.4" cy="6.6" fill="currentColor" r="0.8" />
      </>
    )
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/taxblock",
    icon: (
      <>
        <path d="M6 8.4h2.5V16H6V8.4Zm.1-2.3a1.4 1.4 0 1 1 2.8 0 1.4 1.4 0 0 1-2.8 0Z" fill="currentColor" />
        <path d="M10 8.4h2.4v1c.4-.6 1.1-1.2 2.3-1.2 2 0 3.3 1.3 3.3 4V16h-2.5v-3.4c0-1-.4-1.7-1.4-1.7-.8 0-1.2.5-1.4 1V16H10V8.4Z" fill="currentColor" />
      </>
    )
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/TaxblockIndia",
    icon: <path d="m5 5 5.6 7.1L5.4 18H7l4.3-4.8L15 18h4l-5.9-7.5L18 5h-1.6l-4 4.5L9 5H5Zm2.3 1.2h1.1l8.3 10.6h-1.1L7.3 6.2Z" fill="currentColor" />
  }
];

function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      aria-label={label}
      className="grid h-5 w-5 place-items-center text-muted transition hover:text-secondary"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 20 20">
        {children}
      </svg>
    </a>
  );
}

function FooterLinks({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-medium text-secondary">{title}</h3>
      <ul className="grid gap-2.5 text-sm text-muted sm:grid-cols-2 lg:grid-cols-1">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link className="transition hover:text-secondary" href={href}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.15fr_1.4fr_1fr] lg:px-8">
        <div>
          <Link className="focus-ring inline-flex rounded-full" href="/" aria-label="Taxblock home">
            <Image
              src="/taxblock-logo.png"
              alt="Taxblock"
              width={160}
              height={34}
              className="h-9 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-tertiary">
            Taxblock helps individuals and businesses with income tax filing, compliance support, and practical tax guidance.
          </p>
          <div className="mt-4 space-y-1.5 text-sm text-muted">
            {emails.map((email) => (
              <p key={email}>
                <a className="transition hover:text-secondary" href={`mailto:${email}`}>
                  {email}
                </a>
              </p>
            ))}
            <p>
              <a className="transition hover:text-secondary" href="tel:+919890080008">
                +91-9890080008
              </a>
            </p>
          </div>
          <div className="mt-5 flex items-center gap-4">
            {socialLinks.map((item) => (
              <SocialLink href={item.href} key={item.label} label={item.label}>
                {item.icon}
              </SocialLink>
            ))}
          </div>
        </div>
        <div>
          <FooterLinks title="Useful Links" links={usefulLinks} />
          <div className="mt-6">
            <FooterLinks title="Services" links={services} />
          </div>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-medium text-secondary">Office</h3>
          <div className="space-y-4 text-sm leading-6 text-muted">
            <p>
              3rd Floor Bloom Square
              <br />
              Gat No. 519/1, Thorave Wasti,
              <br />
              Alandi-Markal Road, Charholi Khurd,
              <br />
              Pune - 412105.
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-line px-4 py-4 text-center text-xs text-muted">
        © 2026 Taxblock Professional Services Private Limited. All rights reserved.
      </div>
    </footer>
  );
}
