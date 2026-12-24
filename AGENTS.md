<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# GOD Mode project rules

- Read the installed Next.js guide before changing framework code. Preserve the static-export settings in `next.config.ts`.
- Prefer the newest stable dependency version compatible with the supported platforms, Node and peer dependencies. Review required migrations and verify affected behavior.
- Put changing values in the manifest, workflow or configuration that controls them. Link to it from the docs and keep each rule in one place. Date audit records.
- For a site release, update `package.json` and `CHANGELOG.md` together. Use the requested version, or apply SemVer if none was specified. Follow the [GitHub export guide](DEPLOY-FROM-GITHUB.md) and [handoff](docs/RELEASE-HANDOFF.md).
- Explain conflicts with the operator audit and follow the GOD Mode owner's decision. The operator manages production. Publish only with the user's authorization.
- Keep credentials, deployment logs and local tools out of Git and public artifacts. Never print secrets.
