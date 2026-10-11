# Untrace Desktop

Download page for the Untrace desktop app on macOS, Windows and Linux.

**Download:** [latest release](https://github.com/untracenetwork/untrace-desktop/releases/latest)

| System | File |
|---|---|
| macOS (Apple silicon + Intel) | `untrace-drive-<version>.dmg` |
| Windows 10/11 | `untrace-drive-<version>-x86_64.msi` |
| Linux (Debian, Ubuntu) | `untrace-drive_<version>_amd64.deb` |

The app encrypts your files on your computer before anything leaves it.
Each file is stored across 6 independent regions; any 3 recover it.

## Check your download

Every release has `SHA256SUMS` and `SHA256SUMS.sig`, signed with Untrace
release key `86DD345E80D572CF` ([public key](docs/VERIFY.md)).

```bash
sha256sum -c SHA256SUMS --ignore-missing
```

Full steps: [docs/VERIFY.md](docs/VERIFY.md).

## What is in this repo

Only this page, docs and the signed builds attached to each release. The app
is built from Untrace's private source; no source code is published here.

## Help

Bugs and ideas: open an issue. Security reports: contact@untrace.network.

## Licence

The documentation in this repo is Apache-2.0. The app binaries are licensed by
Untrace Network under their own terms (see the licence shipped with the app).
