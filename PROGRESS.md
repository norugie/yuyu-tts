# PROGRESS — log

What's done, what broke, what's next. Newest entry first.

## 2026-12-18 — T4: attachments and stickers are announced

**Done**
- New `src/text/attachments.ts`, used by `src/discord/messages.ts`; `README.md` and `ARCHITECTURE.md` updated.
- Checked against the installed discord.js 14.27.0 source: `Attachment.contentType`, `Attachment.spoiler`, `Message.stickers`.
- `npm test`: 214/214 pass (16 new). `npm run typecheck`: clean.

**Not checked**
- Not tried in Discord.

**Next (all for Youmu, one rebuild covers them)**
- T1: voice dependency report lists a DAVE library inside the container.
- T2: run `/status` before and after `/join`, then tick its boxes in `PRD.md`.
- T3: paste a few link forms.
- T4: send an image, a spoiler image, a GIF and a sticker.

## 2026-12-18 — T3: links are never spelled out

**Done**
- New link rules in `src/text/normalize.ts`; `ARCHITECTURE.md` updated.
- Addresses without `http` or `www` are recognised only with a path and a common ending (`.com`, `.net`, `.gg` and so on; the list is `TLDS` in `normalize.ts`).
- Punctuation after a link is now kept (before, it was swallowed with the address).
- `npm test`: 198/198 pass (29 new rows; 16 of them failed before the change). `npm run typecheck`: clean.

**Noticed, not changed**
- A shouted message with a link is not lowercased ("LOOK AT THIS link"), because "link" is lowercase. The old rule did the same.

**Not checked**
- Not tried in Discord.

**Next**
- T4 (attachments and stickers).

## 2026-12-18 — T2: `/status` command

**Done**
- Added `src/discord/commands/status.ts`; `BotContext` now carries the Kokoro health check.
- Updated `README.md` and `ARCHITECTURE.md`.
- `npm test`: 169/169 pass (4 new). `npm run typecheck`: clean.

**Not checked**
- `/status` has not been run in Discord.

**Next**
- Youmu, when convenient: the container check for T1, then `/status` in Discord (checks for both tasks need one rebuild). The `PRD.md` boxes for T2 stay unticked until then.
- Then T3 (links).

## 2026-12-18 — T1: voice tooling cleanup and `ws` fix

**Done**
- Removed `spikes/`, `evals/`, `config/phrases.txt`, `tests/spikes/` and the `render` script, plus their references. This replaces the open point in the entry below.
- Updated `ws` 8.22.1 → 8.23.4 (lockfile only) with `npm audit fix`.
- `npm test`: 165/165 pass (5 fewer tests than before: the removed render helper tests). `npm run typecheck`: clean. `npm audit`: 0 vulnerabilities.
- `generateDependencyReport()` on this machine lists `@snazzah/davey` 0.1.12.

**Not checked**
- The bot image was not built (no Docker in this WSL distro), so the dependency report has not been checked in the container. `npm run test:int` was not run (no ffmpeg here).

**Next**
- Youmu: `docker compose up -d --build`, then look for the DAVE library in the "voice dependency report" log line.
- Then T2 (`/status`).

## 2026-12-18 — T1: remove the leftover voice eval (not finished)

**Done**
- Removed `tests/evals/ratings.test.ts`, the `eval:voices` script and `evals` from `tsconfig.json`.
- Rewrote `evals/voice-quality/README.md` to cover rendering only; updated `ARCHITECTURE.md` and the `config/phrases.txt` comment.
- `npm test`: 170/170 pass (before: 170/171). `npm run typecheck`: clean (before: 1 error).

**Open**
- `spikes/render-presets.ts` still writes `ratings-template.csv` and tells you to fill in ratings. The T1 criteria say no file mentions rating clips, but also that the render script is out of scope. Waiting on Youmu.

**Next**
- Settle the point above, then T2 (`/status`).

## 2026-12-18 — Planning docs set up

**Done**
- Added `PRD.md`, `TASKS.md` and `PROGRESS.md`, and the task loop to `CLAUDE.md`.
- Listed the three new files in the folder structure in `ARCHITECTURE.md`.
- Starting point (from `README.md` and git history): the bot is built and has been used in real conversations.

**Broken**
- `tests/evals/ratings.test.ts` fails with `ERR_MODULE_NOT_FOUND`: `evals/voice-quality/ratings.ts` is not in git. `npm run eval:voices` points to `summarize.ts`, which is also missing. The `evals/**` rule in `.gitignore` ignores both, although `ARCHITECTURE.md` lists these scripts as part of the repo. Not fixed; waiting on Youmu.

**Found**
- The eval data was deleted on purpose.
- Links today: `https://…` is spoken as "link"; `example.com/…` and `www.…` are read in full; `[label](https://…)` is spoken as `[label](link`.
- Attachments and stickers are ignored: only the message text is read.

**Next**
- Youmu: approve or correct the draft tasks T1–T4 in `TASKS.md` and `PRD.md`.
