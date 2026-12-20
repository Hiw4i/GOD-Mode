# Deploying GOD Mode from GitHub

The production host is eServer. The old Majordomo FTPS host in `deploy/` no longer responds. This file is for whoever has GitHub access but no access to the local machine.

## Where the files are

- Source and update manifests: this repository, branch `main`.
- Release installers: `public/updates/v1/` in this repository, stored with **Git LFS** (`.gitattributes`). A plain web view may show pointer files; clone with LFS to get the real binaries.
- CI publishes the full static export as artifact `god-mode-static-<commit-sha>` (`.github/workflows/ci.yml`, checkout has `lfs: true`).

## What to publish

Deploy the contents of the static export `out/` (or the CI artifact) to the active document root of `godmode.zone`. The export already includes:

```
updates/v1/android.json
updates/v1/god-mode-1.0.1-1.apk
updates/v1/god-mode-1.0.1-1-arm64-v8a.apk
updates/v1/god-mode-1.0.1-1-x86_64.apk
updates/v1/windows-setup.json
updates/v1/god-mode-1.0.1-1-setup.exe
landing/js/app.js            # download links filled in
```

Keep the previous release for rollback. If the host supports a release directory with an atomic switch, use it.

## Local clone with real binaries

```powershell
git lfs install
git clone https://github.com/Hiw4i/GOD-Mode.git
cd GOD-Mode
git lfs pull
corepack pnpm install --frozen-lockfile
corepack pnpm build
```

Then upload the contents of `out/`, not the repository root, `.next/`, credentials or local tools.

## Verify after publishing

- `https://godmode.zone/updates/v1/android.json` — HTTP 200.
- `https://godmode.zone/updates/v1/windows-setup.json` — HTTP 200.
- Download `god-mode-1.0.1-1.apk` and `god-mode-1.0.1-1-setup.exe` and compare their SHA-256 with the values in the manifests.
- The landing page download buttons must point to those files.
