# TASKS — current work

The loop for each task: Investigate → Plan → **wait for Youmu's approval** → Implement → Verify → Summarize → update `PROGRESS.md`.

No code until the task is listed here **and** its acceptance criteria are in `PRD.md`. If code and docs disagree, stop and ask which one is right, then fix the other.

Status: `investigating` · `waiting for approval` · `implementing` · `verifying` · `blocked`. Finished tasks move to `PROGRESS.md`.

## Current

Order: T2, T3, T4, one at a time. Approved on 2026-12-18.

### T2 — `/status` command
Status: verifying (waiting on a try in Discord)

- [x] Investigate
- [x] Plan
- [x] Approval from Youmu (2026-12-18)
- [x] Add `src/discord/commands/status.ts` and register it
- [x] Tests for the reply text; update the command list test
- [x] Update `README.md` and `ARCHITECTURE.md`
- [x] Verify: `npm test`, `npm run typecheck`
- [ ] Youmu: try `/status` in Discord
- [x] Summarize and update PROGRESS.md

### T3 — Links are never spelled out
Status: verifying (waiting on a try in Discord)

- [x] Investigate
- [x] Plan
- [x] Approval from Youmu (2026-12-18)
- [x] Add test rows, then change the link rules in `src/text/normalize.ts`
- [x] Update `ARCHITECTURE.md`
- [x] Verify: `npm test`, `npm run typecheck`
- [ ] Youmu: paste links in Discord
- [x] Summarize and update PROGRESS.md

### T4 — Attachments and stickers are announced
Status: verifying (waiting on a try in Discord)

- [x] Investigate
- [x] Plan
- [x] Approval from Youmu (2026-12-18)
- [x] Check the discord.js 14.27.0 attachment and sticker API
- [x] Add `src/text/attachments.ts` (pure) and its tests
- [x] Use it in `src/discord/messages.ts`
- [x] Update `README.md` and `ARCHITECTURE.md`
- [x] Verify: `npm test`, `npm run typecheck`
- [ ] Youmu: send attachments and a sticker in Discord
- [x] Summarize and update PROGRESS.md

<!-- Template:

### T1 — Title
Status: investigating

- [ ] Investigate: what the code and docs do today
- [ ] Plan: files to touch, approach, how it will be verified
- [x] Approval from Youmu (2026-12-18)
- [ ] Implement (one checkbox per substep)
- [ ] Verify against the criteria in PRD.md
- [ ] Summarize and update PROGRESS.md
-->
