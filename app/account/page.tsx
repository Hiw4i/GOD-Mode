import type { Metadata } from "next";
import { Suspense } from "react";
import { PremiumAccount } from "@/components/premium-account";
import "./account.css";

export const metadata: Metadata = {
  title: "GOD Mode Account",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function AccountPage() {
  return (
    <main className="account-page">
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a className="mark" href="/" aria-label="GOD Mode home">
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <circle className="trk" cx="22" cy="22" r="19" />
          <circle cx="22" cy="22" r="3" className="dot" />
        </svg>
      </a>
      <Suspense fallback={<p role="status" className="account-muted">Loading your account…</p>}>
        <PremiumAccount />
      </Suspense>
      <div className="cur" aria-hidden="true" />
      <div className="cur-dot" aria-hidden="true" />
    </main>
  );
}
