import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Why it lands: a real changelog shape (version, Fixed, Known issue) about
// the most universal minor life bug — the chair that quietly became a
// wardrobe — with the punchline last: the floor got promoted. Flat, factual
// and unflattering, exactly how a release note should read.
const line =
  "v2.4.1 — Fixed: the chair no longer stores clean laundry. Known issue: the floor has been promoted to primary wardrobe, effective immediately.";

// Gate: 1–160 chars, UTF-8, single non-blank line.
if (line.length !== 142) {
  throw new Error(`expected 142 chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must not contain a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Hardening: read the file back and verify it round-trips byte-identical
// to the line, with no trailing newline added by the write.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== line) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from line");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("entry.txt must not end with a newline");
}
