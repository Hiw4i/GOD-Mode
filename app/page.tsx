import Image from "next/image";
import Link from "next/link";
import { Download, ExternalLink, Gem, Grid2X2, LayoutDashboard, ListOrdered } from "lucide-react";
import { AmbientPlayer } from "@/components/ambient-player";
import { CruelStopwatch } from "@/components/cruel-stopwatch";
import { DownloadPlanSelector } from "@/components/download-plan-selector";
import { ModalSystem } from "@/components/modal-system";
import { MobileNav } from "@/components/mobile-nav";
import { MotionRuntime } from "@/components/motion-runtime";
import { ambientTracks, features, freeDownloadPlan, supportMethods } from "@/lib/content";
import { requestPremium } from "@/lib/premium-api";
import { isPremiumCatalog, type PremiumCatalog } from "@/lib/premium-model";
import { APP_VERSION_LABEL } from "@/lib/version";
import { variantSrcSet, type ResponsiveImageVariant } from "@/lib/responsive-images";
import imageAssets from "@/lib/generated-image-assets.json";

function ResponsivePicture({
  variants,
  className,
  alt,
  sizes,
  loading = "lazy",
  fetchPriority,
  parallaxVisual = false,
}: {
  variants: readonly ResponsiveImageVariant[];
  className: string;
  alt: string;
  sizes: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  parallaxVisual?: boolean;
}) {
  const fallback = variants.at(-1)!;
  return (
    <picture>
      <source type="image/webp" srcSet={variantSrcSet(variants)} sizes={sizes} />
      <Image
        className={className}
        src={fallback.src}
        alt={alt}
        width={fallback.width}
        height={fallback.height}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        data-parallax-visual={parallaxVisual ? "" : undefined}
        unoptimized
      />
    </picture>
  );
}

function FloatingFeatureIcons() {
  return (
    <div className="floating-icons" aria-hidden="true">
      <ResponsivePicture variants={imageAssets.icons.youtube.variants} className="float-icon float-icon--youtube" alt="" sizes="98px" />
      <ResponsivePicture variants={imageAssets.icons.tiktok.variants} className="float-icon float-icon--tiktok" alt="" sizes="84px" />
      <ResponsivePicture variants={imageAssets.icons.instagram.variants} className="float-icon float-icon--instagram" alt="" sizes="66px" />
    </div>
  );
}

