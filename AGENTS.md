<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# GOD Mode project rules

- Production serves the static export over HTTPS from eServer. Preserve `output: "export"`, `trailingSlash: true`, and `images.unoptimized: true`.
- Before changing Next.js code or configuration, read the relevant installed guide in `node_modules/next/dist/docs/`.
- Run `corepack pnpm lint`, `corepack pnpm typecheck`, and `corepack pnpm build` before release.
- When preparing a website release, use the requested version if one is given. Otherwise choose the next SemVer version automatically from `package.json`: patch for fixes, copy, or visual polish, minor for new features or a substantial redesign, and major for a breaking change. Update `package.json` and add the matching `CHANGELOG.md` entry before running the release checks. The build generates `public/version.json` from `package.json`.
- Keep `.github/workflows/ci.yml` aligned with the Node and pnpm versions in `package.json`; CI must pass before production deployment.
- Before preparing a release, read `docs/RELEASE-HANDOFF.md`, `DEPLOY.md`, and `DEPLOY-FROM-GITHUB.md`. Compare with the live release, verify the exact candidate, and prepare the release request. The hosting operator manages publication.
- Never commit or print `deploy/credentials.ps1`, `.env*`, `deploy/deploy.log`, or `deploy/tools/`.
- A deploy is an external production change. Run it only when the user explicitly requests deployment.
