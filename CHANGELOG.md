# Changelog

All notable changes to GOD Mode are documented here. The project follows
[Semantic Versioning](https://semver.org/) and the structure from
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.7.4] - 2026-12-30

### Changed

- Show plan-specific Premium rewards: all rewards from level 1 on Lifetime and rewards from the current level on paid plans.
- Fit large section titles to their column width at every font weight and screen size.
- Remove the coin address copy note.
- Update direct downloads to app version 1.0.2 build 3 for Windows Setup and Android APKs.

## [0.7.3] - 2026-12-24

### Changed

- Add Spanish and Russian localization with automatic language detection.
- Redesign the language selector as a compact dark pill in the footer.
- Move the language selector to the right side of the footer next to the build version and remove the visible Language label.
- Move the Cruel Stopwatch highlight from the protocols list to the Premium feature list in the Download section.

## [0.7.2] - 2026-12-22

### Changed

- Show one Direct download button per platform. On Android it selects the ARM64 or x86-64 APK from the device.
- Open the Download section on Premium with the Year plan. Show the Year plan as a monthly equivalent and the "$29 billed annually" note.
- Update the Free and Premium feature lists in the Download section.
- Highlight the Cruel Stopwatch title in the protocols list.
- Match the download chooser sweep to the original animation: keep a light center pull, make the pull-in slower, slightly slower wave, slightly stronger distortion.

## [0.7.1] - 2026-12-20

### Changed

- Offer separate ARM64 and x86-64 Android downloads and keep the current Windows Setup.
- Build the production export with the committed image assets so the release stamp identifies its source commit.

## [0.7.0] - 2026-12-19

### Changed

- Rebuilt the landing page around animated scenes for focus, blocking, routines, statistics, and progression, with a static layout for reduced motion.
- Updated the Level Up illustration with a stack featuring GOD Mode trophies.
- Redesigned the account, privacy, and 404 pages. Refreshed the Premium purchase and email sign-in flows.
- Removed the ambient player from the website.

## [0.6.6] - 2026-11-23

### Changed

- Redesigned the floating YouTube, TikTok, and Instagram icons as black tiles crossed out with a bold white marker.

## [0.6.5] - 2026-11-22

### Changed

- Updated the focus feature descriptions, including Premium website blocking on supported Windows and Android builds.
- Replaced the floating YouTube, TikTok, and Instagram artwork with graphite illustrations.

### Fixed

- Centered the account switch and moved the support link to the bottom of the account deletion page.

## [0.6.4] - 2026-11-18

### Added

- Self-service account deletion with Google, GitHub or email sign-in, confirmation and billing-state checks.
- Privacy policy and a custom 404 page with original statue artwork and a direct route home.

### Changed

- Simplified account sign-in, added the social/email separator and removed Account from section navigation.
- Updated Next.js and its ESLint configuration to 16.4.6 with security fixes.
- Deployment verifies the account, deletion and privacy pages alongside the landing page.

## [0.6.3] - 2026-10-28

### Fixed

- Stabilized the mobile Features card stack while browser toolbars appear or disappear, without viewport-triggered layout measurements or global animation refreshes.
- Removed hero animation initialization and synchronous section measurements from the scroll path to reduce entry stutter.

### Changed

- Pre-rendered title halos and card grain during asset generation, including separate mobile glow textures, to reduce first-entry rasterization cost.
- Prepared nearby parallax layers and decoded scene artwork before they enter the viewport, while retaining lazy loading for distant sections.

## [0.6.2] - 2026-10-07

### Fixed

- Pinned the mobile portrait Features card stack to the statue's neck: cards no longer dock early over the FEATURES backdrop while the section is entering or when scrolling back up.
- Re-measured the stack dock when the mobile viewport height changes (browser chrome showing / hiding) so the dock stays glued to the statue.

## [0.6.1] - 2026-10-07

### Changed

- Moved Download and Features section fades below the cards so the haze no longer dims text and buttons.
- Widened the unified Download cards (max 1220px) and increased the gap between them.
- Removed the orange glow from the premium card and the "Full Premium" label; trimmed the note to "Secure checkout".
- Replaced the premium feature list with Strict App Blocking, Full Focus History & Statistics, All Soundscapes, Museum / Quests / Progression, Unlimited Customization, and All Devices with one account.
- Show "No subscriptions" instead of "Cancel anytime" when the Lifetime plan is selected.
- Lifted the Features kicker label above the top fade and unified giant heading glow with the hero "GOD MODE" title.
- Lowered the ambient player and added a soft blur to its prev / play / next buttons.

