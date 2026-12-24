"use client";

import { useEffect } from "react";

export function LangApplier() {
  useEffect(() => {
    const apply = () => {
      const gm = window as unknown as { gmApplyLang?: (lang: string) => void; gmLang?: string };
      if (typeof gm.gmApplyLang === "function" && typeof gm.gmLang === "string") {
        gm.gmApplyLang(gm.gmLang);
      }
    };
    // Apply after hydration, and once more after a short delay for Suspense content.
    apply();
    const t = setTimeout(apply, 300);
    return () => clearTimeout(t);
  }, []);
  return null;
}
