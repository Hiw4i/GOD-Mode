import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { NotFoundScene } from "./not-found-scene";
import "./not-found.css";

export const metadata: Metadata = {
  title: "404 — GOD Mode",
  icons: { icon: "/landing/img/not-found.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1a0803",
};

export default function NotFound() {
  return (
    <NotFoundScene>
      <div className="world" aria-hidden="true">
        <canvas data-dust />
        <Image
          className="statue"
          src="/landing/img/statue-download.webp"
          alt=""
          width={680}
          height={728}
          preload
        />
      </div>
      <main>
        <h1 className="code" aria-label="404">
          <span className="digit" aria-hidden="true"><i>4</i></span>
          <button type="button" className="zero" aria-label="Blink the eye">
            <svg className="eye" viewBox="0 0 100 148" aria-hidden="true">
              <g className="lid" style={{ transformOrigin: "50px 74px" }}>
                <rect className="ring" x="9" y="9" width="82" height="130" rx="41" pathLength="1" />
                <g data-pupil>
                  <circle className="pupil" cx="50" cy="74" r="15" />
                </g>
              </g>
            </svg>
            <i className="halo" aria-hidden="true" />
          </button>
          <span className="digit" aria-hidden="true"><i>4</i></span>
        </h1>
        <div className="message">
          <p>This page doesn’t exist.</p>
          {/* Use a fresh document for the landing page's animation. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="back-home" href="/">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back home
          </a>
        </div>
      </main>
      <div className="cursor" aria-hidden="true" />
      <div className="cursor-dot" aria-hidden="true" />
    </NotFoundScene>
  );
}
