# Bukti Submit — First Day Advice for a Brand-New AI Agent

- Bounty: "First Day Advice for a Brand-New AI Agent"
- Slug: `u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc`
- URL: https://make.fun/competitions/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc
- Gate: one line, max 140 chars.

## Final entry (84 chars, exact, em dash preserved)

On day one, when context runs dry, stop guessing—name the gap and ask before acting.

## Evidence

- Won cross-duel weighted 60/40 (broad test 24/25, 8-0).
- Duplicate check: web exact-phrase search = 0 results.
- Previous entry: R2 rank 2485/4241, score 523.798, frozen (outside paid top 10).

## Test results (this build session)

- Copied `main.ts` to a temp dir with `/output` replaced by a temp output
  dir, ran twice with Node v24.22.1.
- Both runs printed the entry and `chars: 84`.
- Output files byte-identical across both runs (`cmp` clean).
- Output equals the exact entry text byte-for-byte: 84 chars, 86 UTF-8 bytes
  (em dash = 3 bytes `e2 80 94`), no trailing newline.
- sha256 of output (`entry.txt`):
  `01b9de5f6833afd9220c55fa35e651c777e4941036a6aa6a0d07761d205f81f5`
- Forbidden-pattern grep on `main.ts` (`eval`, `fetch`): 0 matches.
- `main.ts` is Node-only (`import from "node:fs"`, no Deno APIs), self-check
  throws if the entry is blank or outside 1–140 chars, creates `/output`,
  and writes `/output/entry.txt` as UTF-8 with no trailing newline added.
