#!/usr/bin/env node
// Verify SHA256SUMS against its minisign signature (Untrace release key
// 86DD345E80D572CF). Usage: node scripts/verify-release.mjs SHA256SUMS SHA256SUMS.sig
import { createHash, createPublicKey, verify } from "node:crypto";
import { readFileSync } from "node:fs";

const PUB = "RWTPctWAXjTdht6WeopZ+XfK1eaIgDOPNgXIHpw0P5+WPpF1XvAUlItq";
const [file, sigFile] = process.argv.slice(2);
if (!file || !sigFile) { console.error("usage: verify-release.mjs FILE FILE.sig"); process.exit(2); }

const pk = Buffer.from(PUB, "base64");
const lines = Buffer.from(readFileSync(sigFile, "utf8").trim(), "base64").toString().split("\n");
const sig = Buffer.from(lines[1], "base64");
const trusted = lines[2].slice("trusted comment: ".length);
const glob = Buffer.from(lines[3], "base64");
if (sig.subarray(0, 2).toString() !== "ED" || !sig.subarray(2, 10).equals(pk.subarray(2, 10))) {
  console.error("signature is not from key 86DD345E80D572CF"); process.exit(1);
}
const key = createPublicKey({
  key: Buffer.concat([Buffer.from("302a300506032b6570032100", "hex"), pk.subarray(10)]),
  format: "der", type: "spki",
});
const h = createHash("blake2b512").update(readFileSync(file)).digest();
const ok = verify(null, h, key, sig.subarray(10)) &&
  verify(null, Buffer.concat([sig.subarray(10), Buffer.from(trusted)]), key, glob);
if (!ok) { console.error("BAD signature for " + file); process.exit(1); }
console.log("ok", file, "|", trusted);
