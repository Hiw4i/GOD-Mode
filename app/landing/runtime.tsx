"use client";

import Script from "next/script";
import { useState } from "react";
import { usePremiumCatalog } from "@/components/use-premium-catalog";
import { availablePlans, FOUNDERS_LIMIT, type PremiumCatalog } from "@/lib/premium-model";

export function LandingRuntime({ initialCatalog }: { initialCatalog: PremiumCatalog | null }) {
  const [scrollScriptReady, setScrollScriptReady] = useState(false);
  const { catalog, loaded } = usePremiumCatalog(initialCatalog);
  const plans = availablePlans(catalog).map(({ id, name, price, price_minor, period }) => ({
    id,
    label: name,
    price,
    priceMinor: price_minor,
    period,
  }));

  return (
    <>
      <div id="landing-catalog" hidden data-catalog={JSON.stringify({
        plans,
        checkoutEnabled: catalog?.checkout_enabled ?? false,
        foundersSold: catalog?.founders_sold ?? 0,
        foundersLimit: FOUNDERS_LIMIT,
        loaded,
      })} />
      <Script src="/landing/i18n.js" strategy="beforeInteractive" />
      <Script
        src="/landing/js/lenis.min.js"
        onReady={() => setScrollScriptReady(true)}
        onError={() => setScrollScriptReady(true)}
      />
      {scrollScriptReady && <Script src="/landing/js/app.js" />}
    </>
  );
}
