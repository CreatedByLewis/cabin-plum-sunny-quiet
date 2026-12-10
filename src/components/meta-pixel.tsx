import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { getConsent, onConsentChange } from "@/lib/consent";
import { loadMetaPixel, trackPageView } from "@/lib/meta-pixel";

/**
 * Mount once in the root route. Loads the Meta Pixel only after consent and
 * sends exactly one PageView per pathname.
 *
 * No <noscript> pixel image on purpose: consent cannot be known without JS.
 */
export function MetaPixel() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const pathnameRef = useRef(pathname);
  // Last pathname a PageView was sent for. A ref survives StrictMode's
  // simulated remount, so double effects cannot double fire.
  const trackedPath = useRef<string | null>(null);

  const sendPageView = () => {
    const path = pathnameRef.current;
    if (getConsent() !== "granted" || trackedPath.current === path) return;
    loadMetaPixel();
    trackPageView();
    trackedPath.current = path;
  };

  // Initial load and every client-side navigation.
  useEffect(() => {
    pathnameRef.current = pathname;
    sendPageView();
  }, [pathname]);

  // Consent granted later (banner click): send one PageView for this page.
  useEffect(() => {
    return onConsentChange((choice) => {
      if (choice === "granted") sendPageView();
    });
  }, []);

  return null;
}
