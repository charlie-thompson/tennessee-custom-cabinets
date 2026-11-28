"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { captureAttribution } from "@/lib/attribution";

// Loads Google Tag Manager and the HubSpot tracking code, and records ad click
// IDs / UTM tags on every page view. Each tag only loads when its env var is set:
//   NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
//   NEXT_PUBLIC_HUBSPOT_PORTAL_ID=12345678
// GA4, Google Ads and the Meta pixel are all configured inside GTM, not here.

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const HUBSPOT_ID = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID;

export default function Tracking() {
  const pathname = usePathname();
  const firstView = useRef(true);

  useEffect(() => {
    captureAttribution();
    // HubSpot only records the first page view on its own in a single-page app.
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    const w = window as unknown as { _hsq?: unknown[] };
    w._hsq = w._hsq || [];
    w._hsq.push(["setPath", pathname]);
    w._hsq.push(["trackPageView"]);
  }, [pathname]);

  return (
    <>
      {GTM_ID && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
      {HUBSPOT_ID && (
        <Script
          id="hs-script-loader"
          strategy="afterInteractive"
          src={`https://js.hs-scripts.com/${HUBSPOT_ID}.js`}
        />
      )}
    </>
  );
}
