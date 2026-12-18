import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata, Viewport } from "next";
import { requestPremium } from "@/lib/premium-api";
import { isPremiumCatalog, type PremiumCatalog } from "@/lib/premium-model";
import { APP_VERSION_LABEL } from "@/lib/version";
import { LandingRuntime } from "./landing/runtime";

export const metadata: Metadata = {
  title: "GOD Mode — focus app for Android and Windows",
  description: "GOD Mode is a focus app for Android and Windows: stopwatch, app and website blocker, routines that lock your devices on schedule, statistics and levels.",
  icons: { icon: "/landing/img/icon.webp" },
  openGraph: {
    title: "GOD Mode",
    description: "Focus is the new currency.",
    type: "website",
    images: [{ url: "/og-god-mode.png", width: 1200, height: 630, alt: "GOD Mode" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#e8e8ee",
};

async function loadPremiumCatalog(): Promise<PremiumCatalog | null> {
  try {
    const result = await requestPremium("catalog", { cache: "auto" });
    return isPremiumCatalog(result) ? result : null;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const initialCatalog = await loadPremiumCatalog();
  // The animation runtime owns the design's DOM after hydration.
  const markup = readFileSync(join(process.cwd(), "app/landing/landing.html"), "utf8")
    .replaceAll("{{APP_VERSION_LABEL}}", APP_VERSION_LABEL);

  return (
    <>
      <link rel="preload" href="/landing/fonts/display.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/landing/fonts/text.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      {/* Keep the archive stylesheet and its relative font URLs together. */}
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/landing/landing.css" precedence="landing" />
      <div dangerouslySetInnerHTML={{ __html: markup }} />
      <LandingRuntime initialCatalog={initialCatalog} />
    </>
  );
}
