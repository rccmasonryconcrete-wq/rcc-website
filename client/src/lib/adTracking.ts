// Google Ads lead tracking (account 623-823-5178).
// Calls: Google shows ad visitors a forwarding number that rings the office
// line, and counts calls of 60 seconds or more. Everyone else sees the real one.
// Quote forms: counted on rcccrm.com when the form is actually sent.
const CALL_CONVERSION = "AW-11137363763/lDNACNnE5d8aELPe2r4p";
const PHONE_AS_SHOWN = "(224) 441-5284";
const AD_VISIT_KEY = "rcc-google-ad-visit";
const AD_VISIT_DAYS = 90;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Remember that this visitor clicked a Google ad (Google adds these to the address). */
export function rememberAdVisit(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    if (["gclid", "gbraid", "wbraid"].some((k) => params.has(k))) {
      localStorage.setItem(AD_VISIT_KEY, String(Date.now()));
    }
  } catch {
    /* tracking must never break the page */
  }
}

export function cameFromGoogleAd(): boolean {
  try {
    const at = Number(localStorage.getItem(AD_VISIT_KEY));
    return at > 0 && Date.now() - at < AD_VISIT_DAYS * 86_400_000;
  } catch {
    return false;
  }
}

/** Run after each page change: a new page draws the real number again. */
export function trackCallsOnThisPage(): void {
  try {
    window.gtag?.("config", CALL_CONVERSION, { phone_conversion_number: PHONE_AS_SHOWN });
  } catch {
    /* tracking must never break the page */
  }
}
