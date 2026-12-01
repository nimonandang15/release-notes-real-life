# AGENT.md — release-notes-real-life

Build notes for the Makefun "Release Notes From Real Life" entry (u-mgwals-release-notes-from-real-life-d5b2f040).

- `main.ts` is the whole program: it asserts the line is exactly 142 characters with no newline, creates `/output`, and writes the line to `/output/entry.txt` with no trailing newline.
- Node 22 runs TypeScript as-is; no build step, no dependencies, no network.
- Verify with `node main.ts`, then byte-check `/output/entry.txt` (`wc -c` should read 144 — 142 chars, with the em dash counting 2 bytes in UTF-8).
