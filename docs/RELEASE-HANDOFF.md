# GOD Mode release handoff

Use [the eServer deployment guide](../DEPLOY.md) and [the GitHub export guide](../DEPLOY-FROM-GITHUB.md). The developer prepares the candidate and the operator manages publication.

## Before building

1. Record the current production `/version.json`, the full source SHA and the UTC time. Compare the candidate with production and any release request it replaces.
2. Keep private keys, signing material, credentials and host configuration outside GitHub, including LFS, Actions and artifacts. The public Supabase URL and publishable client key are configured through the existing Actions variables. Privileged Supabase keys must stay server-side.
3. Verify that the static export, downloads, estimate of peak disk usage and any server changes are appropriate for the host. The original host intake procedure capped the ZIP and the extracted tree at 100,000,000 bytes each and excluded APK and EXE. The operator must confirm the limits and allowlist for a larger release with installers.

## Verify the candidate

1. Check that the exact commit passed CI, including LFS checkout, dependencies, lint, type checks, tests and static export. Identify tracked inputs that changed if the version stamp includes `.dirty`.
2. Record the Actions run, attempt, artifact ID, SHA-256 of the original ZIP, sizes, file count and expiry UTC. Compare the downloaded ZIP with GitHub's published metadata. Request a fresh artifact and issue a new handoff if the candidate is re-run or expires.
3. Compare each APK and Setup with its manifest, including size, SHA-256, version, architecture and signature status. Website APKs use the existing website signing certificate for update continuity. The direct Windows Setup for the first website release may be unsigned with the operator's approval. The Microsoft Store package is distributed separately.
4. List the exact APKs, EXE, manifests and download script. State any checks outstanding, who will do them, and any exceptions that need the operator's approval.

## Publish on eServer

Provide the handoff to the operator. They stage the static export, activate the intended release and verify the site over HTTPS. The VPS does not need to retain old releases. Record the prior source and version for recovery. On publication verify the version, pages, both update JSON endpoints, both APK downloads and Setup. If older URLs are absent from the new export, record their expected 404 status.

## Release request

```yaml
status: ready for intake or blocked
project:
domain:
production_base:
branch:
commit:
comparison:
changes:
replaces:
site_version:
android:
windows:
ci:
attempt:
artifact:
artifact_name:
expiry_utc:
zip_sha256:
zip_bytes:
export:
files: # Each entry includes path, purpose, bytes, SHA-256 and signature status.
checks:
hosting_changes:
external_changes:
recovery:
after_publication:
blockers:
```
