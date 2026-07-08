"use client";

import { useEffect } from "react";

export function RevealController() {
  useEffect(() => {
    const observed = new WeakSet<Element>();
    const revealSelector = ".reveal";
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const showReveals = () => {
      document.querySelectorAll<HTMLElement>(revealSelector).forEach((element) => element.classList.add("is-visible"));
    };

    if (motionQuery.matches || !("IntersectionObserver" in window)) {
      showReveals();

      const mutationObserver = new MutationObserver(showReveals);
      mutationObserver.observe(document.body, { childList: true, subtree: true });

      return () => {
        mutationObserver.disconnect();
        document.documentElement.classList.remove("reveal-ready");
      };
    }

    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    const observeReveals = () => {
      document.querySelectorAll<HTMLElement>(revealSelector).forEach((element) => {
        if (!observed.has(element)) {
          observed.add(element);
          observer.observe(element);
        }
      });
    };

    observeReveals();

    const mutationObserver = new MutationObserver(observeReveals);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
