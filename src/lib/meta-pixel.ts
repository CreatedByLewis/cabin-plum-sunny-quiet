// Consent-gated Meta (Facebook) Pixel.
//
// Nothing here talks to Meta until getConsent() === "granted". No advanced
// matching is enabled and no user data is passed to init.

import { getConsent, onConsentChange } from "@/lib/consent";

export const META_PIXEL_ID = "1389613589789714";

const SCRIPT_SRC = "https://connect.facebook.net/en_US/fbevents.js";

export type MetaPixelEvent = "Lead" | "Schedule" | "Contact" | "CompleteRegistration";

type FbqArgs = readonly unknown[];

interface Fbq {
  (...args: FbqArgs): void;
  callMethod?: (...args: FbqArgs) => void;
  queue: FbqArgs[];
  loaded: boolean;
  version: string;
  push: Fbq;
}

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let loaded = false;
let listening = false;

// Mirrors the official Meta snippet: a queueing stub that fbevents.js replaces.
function installStub(): Fbq {
  if (window.fbq) return window.fbq;
  const stub = function (...args: FbqArgs): void {
    if (stub.callMethod) {
      stub.callMethod(...args);
    } else {
      stub.queue.push(args);
    }
  } as Fbq;
  stub.push = stub;
  stub.loaded = true;
  stub.version = "2.0";
  stub.queue = [];
  window.fbq = stub;
  if (!window._fbq) window._fbq = stub;
  return stub;
}

function isActive(): boolean {
  return typeof window !== "undefined" && loaded && getConsent() === "granted" && !!window.fbq;
}

function call(...args: FbqArgs): void {
  try {
    window.fbq?.(...args);
  } catch {
    // Tracking must never break the page.
  }
}

function listenForConsentChanges(): void {
  if (listening) return;
  listening = true;
  onConsentChange((choice) => {
    if (!loaded) return;
    call("consent", choice === "granted" ? "grant" : "revoke");
  });
}

/**
 * Loads fbevents.js and initialises the pixel. Idempotent, browser-only and a
 * no-op unless consent has been granted. Does not send PageView.
 */
export function loadMetaPixel(): void {
  if (typeof window === "undefined" || loaded) return;
  if (getConsent() !== "granted") return;
  loaded = true;
  try {
    installStub();
    const script = document.createElement("script");
    script.async = true;
    script.src = SCRIPT_SRC;
    const first = document.getElementsByTagName("script")[0];
    if (first?.parentNode) first.parentNode.insertBefore(script, first);
    else document.head.appendChild(script);
    call("init", META_PIXEL_ID);
  } catch {
    // Leave `loaded` set so we never double-inject; events become no-ops.
  }
  listenForConsentChanges();
}

/** Sends a PageView if the pixel is loaded and consent is granted. */
export function trackPageView(): void {
  if (!isActive()) return;
  call("track", "PageView");
}

/**
 * Sends a standard event if the pixel is loaded and consent is granted;
 * otherwise a silent no-op. Never throws.
 *
 * IMPORTANT: `params` must never contain personal data (names, email
 * addresses, phone numbers, message text or anything else identifying).
 */
export function trackEvent(name: MetaPixelEvent, params?: Record<string, string | number>): void {
  if (!isActive()) return;
  if (params) call("track", name, params);
  else call("track", name);
}
