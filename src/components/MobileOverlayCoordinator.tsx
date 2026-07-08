"use client";

import { createContext, useCallback, useContext, useMemo, useState, type FocusEventHandler, type ReactNode } from "react";

export type ConsentChoice = "unset" | "accepted" | "declined";

type MobileOverlayState = {
  chatOpen: boolean;
  consentChoice: ConsentChoice;
  leadFormFocused: boolean;
  setChatOpen: (open: boolean) => void;
  setConsentChoice: (choice: ConsentChoice) => void;
  setLeadFormFocused: (focused: boolean) => void;
};

const MobileOverlayContext = createContext<MobileOverlayState | null>(null);

export function MobileOverlayProvider({ children }: { children: ReactNode }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [consentChoice, setConsentChoice] = useState<ConsentChoice>("unset");
  const [leadFormFocused, setLeadFormFocused] = useState(false);

  const value = useMemo(
    () => ({
      chatOpen,
      consentChoice,
      leadFormFocused,
      setChatOpen,
      setConsentChoice,
      setLeadFormFocused
    }),
    [chatOpen, consentChoice, leadFormFocused]
  );

  return <MobileOverlayContext.Provider value={value}>{children}</MobileOverlayContext.Provider>;
}

export function useMobileOverlay() {
  const value = useContext(MobileOverlayContext);
  if (!value) {
    throw new Error("useMobileOverlay must be used inside MobileOverlayProvider");
  }
  return value;
}

export function useLeadFormFocusHandlers() {
  const { setLeadFormFocused } = useMobileOverlay();

  const onFocusCapture: FocusEventHandler<HTMLElement> = useCallback(() => {
    setLeadFormFocused(true);
  }, [setLeadFormFocused]);

  const onBlurCapture: FocusEventHandler<HTMLElement> = useCallback(
    (event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
        setLeadFormFocused(false);
      }
    },
    [setLeadFormFocused]
  );

  return { onFocusCapture, onBlurCapture };
}
