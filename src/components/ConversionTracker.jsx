'use client';

import { useEffect } from 'react';
import { trackEvent, wasJustTracked, AnalyticsEvent } from '@/lib/analytics';

/**
 * Site-wide GA4 conversion clicks: one delegated listener catches every
 * WhatsApp / tel: / mailto: link, wherever it is rendered. Components that
 * already fire `whatsapp_click` themselves (WhatsAppButton, FloatingWhatsApp,
 * with a `source` param) are not double-counted — see `wasJustTracked`.
 * The /dashboard CRM is excluded so staff clicks are not counted as leads.
 */
function classify(href) {
  if (/^(https?:\/\/)?(wa\.me|api\.whatsapp\.com|chat\.whatsapp\.com)\b|^whatsapp:/i.test(href)) {
    return AnalyticsEvent.WHATSAPP_CLICK;
  }
  if (/^tel:/i.test(href)) return AnalyticsEvent.PHONE_CLICK;
  if (/^mailto:/i.test(href)) return AnalyticsEvent.EMAIL_CLICK;
  return null;
}

export function ConversionTracker() {
  useEffect(() => {
    function onClick(e) {
      if (window.location.pathname.startsWith('/dashboard')) return;
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const event = classify(href);
      if (!event || wasJustTracked(event)) return;
      trackEvent(event, {
        link_url: href.split('?')[0],
        page_path: window.location.pathname,
      });
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