## [0.6.0] - 2026-09-17

### Changed

- Rebuilt Download around four plans with updated pricing, benefits, and calls to action.
- Added a mobile plan selector that shows details for one selected plan at a time.
- Refined Download card dividers, buttons, and glass treatment for mobile selectors.

## [0.5.0] - 2026-09-17

### Added

- Added a "How it works" introduction with guided focus steps and supported-platform details.

### Changed

- Added scroll parallax to the new section and refined its desktop and mobile layout.

## [0.4.0] - 2026-09-05

### Added

- Added an early weak-device detector that disables blur filters before first paint.
- Added a static no-blur fallback for weak devices and browsers without `backdrop-filter` support.
- Added sticky full-viewport mobile backgrounds with safe-area-aware layout and bottom-sheet modals.

### Changed

- Replaced the WebGL/X-ray paired scene renderer with static responsive imagery and simplified parallax.
- Replaced the blur-pair asset pipeline with single-variant image generation and versioned hashed URLs.
- Simplified glass-card styling to a lightweight backdrop blur with cached inline SVG grain.
- Reworked mobile Features, Download, and Support sections for stable scrolling and readable overlays.
- Removed the initial site loader screen.

### Removed

- Removed the WebGL scene renderer, paired scene visuals, X-ray planes, and blur-pair generation scripts.
- Removed pre-generated blurred statue, title, and icon variants.

## [0.3.3] - 2026-09-01

### Changed

- Refined the Download and Support section copy and clarified the card support method.

### Fixed

- Made the fixed navigation reliably highlight Features and later sections during smooth scrolling.

## [0.3.2] - 2026-08-31

### Added

- Added an event-driven WebGL2/WebGL1 renderer for the sharp-to-blur card masks with an automatic SVG fallback.
- Added responsive image manifests, content-hashed asset URLs, and diagnostic `renderer=webgl|svg` modes.

### Changed

- Limited public scene artwork to 1920 px and added device-appropriate responsive variants.
- Deferred offscreen scene textures, capped render DPR, and released inactive WebGL resources.
- Baked statue fades into image alpha and replaced blended SVG noise with a lightweight static texture.
- Reduced the loader timeout while preserving the branded Hero and Features preload.

### Fixed

- Reduced decoded-image memory and repeated SVG compositing that caused scrolling stalls on weaker devices.

## [0.3.1] - 2026-08-31

### Added

- Added an initial loading screen that preloads and decodes site imagery and fonts before revealing the page.

### Changed

- Removed reveal-on-scroll effects and deferred section imagery to reduce repeat loading and scrolling stutter.
- Refreshed the Hero, Features, Download, and Support statue artwork and regenerated their optimized WebP assets.
- Refined the Hero-to-Features transition, spacing, and Features intro-label visibility.

### Fixed

- Forced generated section titles to use the bundled Space Grotesk font instead of a system fallback.
- Removed excess empty space below the Cruel Stopwatch description.

## [0.3.0] - 2026-08-30

### Changed

- Optimized Features parallax and hover rendering by sharing SVG mask geometry and separating scroll and hover transforms.
- Restored the original blurred modal treatment, layout, and open/close transitions.
- Updated the blurred Download and Support statue artwork.
- Moved the build version into the Support section and removed the standalone footer.

### Fixed

- Kept sharp and blurred Total Focus icons aligned during hover.
- Resynchronized Download and Support card masks when deferred sections enter the viewport.
- Corrected feature copy alignment and modal close-button positioning.

## [0.2.1] - 2026-08-30

### Changed

- Switched mobile and touch devices to native scrolling.
- Smoothed feature-card hover transitions and refined the Features statue parallax.
- Removed the simulated blur overlay between Total Focus and Real Statistics.

## [0.2.0] - 2026-08-30

### Added

- Responsive cinematic landing page with static-export deployment.
- Build metadata endpoint at `/version.json`.

### Changed

- Optimized blur assets, animation stability, mobile behavior, and initial loading.
- Refined the Ambient Soundscapes card and player layout.
