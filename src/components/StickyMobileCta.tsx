"use client";

import Link from "next/link";
import { trackContactClick } from "@/lib/conversions";
import { useMobileOverlay } from "./MobileOverlayCoordinator";

type StickyMobileCtaProps = {
  service: string;
  callHref: string;
  whatsappHref: string;
};

export function StickyMobileCta({ service, callHref, whatsappHref }: StickyMobileCtaProps) {
  const { chatOpen, consentChoice, leadFormFocused } = useMobileOverlay();

  if (chatOpen || leadFormFocused || consentChoice === "unset") {
    return null;
  }

  return (
    <nav
      aria-label={`${service} quick contact`}
      className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-[70] grid grid-cols-2 gap-2 rounded-full border border-line bg-ink/95 p-2 shadow-card backdrop-blur-xl md:hidden"
    >
      <Link
        className="rounded-full border border-line px-4 py-3 text-center text-sm font-semibold text-secondary"
        href={callHref}
        onClick={() => trackContactClick(callHref, "sticky_mobile")}
      >
        Call
      </Link>
      <Link
        className="rounded-full bg-brand px-4 py-3 text-center text-sm font-semibold text-white"
        href={whatsappHref}
        onClick={() => trackContactClick(whatsappHref, "sticky_mobile")}
      >
        WhatsApp
      </Link>
    </nav>
  );
}
