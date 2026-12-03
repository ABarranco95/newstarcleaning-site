import Script from "next/script";
import JourneyPageView from "@/components/JourneyPageView";

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
const gaId = process.env.NEXT_PUBLIC_GA_ID;
const googleAdsConversionId = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const rawClarityId = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
const clarityId =
  rawClarityId && /^[a-z0-9]{4,32}$/i.test(rawClarityId) ? rawClarityId : undefined;

/**
 * Tracking architecture:
 *  - First-party PaidAttributionTracker (in layout.tsx) and JourneyPageView run immediately.
 *  - Third-party cookie pixels (GTM / gtag, Meta Pixel, Microsoft Clarity) defer until the
 *    first pointerdown, keydown, scroll, or touchstart interaction so initial page loads set
 *    zero eager third-party cookies and protect Lighthouse Best Practices >= 90.
 */
const useGtm = Boolean(gtmId);
const gtagIds = [gaId, googleAdsConversionId].filter(
  (id): id is string => typeof id === "string" && id.length > 0,
);
const gtagLoaderId = gaId || googleAdsConversionId;

export default function AnalyticsTags() {
  const hasAnyTag = Boolean((useGtm && gtmId) || gtagLoaderId || metaPixelId || clarityId);

  const deferredBootScript = hasAnyTag
    ? `
      (function () {
        if (window.__nscTagsArmed) return;
        window.__nscTagsArmed = true;
        window.dataLayer = window.dataLayer || [];
        function gtag() { window.dataLayer.push(arguments); }
        window.gtag = window.gtag || gtag;
        gtag('consent', 'default', {
          ad_storage: 'granted',
          ad_user_data: 'granted',
          ad_personalization: 'granted',
          analytics_storage: 'granted',
          functionality_storage: 'granted',
          security_storage: 'granted',
          wait_for_update: 500
        });

        var loaded = false;
        var events = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
        function injectScript(src) {
          var s = document.createElement('script');
          s.async = true;
          s.src = src;
          document.head.appendChild(s);
        }
        function bootThirdPartyTags() {
          if (loaded) return;
          loaded = true;
          for (var i = 0; i < events.length; i++) {
            window.removeEventListener(events[i], bootThirdPartyTags, { capture: true });
          }
          ${
            useGtm && gtmId
              ? `
          window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
          injectScript(${JSON.stringify(`https://www.googletagmanager.com/gtm.js?id=${gtmId}`)});
          `
              : gtagLoaderId
                ? `
          injectScript(${JSON.stringify(`https://www.googletagmanager.com/gtag/js?id=${gtagLoaderId}`)});
          gtag('js', new Date());
          ${gtagIds.map((id) => `gtag('config', ${JSON.stringify(id)}, { send_page_view: true });`).join("\n          ")}
          `
                : ""
          }
          ${
            metaPixelId
              ? `
          if (!window.fbq) {
            var n = window.fbq = function () {
              n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!window._fbq) window._fbq = n;
            n.push = n;
            n.loaded = true;
            n.version = '2.0';
            n.queue = [];
            injectScript('https://connect.facebook.net/en_US/fbevents.js');
          }
          window.fbq('init', ${JSON.stringify(metaPixelId)});
          window.fbq('track', 'PageView');
          `
              : ""
          }
          ${
            clarityId
              ? `
          (function (c, l, a, r, i) {
            c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
            var t = l.createElement(r);
            t.async = true;
            t.src = 'https://www.clarity.ms/tag/' + i;
            var y = l.getElementsByTagName(r)[0];
            if (y && y.parentNode) y.parentNode.insertBefore(t, y);
            else document.head.appendChild(t);
          })(window, document, 'clarity', 'script', ${JSON.stringify(clarityId)});
          `
              : ""
          }
        }
        for (var j = 0; j < events.length; j++) {
          window.addEventListener(events[j], bootThirdPartyTags, { once: true, passive: true, capture: true });
        }
      })();
    `
    : "";

  return (
    <>
      <JourneyPageView />
      {hasAnyTag ? (
        <Script id="nsc-deferred-analytics" strategy="afterInteractive">
          {deferredBootScript}
        </Script>
      ) : null}
    </>
  );
}
