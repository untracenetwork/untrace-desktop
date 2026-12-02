# Verify an Untrace desktop download

Each release has `SHA256SUMS` (the SHA-256 of every file) and `SHA256SUMS.sig`
(a minisign signature over it, made with the Untrace release key).

Untrace release public key (minisign, key id `86DD345E80D572CF`):

```
untrusted comment: minisign public key: 86DD345E80D572CF
RWTPctWAXjTdht6WeopZ+XfK1eaIgDOPNgXIHpw0P5+WPpF1XvAUlItq
```

## 1. Check the file you downloaded

```bash
sha256sum -c SHA256SUMS --ignore-missing      # Linux
shasum -a 256 -c SHA256SUMS --ignore-missing  # macOS
```

Windows (PowerShell): `Get-FileHash .\untrace-drive-<version>-x86_64.msi` and
compare with the line in `SHA256SUMS`.

## 2. Check that SHA256SUMS came from Untrace

`SHA256SUMS.sig` is base64-wrapped minisign (the Tauri updater format). With
Node 20+, from a clone of this repo:

```bash
node scripts/verify-release.mjs SHA256SUMS SHA256SUMS.sig
```

It prints `ok` and the signed version, or exits with an error.

## 3. Root signature (when the release has `SHA256SUMS.r1`)

Newer releases can also carry `SHA256SUMS.r1`: a root signature over
`SHA256SUMS` made of three signatures (Ed25519, ML-DSA-87 and
SLH-DSA-SHA2-256s) that must all verify. The desktop app checks it before it
installs an update, once its build lists a root key. Untrace publishes the
public root key and the `untrace-root verify` tool with the release that
turns it on.

The macOS app is also signed and notarized by Apple when Apple signing is set
up for the release; Windows installers are Authenticode-signed when that
certificate is set up. Each release note says which signatures it carries.
