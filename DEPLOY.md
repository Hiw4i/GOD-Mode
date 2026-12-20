# Production deployment for godmode.zone

[eServer](https://www.eserver.ru/) serves the production Next.js static export. The canonical site is [godmode.zone](https://godmode.zone/). HTTPS on `www.godmode.zone` redirects to the canonical site and preserves the path.

Follow [the release handoff](docs/RELEASE-HANDOFF.md) when preparing an export for the operator.

## Build the release

Set the release version in `package.json` and add the matching entry to `CHANGELOG.md`. If the release request gives no version, increment the current version using the rules in `AGENTS.md`. The build stamps `version.json` from `package.json` and the commit SHA. It uses the committed derived image assets. When changing source artwork, run `corepack pnpm assets:images` and commit the regenerated assets and manifest.

GitHub Actions runs lint, TypeScript checks, the Premium model tests and the production build. Use the successful run for the exact commit being released. The workflow publishes the contents of `out/` as `god-mode-static-<commit-sha>`.

For a local build, run:

```powershell
corepack pnpm lint
corepack pnpm typecheck
node --test scripts/premium-model.test.mjs
corepack pnpm build
```

Set `NEXT_PUBLIC_SITE_URL` to `https://godmode.zone` and set the two public Supabase variables before building. Verify that the export contains `index.html`, `404.html`, `account/index.html`, `delete-account/index.html`, `privacy/index.html` and `version.json`.

## Publish on eServer

The eServer account, deployment method and active nginx document root still need to be recorded from the authorized server or hosting panel. Identify the existing release and rollback mechanism there before uploading. The Docker configuration in this repository provides a local preview.

1. Record the live `/version.json` and identify its original source or build for recovery.
2. Stage the verified CI export using the existing eServer deployment method. Upload only the static export. Keep credentials and server configuration outside the artifact.
3. Activate the staged release. Use an atomic switch if the host supports it. The operator can remove the displaced copy after switching. The VPS does not need to retain previous releases.
4. Verify the release over HTTPS. If recovery is required after cleanup, rebuild or retrieve the previous export from its recorded source.

Confirm that:

- `/version.json` on production matches the staged export.
- `/`, `/account/`, `/delete-account/` and `/privacy/` return the expected pages.
- A nonexistent URL returns HTTP 404 with the site's custom 404 page.
- JavaScript and images referenced by the new release load. The Premium catalog shows the expected plans and prices.
- Google and GitHub sign-in return to `/account/`. An existing account can also sign in with the emailed one-time code.
- With checkout enabled and payment testing authorized, a test account can select a plan, reach lava.top, return to `/account/` and see the Premium entitlement after the provider confirms payment.
- Both hostnames have valid TLS and the `www` redirect preserves the path.

The legacy `deploy/deploy.ps1` targets the former Majordomo FTPS host and switches an Apache `.htaccess` pointer. It is retained for reference.

## Premium account configuration

Set `NEXT_PUBLIC_SUPABASE_URL` to the HTTPS URL of the Supabase project used by GOD Mode and set `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to its publishable key. Set both in the build environment or GitHub Actions variables. Next.js embeds them at build time. Keep lava.top credentials and the Supabase secret key in Edge Function secrets.

Allow the exact redirect `https://godmode.zone/account/` in Supabase Authentication. Preserve the app's existing callback and any explicit staging origins. Enable the Google and GitHub providers used by the site. Include `{{ .Token }}` in both the Magic Link and Confirm Signup email templates so returning and new users receive a code. Preserve any existing app links in those templates. See the [Supabase redirect guide](https://supabase.com/docs/guides/auth/redirect-urls) and [email OTP guide](https://supabase.com/docs/guides/auth/auth-email-passwordless).

Keep the `premium` Edge Function configured for the canonical HTTPS origin. Confirm that the production catalog reports `checkout_enabled: true` before announcing purchases. If it reports `false`, have the billing operator verify the existing lava.top setup and complete the payment acceptance steps in the app repository's `docs/premium-billing.md` before enabling production checkout. Keep the `lava-webhook` and `premium-maintenance` functions running for payment confirmation and reconciliation.

## DNS and mail

Public records observed on 20 November 2026:

| Record | Observed value |
| --- | --- |
| `godmode.zone` A | `185.105.108.81` (eServer) |
| `www.godmode.zone` A | `185.105.108.81` (eServer) |
| `godmode.zone` NS | `ns.majordomo.ru`, `ns2.majordomo.ru`, `ns3.majordomo.ru`, `ns4.majordomo.ru` |
| `godmode.zone` MX | Priority `10`, `mmxs.majordomo.ru` |
| `godmode.zone` TXT | SPF record present |

Website releases use the existing web records. Moving DNS delegation or mail delivery is a separate change. The site's public support address is `support.godmode@gmail.com`. The domain's MX record controls incoming mail only for addresses ending in `@godmode.zone`.

For the DNS cutover, export the full zone from the current control panel. Copy all records to the destination DNS provider, including subdomains, TXT records and service verification records. Check the new zone directly against each assigned authoritative server. Check the registry's DNSSEC/DS configuration before switching delegation at the registrar. Keep the former zone available while cached records expire.

For the mail cutover, confirm the destination mail service, recreate the mailboxes and forwarding rules in use, and copy any mail the owner needs to keep. Use the destination provider's assigned MX and mail authentication records. Verify inbound delivery and outbound authentication before retiring the former service. Compare the final records with the authoritative zone after the change.
