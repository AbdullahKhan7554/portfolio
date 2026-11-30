'use client';

/**
 * Thin analytics wrapper. Fires GA4 events when configured; otherwise no-ops
 * (and logs in dev) so calls are always safe regardless of env setup.
 * Event names mirror PRD §16.
 *
 * @param {string} event
 * @param {Record<string, any>} [params]
 */
let lastTracked = { event: null, at: 0 };

/**
 * True if `event` was fired within the last 500ms. Lets the site-wide
 * ConversionTracker skip clicks a component already tracked itself (React's
 * onClick runs before the document-level listener).
 */
export function wasJustTracked(event) {
  return lastTracked.event === event && Date.now() - lastTracked.at < 500;
}

export function trackEvent(event, params = {}) {
  if (typeof window === 'undefined') return;
  lastTracked = { event, at: Date.now() };
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params);
  } else if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.debug('[analytics]', event, params);
  }
}

export const AnalyticsEvent = {
  WHATSAPP_CLICK: 'whatsapp_click',
  PHONE_CLICK: 'phone_click',
  EMAIL_CLICK: 'email_click',
  GENERATE_LEAD: 'generate_lead',
  CONTACT_SUBMIT: 'contact_submit',
  LEAD_MAGNET_SUBMIT: 'lead_magnet_submit',
  CV_DOWNLOAD: 'cv_download',
  CASE_STUDY_VIEW: 'case_study_view',
  PACKAGE_CTA_CLICK: 'package_cta_click',
  BOOKING_CLICK: 'booking_click',
};
