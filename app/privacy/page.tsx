import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { PrivacyMotion } from "./privacy-motion";
import "./privacy.css";

export const metadata: Metadata = {
  title: "Privacy — GOD Mode",
  description: "How GOD Mode uses data for focus features, account sync and Premium, and how to manage or delete it.",
  icons: { icon: "/landing/img/icon.webp" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0a0a",
};

const supportEmail = "support.godmode@gmail.com";

function PolicySection({ id, number, title, children }: {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="privacy-section" aria-labelledby={id} data-reveal>
      <h2 id={id}><span aria-hidden="true">{number}</span>{title}</h2>
      <div className="privacy-copy">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <link rel="preload" href="/landing/fonts/display.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <PrivacyMotion>
        {/* Returning home starts the landing animation in a fresh document. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="privacy-mark" href="/" aria-label="GOD Mode — home">
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <circle className="privacy-track" cx="22" cy="22" r="19" />
            <circle className="privacy-bar" cx="22" cy="22" r="19" pathLength="1" transform="rotate(-90 22 22)" />
            <circle className="privacy-dot" cx="22" cy="22" r="4.5" />
          </svg>
        </a>

        <main className="privacy-main">
          <header className="privacy-hero">
            <h1 aria-label="Privacy">
              {Array.from("Privacy", (letter, index) => (
                <span key={index} aria-hidden="true">
                  <i style={{ animationDelay: `${index * 60}ms` }}>{letter}</i>
                </span>
              ))}
            </h1>
            <ol className="privacy-facts">
              <li><b aria-hidden="true">01</b><span>Use local focus features <span className="privacy-redaction">without an account</span>.</span></li>
              <li><b aria-hidden="true">02</b><span>Pause uploads of blocking statistics.</span></li>
              <li><b aria-hidden="true">03</b><span>You can <span className="privacy-redaction">delete your account</span>.</span></li>
            </ol>
          </header>

          <PolicySection id="who-we-are" number="01" title="Who we are">
            <p>GOD Mode is a focus app for Android and Windows. This policy explains how the apps and the GOD Mode website use your data.</p>
            <p id="contact">For privacy questions or requests, email <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.</p>
          </PolicySection>

          <PolicySection id="this-website" number="02" title="This website">
            <ul>
              <li>You can browse the website and view the available Premium plans without signing in. The website requests the plan catalogue from Supabase.</li>
              <li>The site serves its own fonts and images.</li>
              <li>Our web host receives technical request information, such as your IP address and the requested page, to serve the site.</li>
              <li>When you sign in, the site uses browser storage to remember your session and return you to the account page or checkout you started.</li>
            </ul>
          </PolicySection>

          <PolicySection id="profile-data-title" number="03" title="The apps">
            <p><strong>On your device.</strong> You can use local focus features without signing in. If you sign in, GOD Mode uses your email address and account ID for sign-in and sync. Your cloud profile can include tasks, focus sessions, progress, rewards and wallet entries.</p>
            <p><strong>Installation ID.</strong> GOD Mode creates a random ID for each installation and sends it when syncing changes or requesting a Premium pass for offline use.</p>
            <p id="blocker-data-title"><strong>Blocking.</strong> GOD Mode uses the list of apps you can launch to build your blocklist. While blocking is active, it checks the foreground app’s identifier. On Android, blocking uses the optional Accessibility service. You can enable it after reviewing how it uses data. Android versions that support website blocking read the address bar in supported browsers during a session to check the domain.</p>
            <p><strong>Blocking statistics.</strong> Recording is on by default, even before sign-in. Each event includes the date and platform, plus the blocked app’s identifier and name or the website’s domain. Events recorded before sign-in are queued on your device. The first time you sign in, GOD Mode attaches the queue to your account and uploads the events during sync. Sync is on by default after sign-in.</p>
            <p><strong>Pause uploads.</strong> On the Statistics screen, open the blocking card’s three-dot menu and turn off <strong>Sync blocking statistics</strong>. Blocking and local counting continue. Pending events stay on that device and are uploaded when you turn sync back on.</p>
          </PolicySection>

          <PolicySection id="payment-data-title" number="04" title="Payments and donations">
            <p>When you start Premium checkout, GOD Mode sends your account email and selected plan to <a href="https://lava.top" target="_blank" rel="noopener noreferrer">lava.top</a>. You enter payment details there. GOD Mode uses payment references, amounts, subscription status and access dates to activate Premium and handle payments, refunds and disputes.</p>
            <p>Card donations are handled by lava.top. The site also lists wallet addresses for crypto donations. Those transactions are recorded on the relevant public blockchain.</p>
          </PolicySection>

          <PolicySection id="sharing" number="05" title="Sharing">
            <ul>
              <li><strong>Supabase</strong> provides sign-in and cloud storage. <strong>PowerSync</strong> transfers profile changes between your devices.</li>
              <li><strong>Google or GitHub</strong> handles its part of sign-in when you choose that provider.</li>
              <li><strong>lava.top</strong> handles checkout and card donations.</li>
            </ul>
          </PolicySection>

          <PolicySection id="deletion-title" number="06" title="Keeping and deleting">
            <ul>
              <li>Cloud data is sent over encrypted connections. You need to sign in to access your cloud profile. Your profile and uploaded blocking statistics stay with your account until you delete it.</li>
              <li>To remove your cloud data, go to <a href="/delete-account/">Delete account</a> and sign in to confirm. If automatic renewal is active, turn it off before retrying.</li>
              <li>GOD Mode keeps limited records of settled payments for accounting, refunds, disputes and fraud prevention after removing the account link. Local data and backup files stay on the devices where you saved them.</li>
            </ul>
          </PolicySection>

          <PolicySection id="your-rights" number="07" title="Your rights">
            <p>Email <a href={`mailto:${supportEmail}`}>{supportEmail}</a> to request access to, correction of, export of or deletion of your personal data. Your rights depend on the law that applies to you.</p>
          </PolicySection>

          <PolicySection id="children" number="08" title="Children">
            <p>If you think a child’s personal data is associated with a GOD Mode account, <a href={`mailto:${supportEmail}`}>contact us</a> so we can review the request.</p>
          </PolicySection>

          <PolicySection id="changes" number="09" title="Changes">
            <p>We post updates to this policy here and show the date of the latest revision below.</p>
          </PolicySection>

          <footer className="privacy-end" data-reveal>
            <time dateTime="2026-12-18">Updated December 18, 2026</time>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="privacy-home" href="/">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back home
            </a>
            <label className="lang-select" htmlFor="langSelect">
              <select id="langSelect" aria-label="Language" defaultValue="en">
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="ru">Русский</option>
              </select>
            </label>
          </footer>
        </main>
        <div className="privacy-cursor" aria-hidden="true" />
        <div className="privacy-cursor-dot" aria-hidden="true" />
      </PrivacyMotion>
    </>
  );
}
