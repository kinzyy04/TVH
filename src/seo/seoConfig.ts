export const SITE_URL = 'https://thevisualhouse.web.app';
export const BRAND_NAME = 'The Visual House';
export const BRAND_SHORT = 'TVH';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-tvh.jpg?v=2`;

export const CONTACT_EMAIL = 'thevisualhouse11@gmail.com';
export const WHATSAPP_URL = 'https://wa.me/917851073458';
export const PHONE_DISPLAY = '+91 78510 73458';

// Optional environment-driven analytics & verification IDs.
// Leave unset until configured by the site owner.
export const ANALYTICS_CONFIG = {
  ga4MeasurementId: import.meta.env.VITE_GA4_ID as string | undefined,
  gscVerification: import.meta.env.VITE_GSC_VERIFICATION as string | undefined,
  bingVerification: import.meta.env.VITE_BING_VERIFICATION as string | undefined,
};

export function canonicalUrl(path: string): string {
  if (path === '/' || path === '') return `${SITE_URL}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized.endsWith('/') ? normalized : `${normalized}/`}`;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params ?? {});
  }
}
