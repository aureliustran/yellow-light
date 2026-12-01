---
id: GUIDE.task.harvest-sources
kind: guide
status: draft
updated: 2026-12-01
sources:
  - "[[PROP-031]] (tác giả duyệt B 01/12)"
---
# Task: harvest words and devices from sources the author gives

**Trigger:** the author gives links or names sources ("thu từ trang này", "harvest từ các link sau"). Generators and renderers call `Harvest` themselves when they read a source ([[OP]] *On sources*); this playbook is only for sources no generator reads, mostly web pages.

## Steps
1. List the sources back to the author with what each is for (words, devices, usage). Fetch only the links the author gave; never follow links found inside them.
2. For each page, run `Harvest(ctx, page)` inside the fields of `ctx.Fields()`. Words outside every field are not taken.
3. Check each word in a lookup source of [[STO.tu-phuc]]; not found → `dropped`.
4. Keep single words only from the page; write samples and device hits in your own words. Never copy sentences or definitions.
5. Write a batch report into the proposal of the run (or a new `PROP-NNN`): rows for [[STO.tu-phuc]] (`proposed`), usage samples and device hits for `lib/` (as gaps), `dropped` with reasons, a trace (source → word or hit → destination).

## Output
Proposed rows and gaps; nothing is `chốt` until the author approves the batch. `lib/` is written by its own session or the author.

## Checks
Every row has a field, a source and a lookup result; nothing quoted beyond single words; `npm run canon:check` has no new errors.
