import Script from "next/script";
import JourneyPageView from "@/components/JourneyPageView";

const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
const gaId = process.env.NEXT_PUBLIC_GA_ID;
const googleAdsConversionId = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const rawClarityId = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
const clarityId = rawClarityId && /^[a-z0-9]{4,32}$/i.test(rawClarityId) ? rawClarityId : undefined;

/**
 * Tracking architecture — pick ONE Google path to avoid double-counting:
 *  - If NEXT_PUBLIC_GTM_ID is set, GTM owns everything (GA4 + Google Ads
 *    configured inside the GTM container). Do NOT also load gtag.js here.
 *  - Otherwise, load gtag.js ONCE and config both GA4 and Google Ads onto it.
 * Meta Pixel and Clarity are independent of the Google path.
 */
const useGtm = Boolean(gtmId);
const gtagIds = [gaId, googleAdsConversionId].filter(
  (id): id is string => typeof id === "string" && id.length > 0,
);
const gtagLoaderId = gaId || googleAdsConversionId;

export default function AnalyticsTags() {
  return (
    <>
      <JourneyPageView />
      {/*
        Google Consent Mode v2 — default granted (US, no consent banner yet).
        If a consent banner is added later, set these to 'denied' by default
        and update them when the visitor consents. Runs before the tag scripts
        below so the default state is set first.
      */}
      <Script id="consent-default" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', {
            ad_storage: 'granted',
            ad_user_data: 'granted',
            ad_personalization: 'granted',
            analytics_storage: 'granted',
            functionality_storage: 'granted',
            security_storage: 'granted',
            wait_for_update: 500
          });
        `}
      </Script>

      {useGtm && gtmId ? (
        <>
          <Script id="gtm-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            `}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
            strategy="afterInteractive"
          />
        </>
      ) : gtagLoaderId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gtagLoaderId}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              ${gtagIds.map((id) => `gtag('config', '${id}', { send_page_view: true });`).join("\n")}
            `}
          </Script>
        </>
      ) : null}

      {metaPixelId ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${metaPixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      ) : null}

      {clarityId ? (
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${clarityId}");
          `}
        </Script>
      ) : null}
    </>
  );
}
