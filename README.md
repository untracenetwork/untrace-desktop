# Untrace Desktop

The Untrace app for macOS, Windows and Linux.

This repo is a **thin client**. It holds no encryption, splitting or rebuild
code. All of that lives in the Untrace core, which ships as a compiled, signed
binary and is licensed separately.

## How the core gets in

1. `core.lock` pins the core version and the SHA-256 of each binary.
2. `node scripts/fetch-core.mjs <target>` downloads the binaries, checks each digest against
   `core.lock`, and checks the minisign signature (key `86DD345E80D572CF`).
   Anything that does not match is refused.

## Status

Placeholder. The desktop app code is published here once it talks to the core
only through the signed binary. Until then, download the app from
https://untrace.network.

## Licence

Apache-2.0 for this repo. The Untrace core binary is licensed separately.

This repo is published from Untrace's private source as one commit per release.
Open an issue for bugs or ideas.