// The catalog is baked into the static page so Premium offers are already
// visible on first paint; the browser only revalidates them in the background.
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

  return (
    <>
      <nav aria-label="Primary navigation">
        <a href="#hero" className="nav-logo"><span className="god">GOD</span> <span className="mode">mode</span></a>
        <div className="nav-right">
          <a href="#focus-intro"><ListOrdered className="nav-icon" /><span className="nav-label">How it works</span></a>
          <a href="#features"><LayoutDashboard className="nav-icon" /><span className="nav-label">Features</span></a>
          <a href="#download"><Download className="nav-icon" /><span className="nav-label">Download</span></a>
          <a href="#support"><Gem className="nav-icon" /><span className="nav-label">Support</span></a>
        </div>
        <MobileNav />
      </nav>

      <main>
        <section className="hero" id="hero">
          <div className="hero-content">
            <div className="hero-label">Deep Focus System</div>
            <h1 className="hero-title"><span className="title-ink title-ink--hero">GOD MODE</span></h1>
          </div>
          <div className="hero-statue-wrap" aria-hidden="true">
            <ResponsivePicture
              variants={imageAssets.hero.variants}
              className="hero-statue"
              alt=""
              sizes="(max-width: 410px) 310vw, (max-width: 680px) 290vw, 140vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <a href="#download" className="btn btn-outline hero-download">
            <Download aria-hidden="true" />
            Download
          </a>
        </section>

        <section className="focus-intro" id="focus-intro" aria-labelledby="focus-intro-title" data-motion-scene="focus-intro" data-motion-near>
          <h2 className="focus-intro-kicker" id="focus-intro-title">Focus is a skill. Train it.</h2>
          <div className="focus-intro-bg" aria-hidden="true">
            <div className="focus-intro-bg-text section-bg-text" data-parallax-text><span className="title-ink title-ink--intro">HOW IT WORKS</span></div>
          </div>
          <div className="focus-intro-content">
            <ol className="focus-intro-steps">
              <li data-parallax-card>
                <article className="focus-intro-step-card glass-card" data-hover-target>
                  <span className="focus-intro-number">01</span>
                  <h3>Choose one task.</h3><p>Decide what you&apos;re here to work on.</p>
                </article>
              </li>
              <li data-parallax-card>
                <article className="focus-intro-step-card glass-card" data-hover-target>
                  <span className="focus-intro-number">02</span>
                  <h3>Remove distractions.</h3><p>Block distracting apps and mute notifications. With Premium, block websites on supported builds.</p>
                </article>
              </li>
              <li data-parallax-card>
                <article className="focus-intro-step-card glass-card" data-hover-target>
                  <span className="focus-intro-number">03</span>
                  <h3>Start the stopwatch.</h3><p>Track your focus time, even in the background.</p>
                </article>
              </li>
            </ol>

            <div className="focus-intro-footer">
              <div className="focus-intro-platforms" aria-label="Platforms">
                <span><Grid2X2 />Windows</span>
                <span><Image src="/sources/android.png" alt="" width={16} height={16} />Android</span>
                <span className="platforms-soon">macOS, Linux &amp; iOS soon</span>
              </div>
              <a className="focus-intro-download" href="#download">Download GOD Mode <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>

        <section className="how-it-works" id="features">
          <div className="features-stage" data-motion-near>
            <div className="how-it-works-bg">
              <div className="hiw-bg-label">Ready to unlock your real potential?</div>
              <div className="hiw-bg-text" data-parallax-text><span className="title-ink title-ink--features">FEATURES</span></div>
              <ResponsivePicture
                variants={imageAssets.statues.features.variants}
                className="hiw-bg-img"
                alt="Features"
                sizes="(max-width: 768px) 92vw, 34vw"
                parallaxVisual
              />
            </div>
            <div className="how-it-works-content">
              <div className="feature-cards">
                <div className="feature-stack-range">
                {features.map((feature) => {
                  const className = `feature-card feature-card-motion${feature.align === "right" ? " is-right" : ""}`;
                  if (feature.kind === "focus") {
                    return (
                      <div key={feature.id} className="total-focus-wrap feature-card-motion" data-feature-card data-speed={feature.speed} data-motion-near>
                        <div className="total-focus-motion" data-feature-id={feature.id} data-hover-target>
                          <FloatingFeatureIcons />
                          <article className="feature-card-surface glass-card">
                            <h3>{feature.title}</h3><p>{feature.description}</p>
                          </article>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <article key={feature.id} className={className} data-feature-card data-speed={feature.speed} data-motion-near>
                      <div id={feature.kind === "ambient" ? "ambientCard" : feature.kind === "timer" ? "cruelCard" : undefined} className="feature-card-surface glass-card" data-feature-id={feature.id} data-hover-target>
                        {feature.kind === "ambient" ? (
                          <><div className="ambient-card-copy"><h3>{feature.title}</h3><p>{feature.description}</p></div><AmbientPlayer tracks={ambientTracks} /></>
                        ) : (
                          <><h3>{feature.title}</h3><p>{feature.description}</p></>
                        )}
                        {feature.kind === "timer" && <CruelStopwatch />}
                      </div>
                    </article>
                  );
                })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="download-section" id="download" data-motion-scene="download" data-motion-near>
          <div className="download-bg">
            <div className="download-bg-text section-bg-text" data-parallax-text>
              <div className="download-bg-label section-bg-label">Focus is a choice</div>
              <span className="title-ink title-ink--download">DOWNLOAD</span>
            </div>
            <ResponsivePicture
              variants={imageAssets.statues.download.variants}
              className="download-bg-img section-bg-img"
              alt="Download"
              sizes="(max-width: 768px) 132vw, 40vw"
              parallaxVisual
            />
          </div>
          <div className="download-content">
            <DownloadPlanSelector freePlan={freeDownloadPlan} initialCatalog={initialCatalog} />
          </div>
        </section>

        <section className="support-section" id="support" data-motion-scene="support" data-motion-near>
          <div className="support-bg">
            <div className="support-bg-text section-bg-text" data-parallax-text><div className="support-bg-label section-bg-label">For those who want to give more</div><span className="title-ink title-ink--support">SUPPORT</span></div>
            <ResponsivePicture
              variants={imageAssets.statues.support.variants}
              className="support-bg-img section-bg-img"
              alt="Support"
              sizes="(max-width: 768px) 158vw, 55vw"
              parallaxVisual
            />
          </div>
          <div className="support-content">
            <div className="support-cards">
              {supportMethods.map((method) => (
                <article key={method.id} className="support-card glass-card" data-hover-target>
                  <div className={`support-card-icon ${method.id === "card" ? "rub" : "btc"}`}>{method.symbol}</div>
                  <h3 className="support-card-title">{method.title}</h3><p className="support-card-sub">{method.subtitle}</p>
                  {method.id === "card" ? <a href="https://app.lava.top/1520067993?tabId=donate" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Donate via lava.top <ExternalLink className="btn-external-icon" /></a> : <button className="btn btn-outline" type="button" data-open-modal="crypto">View Addresses</button>}
                </article>
              ))}
            </div>
          </div>
          <Link className="support-version support-version--legal" href="/privacy/">Privacy policy</Link>
          <a className="support-version" href="/version.json" aria-label={`GOD Mode build information, ${APP_VERSION_LABEL}`}>{APP_VERSION_LABEL}</a>
        </section>
      </main>

      <ModalSystem />
      <MotionRuntime />
    </>
  );
}
