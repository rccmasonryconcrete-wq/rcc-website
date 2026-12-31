import { cameFromGoogleAd } from "@/lib/adTracking";

export const QUOTE_FORM_URL = "https://rcccrm.com/intake/1";

/**
 * Fire-and-forget log of a "Request a Quote" CTA click to the backend.
 * Uses navigator.sendBeacon so the request survives the page navigating away
 * to the external CRM form (and never blocks/changes the CTA's own behavior).
 */
export function trackQuoteClick(path?: string, label?: string): void {
  if (typeof window === "undefined") return;
  try {
    const payload = JSON.stringify({
      path: path || window.location.pathname || "/",
      label: label || "",
    });
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/cta-click", blob);
    } else {
      fetch("/api/cta-click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    /* tracking must never break the CTA */
  }
}

/**
 * Installs a single document-level click listener that detects clicks on any
 * anchor pointing at the CRM quote form (QUOTE_FORM_URL) and logs them.
 * This covers every quote/estimate CTA site-wide without touching each anchor.
 * Returns a cleanup function.
 */
export function installQuoteClickTracking(): () => void {
  if (typeof document === "undefined") return () => {};

  const handler = (e: MouseEvent) => {
    const target = e.target as Element | null;
    if (!target) return;
    const anchor = target.closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href") || "";
    if (href.split("?")[0] !== QUOTE_FORM_URL) return;
    if (cameFromGoogleAd()) anchor.setAttribute("href", `${QUOTE_FORM_URL}?from=google-ads`);
    const label =
      (anchor.getAttribute("data-testid") || anchor.textContent || "")
        .trim()
        .slice(0, 120);
    trackQuoteClick(window.location.pathname, label);
  };

  document.addEventListener("click", handler, { capture: true });
  return () => document.removeEventListener("click", handler, { capture: true } as EventListenerOptions);
}
