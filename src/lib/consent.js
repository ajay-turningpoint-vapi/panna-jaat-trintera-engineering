/*
 * Analytics consent (DPDP Act 2023). The Google tag is not loaded at all until
 * the visitor clicks Accept (see window.loadGoogleTag in index.html), so no data
 * reaches Google without consent. Advertising storage is never granted.
 */
export const CONSENT_KEY = "te-analytics-consent"; // "granted" | "denied"
const OPEN_EVENT = "te-open-consent";

export function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function saveConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage blocked — choice applies to this page view only */
  }
  if (value === "granted") {
    window.loadGoogleTag?.();
  } else if (typeof window.gtag === "function") {
    window.gtag("consent", "update", { analytics_storage: "denied" });
  }
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenConsentSettings(handler) {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}
