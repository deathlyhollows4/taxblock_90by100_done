"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { installContactClickTracking } from "@/lib/conversions";
import { paidServiceLandingSlugs } from "@/lib/content";
import { useMobileOverlay } from "./MobileOverlayCoordinator";

const serviceIntents = [
  ["Assisted ITR", "/contact?service=assisted-itr-filing"],
  ["GST filing", "/contact?service=gst-return-filing"],
  ["Bookkeeping", "/contact?service=bookkeeping-accounting"],
  ["Notice help", "/contact?service=notice-revision"]
];

export function ChatBubble() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const { setChatOpen } = useMobileOverlay();
  const pathname = usePathname();
  const isServicePage = pathname?.startsWith("/services/");
  const isContactPath = pathname === "/contact" || pathname === "/contact-us";
  const isPlanSelectorPath = pathname === "/services/assisted-itr-filing" || pathname === "/services/self-itr-filing";
  const useMobileEdgeTab = false;
  const isPaidServiceDetailPath = useMobileEdgeTab && paidServiceLandingSlugs.includes(pathname.replace("/services/", "") as (typeof paidServiceLandingSlugs)[number]);
  const open = openPath === pathname && !isPlanSelectorPath;
  const mobileBottomOffsetClass = isServicePage ? "bottom-24" : "bottom-5";

  useEffect(() => installContactClickTracking("global"), []);
  useEffect(() => {
    setChatOpen(open);
  }, [open, setChatOpen]);

  const panelClassName = [
    "animate-panel-in fixed flex max-h-[min(24rem,calc(100dvh-6rem))] flex-col overflow-hidden rounded-2xl border border-line bg-ink shadow-glow",
    isPaidServiceDetailPath ? "z-80" : "z-30",
    mobileBottomOffsetClass,
    "left-3 right-3",
    "sm:bottom-24 sm:left-auto sm:right-5 sm:max-h-[min(28rem,calc(100dvh-6rem))] sm:w-[min(360px,calc(100vw-2rem))]"
  ].join(" ");

  const desktopToggleClassName =
    `focus-ring fixed ${mobileBottomOffsetClass} right-4 z-30 grid h-12 w-12 place-items-center rounded-full bg-brand text-lg text-white shadow-glow transition hover:scale-105 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14 sm:text-xl`;

  const desktopOnlyToggleClassName =
    `focus-ring fixed ${mobileBottomOffsetClass} right-5 z-30 hidden h-14 w-14 place-items-center rounded-full bg-brand text-xl text-white shadow-glow transition hover:scale-105 sm:grid`;

  const toggleClassName = isPlanSelectorPath
    ? "hidden"
    : isContactPath
      ? desktopOnlyToggleClassName
      : useMobileEdgeTab
      ? [
          "focus-ring fixed right-0 top-[calc(50dvh+1rem)] z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-l-2xl border border-r-0 border-line bg-brand text-white shadow-glow transition hover:bg-brand/90",
          open ? "hidden sm:grid" : "",
          "sm:bottom-5 sm:right-5 sm:top-auto sm:h-14 sm:w-14 sm:translate-y-0 sm:rounded-full sm:border-0 sm:text-xl sm:hover:scale-105"
        ].join(" ")
      : desktopToggleClassName;

  return (
    <>
      {open ? (
        <section className={panelClassName}>
          <div className="shrink-0 bg-brand px-5 py-4 text-white">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-semibold">Taxblock Support</h2>
                <p className="text-sm text-white/80">Typically replies within a few minutes</p>
              </div>
              <button aria-label="Close chat" className="rounded-full p-1 text-white/80 hover:text-white" onClick={() => setOpenPath(null)} type="button">
                ×
              </button>
            </div>
          </div>
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 text-sm sm:p-5">
            <div className="max-w-[82%] rounded-2xl rounded-tl-sm bg-panel p-3 text-secondary">
              Hi, welcome to Taxblock. How can we help you today?
            </div>
            <div className="rounded-2xl bg-panel p-3 text-secondary">
              <p className="font-medium text-primary">Choose a service area</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {serviceIntents.map(([label, href]) => (
                  <a
                    className="rounded-full border border-line px-3 py-2 text-center text-xs font-semibold transition hover:border-blue/50 hover:text-cyan"
                    href={href}
                    key={href}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <a
                className="rounded-full border border-line bg-panel px-3 py-2 text-center font-semibold text-secondary transition hover:border-blue/50 hover:text-cyan"
                data-conversion-location="chat_bubble"
                href="tel:+919890080008"
              >
                Call
              </a>
              <a
                className="rounded-full border border-line bg-panel px-3 py-2 text-center font-semibold text-secondary transition hover:border-blue/50 hover:text-cyan"
                data-conversion-location="chat_bubble"
                href="https://wa.me/919890080008"
                rel="noreferrer"
                target="_blank"
              >
                WhatsApp
              </a>
            </div>
            <p className="text-xs leading-5 text-muted">
              Please do not share PAN, OTPs, income figures, passwords, or tax documents in first-touch contact.
            </p>
          </div>
        </section>
      ) : null}
      <button
        aria-label={open ? "Close chat" : "Open chat"}
        className={toggleClassName}
        onClick={() => setOpenPath(open ? null : pathname)}
        type="button"
      >
        <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
          <path
            d="M5.5 18.5 4 22l4.1-1.2A9 9 0 1 0 3 12.7a8.9 8.9 0 0 0 2.5 5.8Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
          <path
            d="M8.5 11.2h7M8.5 14.4h4.8"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.8"
          />
        </svg>
      </button>
    </>
  );
}
