# Prepare the GitHub export

1. Set the version and changelog per [AGENTS.md](AGENTS.md). If source artwork
   changes, regenerate and commit derived assets with `corepack pnpm assets:images`.
2. Let [CI](.github/workflows/ci.yml) build the exact release commit with LFS.
   Download its `god-mode-static-<commit-sha>` and verify the original ZIP size
   and SHA-256 against GitHub metadata. A rerun or replacement gets a new
   artifact ID and handoff.
3. In the ZIP, check `version.json`, the static pages and their resources.
   Compare `updates/v1/android.json`, `updates/v1/windows-setup.json` and the
   links in `landing/js/app.js` with every delivered installer. Check sizes,
   hashes, versions, architecture and signature status.
4. Send [the completed handoff](docs/RELEASE-HANDOFF.md) to the operator.
   [DEPLOY.md](DEPLOY.md) covers staging, switching and checks over HTTPS.
