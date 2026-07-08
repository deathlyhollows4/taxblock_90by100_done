"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { type ConsentChoice, useMobileOverlay } from "./MobileOverlayCoordinator";

const consentKey = "taxblock_marketing_consent";
const consentChangeEvent = "taxblock:marketing-consent-change";
const fallbackMetaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();

function getConsentChoice(): ConsentChoice {
  if (typeof window === "undefined") {
    return "unset" as const;
  }

  const stored = window.localStorage.getItem(consentKey);
  return stored === "accepted" || stored === "declined" ? stored : ("unset" as const);
}

function subscribeToConsent(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  window.addEventListener("storage", onStoreChange);
  window.addEventListener(consentChangeEvent, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(consentChangeEvent, onStoreChange);
  };
}

export function ConsentBanner() {
  const choice = useSyncExternalStore<ConsentChoice>(subscribeToConsent, getConsentChoice, () => "unset");
  const { leadFormFocused, setConsentChoice } = useMobileOverlay();

  useEffect(() => {
    setConsentChoice(choice);

    if (choice === "unset") return;

    window.gtag?.("consent", "update", {
      ad_storage: choice === "accepted" ? "granted" : "denied",
      ad_user_data: choice === "accepted" ? "granted" : "denied",
      ad_personalization: choice === "accepted" ? "granted" : "denied",
      analytics_storage: choice === "accepted" ? "granted" : "denied"
    });
  }, [choice, setConsentChoice]);

  if (choice !== "unset") {
    const metaPixelId = window.taxblockMetaPixelId ?? fallbackMetaPixelId;

    return choice === "accepted" && metaPixelId ? (
      <>
        <Script id="meta-pixel-loader" strategy="afterInteractive">
          {`
            !(function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)})(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      </>
    ) : null;
  }

  const save = (nextChoice: "accepted" | "declined") => {
    window.localStorage.setItem(consentKey, nextChoice);
    window.dispatchEvent(new Event(consentChangeEvent));
  };

  return (
    <section
      aria-label="Cookie consent"
      className={`fixed inset-x-3 z-[60] mx-auto rounded-2xl border border-line bg-ink/95 p-3 shadow-card backdrop-blur-xl sm:p-4 ${
        leadFormFocused
          ? "top-[calc(env(safe-area-inset-top)+4.5rem)] bottom-auto max-w-lg"
          : "bottom-3 max-w-2xl"
      }`}
      role="region"
    >
      <div className="flex items-end justify-between gap-3">
        <p
          className={`min-w-0 flex-1 text-secondary ${
            leadFormFocused ? "text-[11px] leading-4 sm:text-sm sm:leading-6" : "text-xs leading-5 sm:text-sm sm:leading-6"
          }`}
        >
          {leadFormFocused
            ? "Cookies measure enquiries. No PAN, income details, passwords, OTPs, or tax documents in first-touch forms."
            : "Taxblock uses analytics and advertising cookies to measure enquiries and improve campaigns. We do not want PAN, income details, passwords, OTPs, or tax documents in first-touch forms."}
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            className={`rounded-full border border-line font-semibold text-secondary ${
              leadFormFocused ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"
            }`}
            onClick={() => save("declined")}
            type="button"
          >
            Decline
          </button>
          <button
            className={`rounded-full bg-brand font-semibold text-white ${
              leadFormFocused ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm"
            }`}
            onClick={() => save("accepted")}
            type="button"
          >
            Accept
          </button>
        </div>
      </div>
    </section>
  );
}
