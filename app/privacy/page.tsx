import type { Metadata } from "next";
import Link from "next/link";
import "../account/account.css";

export const metadata: Metadata = { title: "GOD Mode Privacy Policy" };

export default function PrivacyPage() {
  return <main className="account-page account-page--policy">
    <h1>GOD Mode Privacy Policy</h1>
    <section className="account-policy-section" aria-labelledby="profile-data-title">
      <h2 id="profile-data-title">Account and sync</h2>
      <p>You can use local focus features without an account. If you sign in, GOD Mode uses your email address and account ID to sign you in and keep your cloud profile connected to your devices. That profile can include your tasks, focus sessions, progress, rewards and wallet entries.</p>
      <p>GOD Mode generates a random identifier for each installation. It sends this identifier when syncing profile changes or requesting a Premium pass for offline use, so it can identify the installation that made the request.</p>
      <p>Supabase provides sign-in and cloud storage. PowerSync transfers profile changes to your devices. If you choose Google or GitHub, that provider handles its part of the sign-in. The website uses browser storage to remember your session and keep track of your sign-in.</p>
    </section>
    <section className="account-policy-section" aria-labelledby="blocker-data-title">
      <h2 id="blocker-data-title">App blocking</h2>
      <p>GOD Mode uses the list of launchable apps on your device to build your blocklist. While blocking is enabled, GOD Mode checks the foreground app’s identifier to enforce that list during a focus session. On Android this uses the optional Accessibility service, which you can enable after reviewing how it uses data. Android versions that support website blocking also read the address bar in supported browsers during a session to check the domain.</p>
      <p>GOD Mode collects blocking statistics by default. Each event includes the date and platform, along with the blocked app’s identifier and display name or the blocked website’s domain. The Statistics screen uses these events to show how often blocking worked. Sync is on by default after you sign in.</p>
      <p>Events are collected even before you sign in. They stay in a local queue with no account attached and are transferred to your account the first time you sign in, then uploaded like any other event.</p>
      <p>You can turn off <strong>Sync blocking statistics</strong> in the three-dot menu of the blocking card on the Statistics screen. Turning it off stops uploads only: GOD Mode keeps counting blocks locally and keeps the pending events on that device until you turn sync back on, when they are uploaded to your account. The blocker itself always works regardless of this setting.</p>
    </section>
    <section className="account-policy-section" aria-labelledby="payment-data-title">
      <h2 id="payment-data-title">Premium payments</h2>
      <p>When you start checkout, GOD Mode sends your account email and selected plan to lava.top. You enter payment details on lava.top. GOD Mode uses payment references, amounts, subscription state and access dates to activate Premium and reconcile payments, refunds and disputes.</p>
    </section>
    <section className="account-policy-section" aria-labelledby="deletion-title">
      <h2 id="deletion-title">Security and deletion</h2>
      <p>GOD Mode transmits cloud data over encrypted connections and restricts access to your cloud profile to your signed-in account. Cloud profile data, including uploaded blocking statistics, stays with your account until you delete it. For settled payments, GOD Mode keeps limited records for accounting, refunds, disputes and fraud prevention after removing the account link. Local data and backup files stay on the devices where you saved them.</p>
      <p><Link href="/delete-account/">Delete your GOD Mode account</Link> or contact <a href="mailto:support.godmode@gmail.com">support.godmode@gmail.com</a> for privacy and data requests.</p>
    </section>
  </main>;
}
