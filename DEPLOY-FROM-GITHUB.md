# Deploying GOD Mode from GitHub

Use the exact commit and Actions artifact named in the [release handoff](docs/RELEASE-HANDOFF.md). eServer serves the static export for godmode.zone. The old Majordomo deployment script is for reference.

## Get the export

- Download `god-mode-static-<commit-sha>` from the exact successful Actions run in the handoff. Compare the ZIP size and SHA-256 before extraction.
- CI checks out Git LFS and uploads the contents of `out/`. If a replacement export is needed, request a new CI artifact and record its ID and hash.
- Publish only the extracted static files. Keep the delivery ZIP outside the public directory.

## Distribution files

- `updates/v1/android.json` lists the ARM64 (`arm64-v8a`) and x86-64 (`x86_64`) APKs. The top-level fields refer to the ARM64 APK for clients reading the original manifest format.
- `updates/v1/windows-setup.json` identifies the current Windows Setup.
- `landing/js/app.js` contains the download links. Verify each file against the corresponding manifest and handoff.

## Publish and verify

Follow [the eServer guide](DEPLOY.md) for staging and switching. After publishing, check the deployed version, both JSON endpoints and the three direct downloads. Compare the body sizes and SHA-256 values with the release request, including the ABI-specific buttons on the landing page.
