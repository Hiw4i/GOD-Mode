# Publish GOD Mode on eServer

1. Get the live Nginx root, switching method and recovery procedure from the
   operator. Use [the verified GitHub export](DEPLOY-FROM-GITHUB.md) and
   [the release handoff](docs/RELEASE-HANDOFF.md).
2. Stage the extracted site, keeping the ZIP and credentials outside the
   public root. Switch atomically where supported. The operator may remove the
   previous directory after switching. Recover it from the source recorded in
   the handoff if needed.
3. Check HTTPS on `godmode.zone` and the path-preserving `www` redirect.
   Compare `/version.json` with the artifact. Open the landing, account,
   account deletion and privacy pages. Check custom HTTP 404, assets, update
   manifests and downloads. Compare installer bytes and SHA-256 with the handoff and check the landing download buttons.
   Verify the Premium catalog, Google and GitHub
   redirects, email OTP and, when authorized, the payment-to-entitlement flow.

## Site configuration

- Use the public build variables from [CI](.github/workflows/ci.yml) when
  reproducing the export. Keep privileged Supabase and lava.top credentials
  in Edge Function secrets.
- In Supabase, allow `https://godmode.zone/account/` alongside existing app and
  staging callbacks. Enable Google and GitHub. Include `{{ .Token }}` in the
  Magic Link and Confirm Signup templates while preserving app links.
- Configure `premium` for the canonical HTTPS origin. Confirm that the catalog
  reports `checkout_enabled: true` before announcing sales. Keep
  `lava-webhook` and `premium-maintenance` active. If checkout is unavailable,
  use the app repository's `docs/premium-billing.md`.

DNS and mail changes are separate from site releases. For DNS migration,
copy the zone, check the new authoritative servers and DNSSEC/DS, and keep the
previous zone through cache expiry. For mail migration, retain required
messages and forwarding, apply the new provider's MX and authentication
records, and verify inbound and outbound delivery before retiring the old service.
