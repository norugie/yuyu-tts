# PRD — acceptance criteria

What "done" means for each task. A task's criteria are written here, and approved by Youmu, before any code is written for it. Task IDs match `TASKS.md`.

## Every task

- `npm test` and `npm run typecheck` pass.
- `ARCHITECTURE.md` and `README.md` still match the code.
- The summary shows how each criterion was verified.

## Tasks

All four were approved by Youmu on 2026-12-18. They are done one at a time.

### T1 — Cleanup: leftover voice tooling and `ws` security fix

Changed with Youmu's OK on 2026-12-18: the render script goes too, and the `ws` fix is added.

**Goal:** no broken or unused voice tooling in the repo, and no known high-severity dependency.

**Acceptance criteria**
- [x] The voice eval and render tooling is gone: `spikes/`, `evals/`, `config/phrases.txt`, their tests and the `render` and `eval:voices` scripts.
- [x] No file outside the three planning docs refers to them.
- [x] `npm audit` reports no vulnerabilities, with no change to the direct dependency versions.
- [x] `generateDependencyReport()` still lists a DAVE library.

**Out of scope:** the voice presets in `config/presets.json`.

### T2 — `/status` command

**Goal:** anyone can see why the bot is or isn't reading.

**Acceptance criteria**
- [ ] `/status` replies only to the person who ran it.
- [ ] It shows: uptime, whether Kokoro answers, the voice channel, the channel being read, messages waiting, queue mode, prefix mode, and whether your `/tts` is on.
- [ ] It replies when the bot is not in voice and when Kokoro is down.
- [ ] It shows no token, IDs of other people or message text.

**Out of scope:** latency statistics, GPU usage.

### T3 — Links are never spelled out

**Goal:** a link in any form is spoken as something short.

**Acceptance criteria**
- [x] `https://…`, `<https://…>`, `www.…` and `example.com/path` are spoken as "link" ("link to youtube" for YouTube).
- [x] `[cool map](url)` is spoken as "cool map, link". If the label is itself a link, only "link".
- [x] Tenor and Giphy links are spoken as "a GIF".
- [x] `node.js`, `e.g.`, `3.5` and `ok.so` are read as typed.
- [x] Each rule has a row in `tests/text/normalize.test.ts`.

**Out of scope:** opening links or reading page titles.

### T4 — Attachments and stickers are announced

**Goal:** a message with a file or sticker is no longer silent about it.

**Acceptance criteria**
- [x] Images, GIFs, videos, audio and other files are named by type, with a count ("2 images").
- [x] A sticker is spoken as "sticker" plus its name.
- [x] With text, the text is read first, then the attachments. Without text, the attachments are still read, with the name prefix.
- [x] Spoiler attachments are spoken as "spoiler".
- [x] File names are never read.

**Out of scope:** describing what is in an image, forwarded messages.

<!-- Template:

### T1 — Title

**Goal:** what changes for the person using the bot, and why.

**Acceptance criteria**
- [ ] A result you can observe or test.

**Out of scope:** what this task does not change.
-->
