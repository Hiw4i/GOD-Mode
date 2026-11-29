"use client";

import { useEffect, useState } from "react";
import { requestPremium } from "@/lib/premium-api";
import { isPremiumCatalog, type PremiumCatalog } from "@/lib/premium-model";

export function usePremiumCatalog(initialCatalog: PremiumCatalog | null = null) {
  const [catalog, setCatalog] = useState<PremiumCatalog | null>(initialCatalog);
  const [loaded, setLoaded] = useState(initialCatalog !== null);

  useEffect(() => {
    const controller = new AbortController();
    let pending = false;

    const refresh = async () => {
      if (pending || document.hidden) return;
      pending = true;
      try {
        const result = await requestPremium("catalog", { signal: controller.signal });
        if (!isPremiumCatalog(result)) throw new Error("Invalid Premium catalog");
        if (!controller.signal.aborted) setCatalog(result);
      } catch {
        // Keep the last known-good catalog (including the one baked into the
        // page) when a background refresh fails.
      } finally {
        pending = false;
        if (!controller.signal.aborted) setLoaded(true);
      }
    };

    void refresh();
    const timer = window.setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return { catalog, loaded };
}
